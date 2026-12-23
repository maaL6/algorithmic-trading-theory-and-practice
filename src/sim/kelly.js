import { rng, shuffled } from '../core/rng.js';

// Ví dụ của sách, tr. 177: thắng 50%, thắng lãi 2%, thua lỗ 1,84%, 3.000 giao dịch.
export const EX = { p: 0.5, win: 0.02, loss: 0.0184, trades: 3000 };

export const kellyBet = (p, b) => p - (1 - p) / b;
export const kellyInvest = (p, a, b) => p / a - (1 - p) / b;

export const pairReturn = (L) => (1 + EX.win * L) * (1 - EX.loss * L) - 1;
export const typicalReturn = (L) => (1 + pairReturn(L)) ** (EX.trades / 2) - 1;
// (1 + bL)(1 − aL) = 1  =>  L = 1/a − 1/b, đúng bằng hai lần Kelly khi p = 50%.
export const breakEvenLeverage = () => 1 / EX.loss - 1 / EX.win;

// Bàn điển hình: đúng một nửa thắng, một nửa thua, thứ tự xáo theo seed cố định.
// Vốn cuối không phụ thuộc thứ tự, nhưng mức sụt thì có. Seed 1366 có mức sụt sát trung vị
// của 1.500 thứ tự khác nhau, ở cả ba mức đòn bẩy cuối bài; bài kiểm tra tính lại điều này.
export const TYPICAL_SEED = 1366;
export const tradeOrder = (seed) => shuffled([...Array(EX.trades)].map((_, i) => i % 2 === 0), seed);
let order;
export function typicalPath(L) {
  order ??= tradeOrder(TYPICAL_SEED);
  const up = 1 + EX.win * L, down = 1 - EX.loss * L;
  const out = [1];
  for (const w of order) out.push(out[out.length - 1] * (w ? up : down));
  return out;
}

// Coi là lỗ khi mất hơn 5%; trong khoảng ±5% là quanh hòa vốn.
export const LOST = 0.95;
export const losers = (L) => desks(L).filter((x) => x < LOST).length;

// 200 bàn, mỗi bàn tung vận may riêng 3.000 lần. Số lệnh thắng cố định theo seed.
export const DESKS = 200;
let wins;
export function desks(L) {
  if (!wins) {
    const r = rng(20230177);
    wins = Array.from({ length: DESKS }, () => {
      let w = 0;
      for (let i = 0; i < EX.trades; i++) if (r() < EX.p) w++;
      return w;
    });
  }
  const up = Math.log(1 + EX.win * L), down = Math.log(1 - EX.loss * L);
  return wins.map((w) => Math.exp(w * up + (EX.trades - w) * down));
}
