// Hai bàn mẫu trên màn hình chính: cùng thị trường, cùng chiến lược, cùng tiêu chí qua cửa.
// Chỉ khác cách tối ưu ở bước 5:
//   vua-du : một cặp (N, α), lấy cặp có các cặp quanh nó cũng tốt, trên lưới 25 × 7
//   qua-tay: mười cặp, mỗi thứ trong tuần × thị trường êm/động một cặp riêng, cặp nào cũng lấy đỉnh cao nhất
import { makeMarket, signals } from './market.js';
import { maxDrawdown, sharpe } from '../core/stats.js';
import { EN } from '../core/lang.js';

export const NS = Array.from({ length: 25 }, (_, i) => i + 4);
export const ALPHAS = [0.001, 0.0025, 0.005, 0.0075, 0.01, 0.0125, 0.015];
export const SPLIT = { warm: 30, inEnd: 1080, outEnd: 1530, paperEnd: 1593, smallEnd: 1635, liveEnd: 1885 };
export const FIRST = { i: 6, j: 2 }; // N = 10, α = 0,5%: phỏng đoán ban đầu, chưa tối ưu
export const COST = 0.0006; // mỗi lượt vào rồi ra, tính trên giá trị hợp đồng
export const DRIFT = 0.003;
const YEAR = 250, CALM = 0.0098;

function run(market, sigAt, from, to) {
  const equity = [1], daily = [];
  let trades = 0;
  for (let t = from; t < to; t++) {
    const s = sigAt(t);
    const x = s === 0 ? 0 : s * market.returns[t] - COST;
    if (s !== 0) trades++;
    daily.push(x);
    equity.push(equity[equity.length - 1] * (1 + x));
  }
  const ret = equity[equity.length - 1] - 1;
  return { equity, trades, ret, days: daily.length, perYear: (1 + ret) ** (YEAR / daily.length) - 1, mdd: maxDrawdown(equity).mdd, sharpe: sharpe(daily) };
}

// Nhóm của phiên t: thứ trong tuần (0–4), cộng 5 nếu 10 phiên trước đó biến động mạnh.
function groupOf(returns) {
  const g = new Uint8Array(returns.length);
  let s = 0;
  for (let t = 0; t < returns.length; t++) {
    g[t] = (t % 5) + (t >= 10 && s / 10 > CALM ? 5 : 0);
    s += Math.abs(returns[t]);
    if (t >= 10) s -= Math.abs(returns[t - 10]);
  }
  return g;
}

export function tuneOver(market, sig) {
  const group = groupOf(market.returns);
  const best = Array.from({ length: 10 }, () => ({ sum: -Infinity, s: null }));
  for (const row of sig) for (const s of row) {
    const sum = new Float64Array(10);
    for (let t = SPLIT.warm; t < SPLIT.inEnd; t++) if (s[t] !== 0) sum[group[t]] += s[t] * market.returns[t] - COST;
    for (let g = 0; g < 10; g++) if (sum[g] > best[g].sum) best[g] = { sum: sum[g], s };
  }
  return { sigAt: (t) => best[group[t]].s[t] };
}

export function tuneStable(market, sig) {
  const g = sig.map((row) => row.map((s) => {
    const d = [];
    for (let t = SPLIT.warm; t < SPLIT.inEnd; t++) d.push(s[t] === 0 ? 0 : s[t] * market.returns[t] - COST);
    return sharpe(d);
  }));
  let at = null, score = -Infinity;
  for (let i = 2; i < NS.length - 2; i++) for (let j = 1; j < ALPHAS.length - 1; j++) {
    let s = 0;
    for (let a = -2; a <= 2; a++) for (let b = -1; b <= 1; b++) s += g[i + a][j + b];
    if (s > score) { score = s; at = [i, j]; }
  }
  const [i, j] = at;
  return { N: NS[i], alpha: ALPHAS[j], sigAt: (t) => sig[i][j][t] };
}

// Tiêu chí đặt trước, áp như nhau cho cả hai bàn.
const KHONG_LO = EN ? 'a loss no bigger than step 5’s [[mdd|maximum drawdown]]' : 'không lỗ quá mức [[mdd|max drawdown]] của bước 5';
export const GATES = {
  4: { text: EN ? 'profitable after costs, with at least 300 trades' : 'có lãi sau phí, và có ít nhất 300 lệnh', ok: (m) => m.ret > 0 && m.trades >= 300 },
  5: { text: EN ? 'a higher [[sharpe|Sharpe ratio]] than in step 4' : '[[sharpe|Sharpe ratio]] cao hơn bước 4', ok: (m, prev) => m.sharpe > prev.sharpe },
  6: { text: EN ? 'a yearly return at least half of step 5’s' : 'lãi mỗi năm còn ít nhất một nửa mức của bước 5', ok: (m, prev) => m.perYear >= prev.perYear / 2 },
  7: { text: KHONG_LO, ok: (m, _prev, tuned) => m.ret > -tuned.mdd },
  8: { text: KHONG_LO, ok: (m, _prev, tuned) => m.ret > -tuned.mdd },
};

export const allSignals = (market) => NS.map((N) => ALPHAS.map((a) => signals(market.prices, N, a)));

export function buildDesk(market, sig, tune) {
  const S = SPLIT, first = (t) => sig[FIRST.i][FIRST.j][t];
  const tuned = tune(market, sig);
  const plan = [[4, first, S.warm, S.inEnd], [5, tuned.sigAt, S.warm, S.inEnd], [6, tuned.sigAt, S.inEnd, S.outEnd],
    [7, tuned.sigAt, S.outEnd, S.paperEnd], [8, tuned.sigAt, S.paperEnd, S.smallEnd], [9, tuned.sigAt, S.smallEnd, S.liveEnd]];
  const stages = {};
  let prev = null, failedAt = null;
  for (const [step, sigAt, from, to] of plan) {
    const m = run(market, sigAt, from, to);
    m.ok = GATES[step] ? GATES[step].ok(m, prev, stages[5]) : true;
    stages[step] = m;
    prev = m;
    if (!m.ok) { failedAt = step; break; }
  }
  return { tuned, stages, failedAt };
}

// Lãi mỗi năm ở phần ngoài mẫu, tính cả khi bàn đã rớt từ cửa trước đó.
export const outOfSample = (market, sigAt) => run(market, sigAt, SPLIT.inEnd, SPLIT.outEnd).perYear;

// Trên 300 thị trường (seed 1–300): số lần mỗi bàn rớt đúng ở cửa 6, và lãi ngoài mẫu trung bình mỗi năm.
// Bài kiểm tra tính lại cả bốn con số.
export const RATES = { markets: 300, over: 203, stable: 106, overYear: 0.14, stableYear: 0.18 };
export const MARKET_SEED = 62;

export function bothDesks(seed = MARKET_SEED) {
  const market = makeMarket({ seed, days: SPLIT.liveEnd, drift: DRIFT });
  const sig = allSignals(market);
  return { market, over: buildDesk(market, sig, tuneOver), stable: buildDesk(market, sig, tuneStable) };
}
