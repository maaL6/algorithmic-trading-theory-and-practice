import { useMemo, useState } from 'preact/hooks';
import { useApp } from '../core/app.jsx';
import { banDoCua, CACH_DAT, chayHoSo, CUA, GIA_THUYET, haoPhiThat, HAT, MAC_DINH, NGUONG, NS, oDinh, quanhO, thuDoi, TY_LE } from '../sim/ban.js';
import { num, pct, signedPct } from '../core/format.js';
import { EN } from '../core/lang.js';
import { STEPS } from '../data/steps.js';
import { LineChart } from '../ui/chart.jsx';
import { Rich, Stat } from '../ui/bits.jsx';
import { HeatMap, NhatKy } from '../ui/hinh.jsx';
import { CHUA_RO, NGAN } from './chu.js';
import { CAN, daKhoa, doiTruong, lechAi, quayVe, TEN_BUOC, thieu, TRUONG } from './truong.js';

// Bước 8 gãy vì hao phí thật vượt mức đã giả định quá 0,3 điểm.
const lechPhi = (kq, desk) => kq.hong === 8 && kq.buoc[8].phiThat - desk.phi > 0.3 + 1e-9;

// Làm tròn hai số lẻ trước khi in, để 0,95 + 0,25 trên màn hình đúng bằng 1,20.
const diem2 = (x) => num(Math.round(x * 100 + 1e-6) / 100, 2);

export function useBan() {
  const { state, setState } = useApp();
  const desk = state.desk;
  const kq = useMemo(() => chayHoSo(desk), [desk]);
  const doi = (f) => setState((s) => ({ ...s, desk: f(s.desk, chayHoSo(s.desk)) }));
  const dat = (k, v) => doi((d, { hong, buoc }) => doiTruong(d, k, v, hong, buoc));
  const chay = (n) => doi(({ oDau, ...d }) => ({ ...d, toi: Math.max(d.toi, n), moKet: n === 6 ? { ...d.moKet, [d.giaThuyet]: (d.moKet[d.giaThuyet] ?? 0) + 1 } : d.moKet }));
  // Chọn một ô khác trên bảng của bước 5 thì chạy lại bước 5 luôn.
  const dungO = (i, j) => doi((d, { hong, buoc }) => ({ ...doiTruong(d, 'chinh', `o-${i}-${j}`, hong, buoc), toi: 5 }));
  const veDau = () => {
    doi((d, k) => quayVe(d, k.hong, lechPhi(k, d) ? ['phi'] : [], k.buoc));
    setTimeout(() => { const e = document.querySelector('.buoc-mot'); e?.focus({ preventScroll: true }); e?.scrollIntoView({ block: 'start' }); }, 0);
  };
  return { desk, kq, dat, chay, dungO, veDau };
}

// Các cặp tham số đang dùng ở một bước. o: danh sách ô [i, j] trên bảng 25 × 7, mỗi nhóm một ô.
const le = (x) => pct(x, [0, 1, 2].find((d) => Math.abs(x * 100 - (x * 100).toFixed(d)) < 1e-9));
export function chuCap(gt, o) {
  if (o.length > 1) return EN ? `${o.length} pairs of parameters` : `${o.length} cặp tham số`;
  const bac = gt === 'luoi', [i, j] = o[0];
  return `N\u00a0=\u00a0${NS[i]}, ${EN ? (bac ? 'step size' : 'threshold') : bac ? 'mỗi bậc' : 'ngưỡng'}\u00a0${le(NGUONG[j])}`;
}

// Ô ghi một quyết định vào hồ sơ bàn. Đặt ở cuối bài.
export function GhiBan({ k, children }) {
  const { desk, dat } = useBan();
  const f = TRUONG[k], v = desk[k], khoa = daKhoa(desk, k);
  return (
    <fieldset class="keep" disabled={khoa}>
      <legend>{f.hoi}</legend>
      {children}
      {f.options.map((o) => (
        <label key={o.v} class={v === o.v ? 'choice on' : 'choice'}>
          <input type="radio" name={`ban-${k}`} checked={v === o.v} onChange={() => dat(k, o.v)} />
          <span><b>{o.ten}</b> {o.y}</span>
        </label>
      ))}
      <p class="fine" aria-live="polite">
        {EN ? (khoa ? 'Locked since you ran step 7. To change it you have to start over, and this attempt goes into your history.'
          : v === undefined || v === null ? (k === 'boiDung' ? 'Nothing chosen yet. Once you run step 7 this is locked for good.' : 'Nothing chosen yet. You can change it later on the Desk page.')
            : <>Saved to your <a href="#/ban">desk log</a>.{f.tac && ' If you change your mind, the later steps have to be run again.'}</>)
          : khoa ? 'Đã khóa từ lúc bạn chạy bước 7. Muốn đặt lại thì phải chạy lại từ đầu, và lần thử này sẽ được lưu vào lịch sử.'
            : v === undefined || v === null ? (k === 'boiDung' ? 'Bạn chưa chọn. Khi đã chạy bước 7 thì mục này bị khóa, không đổi được nữa.' : 'Bạn chưa chọn. Sau này vẫn đổi được ở trang Desk.')
              : <>Đã lưu vào <a href="#/ban">hồ sơ desk</a>.{f.tac && ' Nếu đổi ý, bạn sẽ phải chạy lại các bước phía sau.'}</>}
        {(k === 'aiTra' || k === 'giaThuyet') && lechAi(desk) && <> <LechAi desk={desk} /></>}
      </p>
    </fieldset>
  );
}

// Kể một quyết định trong một dòng liệt kê.
export const keQD = (k, v) => (EN ? `${NGAN[k]}: ${TRUONG[k].hien(v)}` : `${NGAN[k]} “${TRUONG[k].hien(v)}”`);

// Câu trả lời ở bài 25 trỏ sang một giả thuyết khác với giả thuyết đang chọn.
export function LechAi({ desk }) {
  const ai = TRUONG.aiTra.hien(desk.aiTra), hop = desk.aiTra === 'cham' ? 'price momentum' : EN ? 'mean reversion or grid' : 'mean reversion và grid', gt = GIA_THUYET[desk.giaThuyet].ten.toLowerCase();
  return EN ? <>Under “{TRUONG.aiTra.ten},” you answered “{ai}.” That fits {hop}, but your hypothesis is {gt}. Take another look at one of the two.</>
    : <>Câu trả lời “{ai}” ở mục “{TRUONG.aiTra.ten}” hợp với {hop}, còn giả thuyết của bạn là {gt}. Bạn nên xem lại một trong hai.</>;
}

const vuotNguong = (m) => (EN ? `On day ${m.dungTai}, drawdown went past the ${pct(m.nguong)} threshold you locked in. ` : `Tới phiên thứ ${m.dungTai}, drawdown đã vượt ngưỡng ${pct(m.nguong)} mà bạn chốt. `);
const LY_DO = EN ? {
  4: (m) => (m.ret <= 0 ? 'Costs ate all the profit. Each trade earns too little to pay for a round trip.' : `Only ${num(m.lenh)} trades so far. You need 300 before the numbers mean much.`),
  5: () => 'After tuning, the Sharpe ratio is worse than it was before.',
  6: (m, kq, desk) => `On data it was never tuned on, the algorithm returned ${pct(m.nam)} a year, while step 5 promised ${pct(kq.buoc[5].nam)}. ${desk.chinh === 'muoi' || desk.chinh === 'thu' ? 'With a separate pair for every group, it had memorized the noise of the past.' : desk.loi ? '' : 'This may just be a bad stretch. In the lesson 36 question you could look for more data and test again. Here the desk has no unopened data left, so the bar you set in advance stands.'}`,
  7: vuotNguong,
  8: (m, kq, desk) => (
    <>
      {m.dungTai !== null && vuotNguong(m)}
      {lechPhi(kq, desk) && <>A real round trip costs {diem2(m.phiThat)} points, but your backtest {desk.phi ? `only deducted ${num(desk.phi, 2)}` : 'deducted nothing'}. {nguonLech(desk)} Once the gap is more than 0.3 points, every number since step 4 has to be redone.</>}
    </>
  ),
} : {
  4: (m) => (m.ret <= 0 ? 'Trừ chi phí xong là hết lãi. Mỗi lệnh lãi quá mỏng, không đủ bù chi phí của một round trip.' : `Mới có ${num(m.lenh)} lệnh, chưa đủ 300 lệnh nên con số này chưa đáng tin.`),
  5: () => 'Tối ưu xong mà Sharpe ratio còn thấp hơn lúc chưa tối ưu.',
  6: (m, kq, desk) => `Khi chạy trên dữ liệu chưa từng dùng để tối ưu, thuật toán chỉ đạt ${pct(m.nam)} mỗi năm, trong khi bước 5 hứa hẹn ${pct(kq.buoc[5].nam)}. ${desk.chinh === 'muoi' || desk.chinh === 'thu' ? 'Vì mỗi nhóm có một cặp tham số riêng, thuật toán đã học thuộc noise của quá khứ.' : desk.loi ? '' : 'Có thể đây chỉ là một giai đoạn xấu. Trong câu hỏi ở bài 36, bạn còn tìm được dữ liệu khác để chấm lại. Ở đây desk không còn dữ liệu nào chưa mở, nên phải theo tiêu chí đã đặt trước.'}`,
  7: vuotNguong,
  8: (m, kq, desk) => (
    <>
      {m.dungTai !== null && vuotNguong(m)}
      {lechPhi(kq, desk) && <>Một round trip thật tốn {diem2(m.phiThat)} điểm, trong khi lúc backtest bạn {desk.phi ? `chỉ trừ ${num(desk.phi, 2)} điểm` : 'không trừ đồng nào'}. {nguonLech(desk)} Đã lệch quá 0,3 điểm thì mọi con số từ bước 4 đều phải tính lại.</>}
    </>
  ),
};

const Bai = ({ n }) => <a href={`#/bai/${n}`}>{EN ? 'lesson' : 'bài'} {n}</a>;
// Phần chi phí chưa tính tới do quyết định nào mà ra, kèm bài đã ghi quyết định đó.
function nguonLech(desk) {
  const cach = desk.cachDat ?? MAC_DINH.cachDat, cho = cach === 'cho', doTre = desk.doTre ?? MAC_DINH.doTre;
  const h = haoPhiThat({ cachDat: cach, doTre }), chuan = haoPhiThat({ cachDat: cho ? 'cho' : 'chia', doTre: 0 });
  const nen = diem2(chuan.phi + chuan.truot), them = diem2(h.truot - h.tre - chuan.truot);
  const y = [
    desk.phi < chuan.phi + chuan.truot - 1e-9 && (EN ? <>{cho && 'Limit orders avoid part of the slippage, but '}{cho ? 'taxes' : 'Taxes'} and fees of {diem2(chuan.phi)} plus slippage of {diem2(chuan.truot)} {cho ? 'still' : 'already'} make {nen} points (<Bai n={32} />).</>
      : <>{cho && 'Lệnh chờ đỡ được một phần slippage, nhưng '}{cho ? 'riêng' : 'Riêng'} thuế phí {diem2(chuan.phi)} điểm và slippage {diem2(chuan.truot)} điểm đã là {nen} điểm (<Bai n={32} />).</>),
    cach === 'mot-lan' && (EN ? <>Sending the whole order at once adds {them} points (<Bai n={8} />).</> : <>Đặt một lần hết khối lượng làm tốn thêm {them} điểm (<Bai n={8} />).</>),
    h.tre > 0 && (EN ? `Late data adds another ${diem2(h.tre)} points.` : `Dữ liệu tới trễ làm tốn thêm ${diem2(h.tre)} điểm.`),
  ].filter(Boolean);
  return y.map((x, i) => <span key={i}>{x} </span>);
}

// Điều kiện bỏ ý tưởng người học viết ở bài 11: nhắc lại đúng lúc thuật toán dừng.
function BoNeu({ n, m, kq, desk }) {
  if (!desk.boNeu) return null;
  const xay = desk.boNeu === 'phi' ? n === 4 && m.ret <= 0 : desk.boNeu === 'ngoai-mau' ? n === 6 : n >= 7 && m.mdd > 1.5 * kq.buoc[5].mdd;
  if (n === 9 && !xay) return null;
  const vay = n === 9 && desk.leverage > 1, dk = TRUONG.boNeu.hien(desk.boNeu), chuaRo = desk.boNeu === 'phi' && lechPhi(kq, desk);
  if (EN) return <p>In lesson 11 you said you would drop this idea if: “{dk}.” {chuaRo ? 'You can’t tell yet, because step 4 deducted too little. Pick the cost again and rerun step 4 to find out.' : vay ? 'That has just happened, but leverage makes drawdowns bigger too. Lower the leverage first, and drop the idea if the drawdown stays that deep.' : xay ? 'That has just happened. When you go back to step 1, think about changing the hypothesis altogether.' : 'That hasn’t happened, so you can keep the hypothesis and fix what went wrong here.'}</p>;
  return <p>Ở bài 11 bạn đã viết sẽ bỏ ý tưởng này nếu: “{dk}”. {chuaRo ? 'Hiện chưa kết luận được, vì bước 4 đã trừ thiếu chi phí. Bạn chọn lại mức chi phí và chạy lại bước 4 thì mới biết.' : vay ? 'Điều đó vừa xảy ra, nhưng leverage cũng làm drawdown lớn hơn. Bạn thử hạ leverage trước, nếu vẫn sâu như vậy thì hãy bỏ ý tưởng.' : xay ? 'Điều đó vừa xảy ra. Khi quay về bước 1, bạn nên cân nhắc đổi hẳn sang giả thuyết khác.' : 'Điều đó chưa xảy ra, nên bạn có thể giữ giả thuyết này và sửa chỗ vừa sai.'}</p>;
}

export function KetQuaBuoc({ n, kq, desk, dungO }) {
  const m = kq.buoc[n], truoc = kq.buoc[n - 1];
  const hong = kq.hong === n;
  const points = m.equity.map((v, i) => [i, v * 100]);
  const lo = Math.min(...m.equity) * 100, hi = Math.max(...m.equity) * 100, d = Math.max(4, (hi - lo) * 0.12);
  const step = [5, 10, 20, 50, 100, 200, 500].find((s) => (hi - lo + 2 * d) / s <= 6) ?? 1000;
  const ticks = []; for (let t = Math.ceil((lo - d) / step) * step; t <= hi + d; t += step) ticks.push(t);
  const xs = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(f * (points.length - 1)));
  return (
    <>
      <div class="stats">
        <Stat label={EN ? 'Total return' : 'Return cả giai đoạn'} value={signedPct(m.ret, 1)} tone={m.ret > 0 ? 'up' : 'down'} note={n === 9 && m.dungTai !== null ? (EN ? 'until stopped' : 'tới lúc dừng') : points.length > 130 ? `${signedPct(m.nam, 1)} ${EN ? 'a year' : 'mỗi năm'}` : `${points.length - 1} ${EN ? 'sessions' : 'phiên'}`} />
        <Stat label="Max drawdown" value={`−${pct(m.mdd, 1)}`} tone="down" note={m.nguong ? `${EN ? 'stop threshold' : 'ngưỡng dừng'} ${pct(m.nguong)}` : EN ? 'from the previous peak' : 'so với đỉnh trước đó'} />
        <Stat label="Sharpe ratio" value={num(m.sharpe, 2)} note={truoc ? `${EN ? 'step' : 'bước'} ${n - 1}: ${num(truoc.sharpe, 2)}` : undefined} />
        <Stat label={EN ? 'Trades' : 'Số lệnh'} value={num(m.lenh)} note={desk.giaThuyet !== 'luoi' ? undefined : EN ? 'any session that buys or sells counts as one' : 'phiên nào có mua thêm hay bán bớt thì tính là một lệnh'} />
      </div>
      <figure>
        <figcaption>{EN ? `Your desk’s capital in step ${n}, starting at 100. The yellow line is where you started.` : `Vốn của desk ở bước ${n}, bắt đầu từ 100. Vạch vàng là vốn ban đầu.`}</figcaption>
        <LineChart height={230} label={`${EN ? `Capital in step ${n}, from 100 to` : `Vốn ở bước ${n}, từ 100 thành`} ${num(m.equity[m.equity.length - 1] * 100)}`}
          series={[{ id: 'v', name: EN ? 'capital' : 'vốn', tone: m.ret > 0 ? 'up' : 'down', points }]} tipX={(v) => <em>{EN ? 'Day' : 'Phiên'} {num(v)}</em>}
          x={{ min: 0, max: points.length - 1, ticks: xs, fmt: (v) => num(v), label: EN ? 'Trading day' : 'Phiên' }}
          y={{ min: lo - d, max: hi + d, ticks, fmt: (v) => num(v), tip: (v) => num(v, 1) }} refs={[100]} />
      </figure>
      {n === 5 && <BanDoCap desk={desk} kq={kq} dungO={dungO} />}
      {CUA[n] && !m.chuaRo && <p class="verdict"><b>{EN ? (hong ? '✕ Failed.' : '✓ Passed.') : hong ? '✕ Không đạt.' : '✓ Đạt.'}</b> {hong ? LY_DO[n](m, kq, desk) : <>{EN ? 'The bar: ' : 'Tiêu chí: '}<Rich text={CUA[n].chu} />.</>}</p>}
      {m.chuaRo && <p class="verdict"><b>{CHUA_RO}.</b> {EN
        ? <>Drawdown stayed inside the stop threshold, but the algorithm lost {pct(-m.ret, 1)} over these {points.length - 1} sessions, while step 6 made {pct(kq.buoc[6].nam, 1)} a year. Lesson 37 says it should make money and behave like the backtest before it moves on. You can still go on here, because the desk only enforces the threshold. With real money at stake, run paper trading for longer first.</>
        : <>Drawdown vẫn trong ngưỡng dừng, nhưng thuật toán lỗ {pct(-m.ret, 1)} sau {points.length - 1} phiên này, trong khi bước 6 lãi {pct(kq.buoc[6].nam, 1)} mỗi năm. Theo bài 37 thì phải có lãi và chạy giống backtest mới nên đi tiếp. Ở đây bạn vẫn đi tiếp được, vì desk chỉ chặn ở ngưỡng dừng. Ngoài đời, bạn nên chạy paper trading thêm rồi mới dùng tiền thật.</>}</p>}
      {n === 6 && desk.loi > 0 && <p>{EN
        ? <>{!hong && 'It passed this time, but your'}{hong && 'Your'} data still has {desk.loi} {desk.loi === 1 ? 'error' : 'errors'}, so step 5 was wrong: it showed {pct(kq.buoc[5].nam, 1)} a year, and the same parameters on clean data give {pct(kq.buoc[5].namSach, 1)}. Clean the data in <Bai n={27} />, then run again from step 4.</>
        : <>{!hong && 'Lần này thuật toán vẫn đạt, nhưng dữ liệu'}{hong && 'Dữ liệu'} của bạn còn {desk.loi} lỗi nên con số ở bước 5 bị sai: bước 5 ghi {pct(kq.buoc[5].nam, 1)} mỗi năm, còn trên dữ liệu sạch thì cùng bộ tham số này được {pct(kq.buoc[5].namSach, 1)}. Bạn nên làm sạch dữ liệu ở <Bai n={27} /> rồi chạy lại từ bước 4.</>}</p>}
      {n === 8 && <DoNho m={m} desk={desk} />}
      {(hong || n === 9) && <BoNeu n={n} m={m} kq={kq} desk={desk} />}
      {n === 6 && TY_LE[desk.giaThuyet][desk.chinh] && <TyLe desk={desk} />}
      {n === 9 && <KetCuc m={m} kq={kq} desk={desk} />}
    </>
  );
}

// Bước 5: bảng 25 × 7 của chính thuật toán này, có đánh dấu cặp đang dùng và đỉnh cao nhất. Vẽ như bài 34.
function BanDoCap({ desk, kq, dungO }) {
  const gt = desk.giaThuyet, o = kq.buoc[5].o, [xem, setXem] = useState(null);
  const b = banDoCua(gt, desk), dinh = oDinh(b), mot = o.length === 1, la = mot && String(o[0]) === String(dinh);
  const mep = dinh[0] < 2 || dinh[0] > NS.length - 3 || dinh[1] === 0 || dinh[1] === NGUONG.length - 1; // sát mép thì không thấy hết các cặp xung quanh
  const S = ([i, j]) => num(b[i][j].sharpe, 2), Q = ([i, j]) => num(quanhO(b, i, j), 2);
  const marks = { [dinh.join('-')]: 'ban-dinh' };
  o.forEach((x) => { marks[x.join('-')] = String(x) === String(dinh) ? 'ban-dang ban-dinh' : 'ban-dang'; });
  const khac = xem && desk.toi === 5 && !(mot && String(xem) === String(o[0]));
  return (
    <div class="ban-do">
      <div>
        {EN ? <>
          <p>{mot ? <>Your algorithm now runs with <b>{chuCap(gt, o)}</b>, Sharpe {S(o[0])}. With its neighbors included, the average is {Q(o[0])}.</> : <>Your algorithm now runs with <b>{chuCap(gt, o)}</b>, one per group, marked B. Each group took its own best pair.</>}</p>
          <p>{la ? 'That is also the highest peak on the map.' : <>The highest peak, marked 1, is {chuCap(gt, [dinh])}, Sharpe {S(dinh)}. {mep ? 'It sits at the edge of the map, so nobody has checked its neighbors on the other side.' : `With its neighbors included: ${Q(dinh)}.`}</>}</p>
          <p class="hint">Brighter means a higher in-sample Sharpe.{desk.toi === 5 && ' Tap a cell if you would rather use that pair.'}</p>
        </> : <>
          <p>{mot ? <>Thuật toán của bạn đang dùng <b>{chuCap(gt, o)}</b>, Sharpe {S(o[0])}. Tính cả các cặp xung quanh thì trung bình {Q(o[0])}.</> : <>Thuật toán của bạn đang dùng <b>{chuCap(gt, o)}</b>, mỗi nhóm một cặp, là các ô B trên bảng. Nhóm nào cũng tự lấy cặp đẹp nhất của nó.</>}</p>
          <p>{la ? 'Đây cũng là đỉnh cao nhất bảng.' : <>Đỉnh cao nhất là ô 1: {chuCap(gt, [dinh])}, Sharpe {S(dinh)}. {mep ? 'Ô này nằm sát mép bảng nên chưa ai thử các cặp ở phía bên kia.' : `Tính cả các cặp xung quanh thì còn ${Q(dinh)}.`}</>}</p>
          <p class="hint">Ô càng sáng thì Sharpe in-sample càng cao.{desk.toi === 5 && ' Muốn dùng cặp khác thì bạn chạm vào ô đó.'}</p>
        </>}
        {khac && <div class="actions"><button type="button" class="btn led" onClick={() => { dungO(...xem); setXem(null); }}>{EN ? 'Use' : 'Dùng cặp'} {chuCap(gt, [xem])}</button></div>}
      </div>
      <HeatMap cells={b.map((r) => r.map((x) => x.sharpe))} rowNames={NS.map(String)} colNames={NGUONG.map((x) => le(x).replace('%', ''))} rowTitle="N" colTitle={EN ? (gt === 'luoi' ? 'step size (%)' : 'threshold (%)') : gt === 'luoi' ? 'mỗi bậc (%)' : 'ngưỡng (%)'}
        fmt={(v) => num(v, 2)} picked={xem ?? (mot ? o[0] : null)} onPick={(i, j) => setXem([i, j])} marks={marks} label={EN ? 'Sharpe ratio of all 175 pairs for your own algorithm, step 5' : 'Sharpe ratio của cả 175 cặp với đúng thuật toán của bạn, bước 5'} />
    </div>
  );
}

// Bước 8: những thứ tài khoản nhỏ đo được, đặt cạnh các mốc của bài 39.
function DoNho({ m, desk }) {
  const cach = desk.cachDat ?? MAC_DINH.cachDat, doTre = desk.doTre ?? MAC_DINH.doTre, fill = m.khop / m.tin, lo = m.tin - m.khop, d1 = (x) => num(x, 1);
  const giay = EN ? (doTre === 0.5 ? 'half a second' : `${doTre} seconds`) : doTre === 0.5 ? 'nửa giây' : `${doTre} giây`;
  const phan = [[haoPhiThat({ cachDat: cach, doTre }).phi, EN ? 'taxes and fees' : 'thuế phí'], [m.phiThat - haoPhiThat({ cachDat: cach, doTre }).phi - m.tre, 'slippage'], [m.tre, 'latency']].filter(([x]) => x > 0);
  const chiTiet = phan.map(([x, ten]) => `${diem2(x)} ${ten}`).join(', ');
  return (
    <>
      <NhatKy label={EN ? 'What the small account measured' : 'Những gì tài khoản nhỏ đo được'} cot={EN ? ['Measured', 'Result', 'Lesson 39 asks for'] : ['Đo được', 'Kết quả', 'Mốc ở bài 39']} dong={[
        { id: 'phi', o: [EN ? 'Cost of a round trip' : 'Chi phí một round trip', <><b>{diem2(m.phiThat)} {EN ? 'points' : 'điểm'}</b>: {chiTiet}</>, `${EN ? 'at most' : 'tối đa'} ${diem2((desk.phi ?? 0) + 0.3)}`] },
        { id: 'lenh', o: [EN ? 'Filled orders' : 'Số lệnh khớp', <b>{num(m.khop)}</b>, EN ? '30 or more' : 'từ 30'] },
        { id: 'fill', o: ['Fill rate', <b>{pct(fill)}</b>, EN ? '90% or more' : 'từ 90%'] }]} />
      {EN ? <p>{doTre < 1 ? `You picked a fast source, but here even 5 seconds late would only add ${diem2(haoPhiThat({ cachDat: cach, doTre: 5 }).tre)} points` : `Data that arrives ${giay} late only costs you ${diem2(m.tre)} points`}, because your algorithm decides on yesterday’s price and holds for at least a whole session. A scalper couldn’t trade with that kind of delay (<Bai n={30} />).</p>
        : <p>{doTre < 1 ? `Bạn chọn nguồn nhanh, nhưng ở đây dù trễ tới 5 giây thì cũng chỉ tốn thêm ${diem2(haoPhiThat({ cachDat: cach, doTre: 5 }).tre)} điểm` : `Dữ liệu trễ ${giay} chỉ làm tốn thêm ${diem2(m.tre)} điểm`}, vì thuật toán của bạn quyết định theo giá hôm qua và giữ vị thế ít nhất hết phiên. Scalping mà trễ như vậy thì không giao dịch được (<Bai n={30} />).</p>}
      {lo > 0 && (EN ? <p>{m.diemLo > Math.max(0, m.diemKhop) ? `The ${lo} orders that never filled would have made ${d1(m.diemLo)} points each on average before costs, against ${d1(m.diemKhop)} for the ones that did.` : `The ${lo} orders that never filled happened to be poor ones this time, but ${lo} orders prove nothing.`} A limit order is left behind when the price runs off right away, so over time you mostly miss the best trades.</p>
        : <p>{m.diemLo > Math.max(0, m.diemKhop) ? `${lo} lệnh không khớp đáng ra lãi trung bình ${d1(m.diemLo)} điểm khi chưa trừ chi phí, còn những lệnh khớp được thì trung bình ${d1(m.diemKhop)} điểm.` : `Lần này ${lo} lệnh không khớp tình cờ lại là lệnh kém, nhưng ${lo} lệnh thì chưa nói lên được gì.`} Khi giá chạy đi ngay thì lệnh chờ bị bỏ lại, nên về lâu dài bạn hay lỡ đúng những lệnh lãi nhiều nhất.</p>)}
      <p class="hint">{EN ? `The desk only stops you on cost and on the stop threshold.${m.khop < 30 ? ` In real life ${num(m.khop)} fills aren’t enough to trust the measured price, so you would keep going until you had 30.` : ''}${m.ret <= 0 && m.dat ? ` The account also lost ${pct(-m.ret, 1)}, which you would compare with the expectation you wrote down before the test.` : ''}`
        : `Desk chỉ chặn bạn ở chi phí và ngưỡng dừng.${m.khop < 30 ? ` Ngoài đời, ${num(m.khop)} lệnh chưa đủ để tin vào giá khớp đo được, nên bạn phải chạy tiếp cho đủ 30 lệnh.` : ''}${m.ret <= 0 && m.dat ? ` Tài khoản nhỏ còn lỗ ${pct(-m.ret, 1)}, nên bạn cũng phải so với kỳ vọng đã viết ra trước khi chạy.` : ''}`}</p>
    </>
  );
}

// Bước 9: đã hứa gì, được gì, quyết định nào nặng nhất, và làm gì tiếp.
function KetCuc({ m, kq, desk }) {
  const vay = desk.leverage && desk.leverage !== 1 ? num(desk.leverage, 2) : null, k = m.khongVay, dung = m.dungTai !== null, [thu, setThu] = useState(null);
  const chuDung = (x) => (x.dungTai === null ? '' : EN ? `, stopped on day ${num(x.dungTai)}` : `, dừng ở phiên ${num(x.dungTai)}`);
  const hang = (id, ten, x, nam = x.nam) => ({ id, o: [ten, <><b>{signedPct(nam, 1)}</b>{x.dungTai != null && (EN ? ' until stopped' : ' tới lúc dừng')}</>, `−${pct(x.mdd, 1)}`] });
  const kho = useMemo(() => (thu ? thuDoi(desk) : null), [thu, desk]);
  const sat = kho?.some((x) => x.k === 'doTre' && !x.hong && x.dungTai !== m.dungTai);
  return (
    <>
      <p class="verdict">{EN ? <>
        <b>{dung ? `The algorithm was stopped on day ${num(m.dungTai)}.` : 'It ran all 250 days without hitting the stop threshold.'}</b>{dung && ` Drawdown went past the ${pct(m.nguong)} threshold you locked in at step 7.`}{dung && k && (k.dungTai === null ? ' Without leverage it would have run the whole year.' : ` Without leverage it would have been stopped too, on day ${num(k.dungTai)}.`)}
        {vay && <> The {pct(m.nguong)} threshold isn’t multiplied by your {vay}x leverage. You set it before you borrowed, as the most your own capital can lose. In <Bai n={38} /> it is multiplied, because there the leverage was planned before the threshold.</>}
      </> : <>
        <b>{dung ? `Thuật toán bị dừng ở phiên ${num(m.dungTai)}.` : 'Chạy đủ 250 phiên mà không chạm ngưỡng dừng.'}</b>{dung && ` Drawdown đã vượt ngưỡng ${pct(m.nguong)} bạn chốt ở bước 7.`}{dung && k && (k.dungTai === null ? ' Nếu không dùng leverage thì nó đã chạy hết năm.' : ` Không dùng leverage thì nó cũng bị dừng, ở phiên ${num(k.dungTai)}.`)}
        {vay && <> Ngưỡng {pct(m.nguong)} không nhân với leverage {vay} lần, vì bạn chốt nó lúc chưa vay: đó là mức lỗ mà vốn của bạn chịu được. Còn ở <Bai n={38} /> thì có nhân, vì mức leverage đã định từ trước khi đặt ngưỡng.</>}
      </>}</p>
      <NhatKy label={EN ? 'What was promised and what you got' : 'Đã hứa gì và được gì'} cot={EN ? ['Stage', 'A year', 'Max drawdown'] : ['Giai đoạn', 'Mỗi năm', 'Max drawdown']} dong={[
        hang('5', EN ? 'Promised by step 5' : 'Bước 5 hứa', kq.buoc[5]), hang('6', EN ? 'Step 6, out-of-sample' : 'Bước 6, out-of-sample', kq.buoc[6]),
        hang('9', `${EN ? 'Step 9' : 'Bước 9'}${k ? (EN ? ', no leverage' : ', không dùng leverage') : ''}${chuDung(k ?? m)}`, k ?? m, (k ?? m).ret),
        ...(k ? [hang('vay', `${EN ? `Step 9, ${vay}x leverage` : `Bước 9, leverage ${vay} lần`}${chuDung(m)}`, m, m.ret)] : [])]} />
      {k && <p class="hint">{EN ? 'Compare the promise with the row without leverage. Step 5 didn’t use any either.' : 'Muốn so với lời hứa thì nhìn dòng không dùng leverage, vì bước 5 cũng không dùng.'}</p>}
      {m.khop < m.tin && <p class="hint">{EN ? `Fill rate for the year: ${pct(m.khop / m.tin)}. The missed orders would have made ${num(m.diemLo, 1)} points each on average, the filled ones made ${num(m.diemKhop, 1)}.` : `Fill rate cả năm là ${pct(m.khop / m.tin)}. Những lệnh lỡ đáng ra lãi trung bình ${num(m.diemLo, 1)} điểm, còn những lệnh khớp được ${num(m.diemKhop, 1)} điểm.`}</p>}
      {!kho ? <div class="actions"><button type="button" class="btn led" onClick={() => setThu(true)}>{EN ? 'Which decision mattered most?' : 'Quyết định nào ảnh hưởng nhiều nhất?'}</button></div> : <>
        <NhatKy label={EN ? 'Changing one decision at a time' : 'Đổi từng quyết định một'} cot={EN ? ['If you changed', 'to', 'Step 9 ends at'] : ['Nếu đổi', 'thành', 'Bước 9 kết thúc']} dong={kho.map((x) => ({ id: x.k, o: [TRUONG[x.k].ten, TRUONG[x.k].hien(x.v), <b>{x.hong ? (EN ? `failed at step ${x.hong}` : `không đạt ở bước ${x.hong}`) : `${signedPct(x.ret, 1)}${chuDung(x)}`}</b>] }))} />
        <p class="hint">{EN ? `You ended at ${signedPct(m.ret, 1)}. Each row reruns the whole route with one decision changed, biggest effect first. It is one simulated year, so another year could put them in a different order.${sat ? ' When drawdown is this close to the threshold, even a tiny cost can decide the day it stops.' : ''}` : `Kết quả của bạn là ${signedPct(m.ret, 1)}. Mỗi dòng chạy lại cả chặng đường và chỉ đổi một quyết định, xếp từ ảnh hưởng nhiều nhất. Đây chỉ là một năm mô phỏng, sang năm khác thì thứ tự có thể khác.${sat ? ' Khi drawdown đã sát ngưỡng dừng, một khoản chi phí rất nhỏ cũng đủ làm đổi ngày thuật toán bị dừng.' : ''}`}</p>
      </>}
    </>
  );
}

// Một lần chạy có thể may hoặc rủi: kèm tỷ lệ đếm trên nhiều thị trường cùng kiểu.
function TyLe({ desk }) {
  const t = TY_LE[desk.giaThuyet], c = t[desk.chinh], vung = desk.chinh === 'vung', s = vung ? t.thu : t.vung;
  return <p class="hint">{EN
    ? `One run can be lucky or unlucky. Across ${TY_LE.thiTruong} markets of the same kind, at 0.95 points per round trip, tuning with “${TRUONG.chinh.hien(desk.chinh)}” failed step 6 in ${c.hong6} of the ${c.toi6} cases that got this far. ${vung ? 'With a separate pair for each weekday' : 'With one pair from the middle of a stable area'} it was ${s.hong6} of ${s.toi6}.`
    : `Chạy một lần thì có thể gặp may hoặc gặp rủi. Thử trên ${TY_LE.thiTruong} thị trường cùng kiểu, trừ 0,95 điểm mỗi round trip, cách tối ưu “${TRUONG.chinh.hien(desk.chinh)}” tới được bước 6 trong ${c.toi6} lần, và ${c.hong6} lần trong số đó không đạt. ${vung ? 'Nếu mỗi thứ trong tuần dùng một cặp riêng' : 'Nếu chỉ dùng một cặp giữa vùng ổn định'} thì ${s.toi6} lần tới được bước 6, không đạt ${s.hong6} lần.`}</p>;
}

// Nút chạy một bước cho chính thuật toán của người học, kèm kết quả và đường quay về bước 1.
export function ChayBuoc({ n }) {
  const { desk, kq, dat, chay, dungO, veDau } = useBan();
  const daChay = desk.toi >= n && kq.buoc[n], truocChua = n > 4 && desk.toi < n - 1, hongTruoc = kq.hong && kq.hong < n;
  // Hồ sơ cũ đã chạy bước 9 khi chưa có mục leverage thì vẫn xem được kết quả.
  const thieuGi = thieu(desk, n).filter((k) => k !== 'leverage' || (!daChay && !hongTruoc && !truocChua)), gt = GIA_THUYET[desk.giaThuyet];
  const ke = Math.max(4, desk.toi + 1), daMo = desk.moKet[desk.giaThuyet] ?? 0;
  if (desk.oDau) return <BuocMot desk={desk} dat={dat} chay={chay} />;
  return (
    <section class="board ban-chay" aria-label={EN ? `Your desk, step ${n}` : `Desk của bạn, bước ${n}`}>
      <div class="board-head"><h3>{EN ? 'Your desk, step' : 'Desk của bạn, bước'} {n}: {TEN_BUOC[n]}</h3><span>{gt ? `${gt.ten}, ${daChay && !hongTruoc ? `${chuCap(desk.giaThuyet, daChay.o)}, ` : ''}${EN ? 'simulated prices' : 'giá mô phỏng'}` : EN ? 'No hypothesis yet' : 'Chưa có giả thuyết'}</span></div>
      <div class="ban-than">
        {thieuGi.length > 0 && <>
          <p>{EN ? `Before running this step, your desk needs ${thieuGi.length} more ${thieuGi.length === 1 ? 'decision' : 'decisions'}:` : `Trước khi chạy bước này, bạn cần quyết định thêm ${thieuGi.length} điều:`}</p>
          {thieuGi.map((k) => <ChonNhanh key={k} k={k} dat={dat} />)}
        </>}
        {thieuGi.length === 0 && hongTruoc && <><p>{EN ? 'The algorithm is stopped at step' : 'Thuật toán đang dừng ở bước'} {kq.hong}. {LY_DO[kq.hong](kq.buoc[kq.hong], kq, desk)}</p><VeDau veDau={veDau} /></>}
        {thieuGi.length === 0 && !hongTruoc && truocChua && <p>{EN ? `Your desk has only reached step ${desk.toi || 3}.` : `Desk của bạn mới chạy tới bước ${desk.toi || 3}.`} <button type="button" class="btn led" onClick={() => chay(ke)}>{EN ? 'Run step' : 'Chạy bước'} {ke}: {TEN_BUOC[ke]}</button></p>}
        {thieuGi.length === 0 && !hongTruoc && !truocChua && !daChay && <>
          {n === 6 && <p>{EN
            ? (daMo ? `You have already opened the out-of-sample data for ${gt.ten.toLowerCase()} ${lanEN(daMo)}. It is no longer unseen, so passing now means less than it would have the first time.` : `This data is only truly worth something the first time you open it.${khacMo(desk)}`)
            : daMo ? `Bạn đã mở phần out-of-sample của ${gt.ten.toLowerCase()} ${daMo} lần. Dữ liệu này không còn mới với thuật toán nữa, nên đạt ở lần này không đáng tin bằng lần đầu.` : `Phần dữ liệu này chỉ thật sự có giá trị ở lần mở đầu tiên.${khacMo(desk)}`}</p>}
          <button type="button" class="btn led solid" onClick={() => chay(n)}>{EN ? 'Run step' : 'Chạy bước'} {n}</button>
        </>}
        {daChay && !hongTruoc && <KetQuaBuoc n={n} kq={kq} desk={desk} dungO={dungO} />}
        {daChay && kq.hong === n && <VeDau veDau={veDau} />}
        {daChay && n === 9 && !hongTruoc && (daChay.dungTai !== null ? <VeDau veDau={veDau}>{EN ? 'What next: leave it switched off and work out why. ' : 'Việc tiếp theo: để thuật toán dừng hẳn và tìm nguyên nhân. '}</VeDau>
          : <div class="actions"><span class="hint">{EN ? <>What next: let it run and keep watching it, most closely in the first three months (<Bai n={40} />). Meanwhile you can start a new attempt.</> : <>Việc tiếp theo: cứ để thuật toán chạy và theo dõi đều, nhất là trong ba tháng đầu (<Bai n={40} />). Trong lúc đó bạn có thể thử một lần khác.</>}</span><button type="button" class="btn led" onClick={veDau}>{EN ? 'New attempt from step 1' : 'Thử lại từ bước 1'}</button></div>)}
      </div>
    </section>
  );
}
const lanEN = (n) => (n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`);
// Mỗi giả thuyết có một thị trường mô phỏng riêng, nên đổi giả thuyết thì phần out-of-sample lại là dữ liệu mới.
const khacMo = (desk) => (!Object.keys(desk.moKet).some((k) => k !== desk.giaThuyet) ? '' : EN
  ? ' Each hypothesis has its own simulated market here, so this one is still unopened. In real life all your ideas share the same data, and every opening counts.'
  : ' Ở đây mỗi giả thuyết có một thị trường mô phỏng riêng, nên phần này vẫn chưa mở lần nào. Ngoài đời, mọi ý tưởng dùng chung một bộ dữ liệu, nên lần mở nào cũng phải tính.');

const VeDau = ({ veDau, children }) => (
  <div class="actions"><button type="button" class="btn led solid" onClick={veDau}>{EN ? 'Back to step 1' : 'Quay về bước 1'}</button><span class="hint">{children}{EN
    ? 'This attempt goes into your history. In step 1 you review your decisions, then run again from step 4.'
    : 'Lần thử này sẽ được lưu vào lịch sử. Ở bước 1, bạn xem lại các quyết định rồi chạy lại từ bước 4.'}</span></div>
);

// Một lần thử cũ, viết thành câu: kết quả từng chặng, rồi vì sao nó kết thúc. Bản lưu cũ không có số thì chỉ còn câu cuối.
export function ketLan(x) {
  const nam = (v) => `${signedPct(v, 1)} ${EN ? 'a year' : 'mỗi năm'}`;
  const y = [
    x.b5 !== undefined && (EN ? `step 5 promised ${nam(x.b5)}` : `bước 5 hứa ${nam(x.b5)}`),
    x.b6 !== undefined && (EN ? `step 6 gave ${nam(x.b6)}` : `bước 6 được ${nam(x.b6)}`),
    x.b9 !== undefined && (x.dung ? (EN ? `step 9 was stopped on day ${x.dung} at ${signedPct(x.b9, 1)}` : `bước 9 bị dừng ở phiên ${x.dung}, kết quả ${signedPct(x.b9, 1)}`) : EN ? `step 9 ended at ${signedPct(x.b9, 1)}` : `bước 9 kết thúc ở ${signedPct(x.b9, 1)}`),
    x.b9 === undefined && (x.doi ? (EN ? `passed step ${x.hong}, then you changed an earlier decision` : `đã qua bước ${x.hong} thì bạn đổi một quyết định phía trước`) : EN ? `failed at step ${x.hong}` : `không đạt ở bước ${x.hong}`),
  ].filter(Boolean).join(', ');
  return `${y[0].toUpperCase()}${y.slice(1)}.`;
}

// Vừa quay về bước 1: vì sao lần trước dừng lại, những quyết định đứng sau nó, rồi mới chạy lại bước 4.
const O_BUOC_1 = ['giaThuyet', 'loi', 'doTre', 'cachDat', 'phi'];
// Ba mục chọn lại ở bước 5, 7 và 9 chỉ hiện ở đây khi chính nó là nguyên nhân.
function nenXem(x, kq) {
  const { hong } = kq, m = kq.buoc[hong ?? 9], dung = m?.dungTai != null, dem = lechPhi(kq, x);
  const vay = dung && m.khongVay?.dungTai === null, hocThuoc = hong === 6 && ['thu', 'muoi'].includes(x.chinh);
  return Object.entries({
    giaThuyet: hong ? !hocThuoc && (hong !== 8 || dung) : !vay, chinh: hocThuoc, boiDung: dung, leverage: vay,
    loi: x.loi > 0, phi: dem || (hong === 4 && x.phi > 0.95), cachDat: (dem && x.cachDat === 'mot-lan') || (!!kq.buoc[8] && x.cachDat === 'cho'),
  }).filter(([, co]) => co).map(([k]) => k);
}
function BuocMot({ desk, dat, chay }) {
  const lan = desk.lanTruoc.length, x = desk.lanTruoc[lan - 1], [mo, setMo] = useState(null);
  const kq = useMemo(() => chayHoSo(x, x.hong), [x]), m = kq.buoc[kq.hong], xem = nenXem(x, kq), con = thieu(desk, 4);
  const sau = ['chinh', 'boiDung', 'leverage'].filter((k) => x[k] !== undefined && x[k] !== null), hien = [...O_BUOC_1, ...sau.filter((k) => xem.includes(k))];
  const cu = sau.filter((k) => !hien.includes(k)).map((k) => keQD(k, x[k])).join(EN ? '; ' : ', ');
  return (
    <section class="board ban-chay buoc-mot" tabIndex={-1} aria-label={EN ? 'Your desk, step 1' : 'Desk của bạn, bước 1'}>
      <div class="board-head"><h3>{EN ? 'Your desk is at step' : 'Desk của bạn đang ở bước'} 1: {STEPS[0].name}</h3><span>{EN ? `Attempt ${lan + 1}` : `Lần thử ${lan + 1}`}</span></div>
      <div class="ban-than">
        <p><b>{EN ? `Attempt ${lan}.` : `Lần thử ${lan}.`}</b> {m ? <>{EN ? `Failed at step ${kq.hong}.` : `Không đạt ở bước ${kq.hong}.`} {LY_DO[kq.hong](m, kq, x)}</> : ketLan(x)}</p>
        <p>{EN ? 'Keep or change each decision below. The ones marked “review this” had the most to do with that result.' : 'Bạn có thể giữ hoặc đổi từng quyết định dưới đây. Những mục ghi “nên xem lại” liên quan nhiều nhất tới kết quả vừa rồi.'}</p>
        <ul class="xem-qd">{hien.map((k) => {
          const f = TRUONG[k], v = desk[k], co = v !== undefined && v !== null, chon = f.options && (mo === k || (!co && k === 'phi'));
          return (
            <li key={k} class={xem.includes(k) ? 'nen-xem' : ''}>
              <span>{f.ten}{xem.includes(k) && <em>{EN ? 'review this' : 'nên xem lại'}</em>}</span>
              <b>{co ? f.hien(v) : EN ? 'not set' : 'chưa chọn'}{!co && x[k] !== undefined && <em>{EN ? 'last time' : 'lần trước'}: {f.hien(x[k])}</em>}</b>
              {!f.options ? <a href={`#/bai/${f.bai}`}>{EN ? 'Lesson' : 'Bài'} {f.bai}</a> : co || k !== 'phi' ? <button type="button" class="btn led nho" aria-expanded={!!chon} onClick={() => setMo(chon ? null : k)}>{EN ? (chon ? (co ? 'Keep' : 'Close') : co ? 'Change' : 'Set') : chon ? (co ? 'Giữ' : 'Đóng') : co ? 'Đổi' : 'Chọn'}</button> : <i />}
              {chon && <ChonNhanh k={k} dat={(a, b) => { dat(a, b); setMo(null); }} nay={v} />}
            </li>
          );
        })}</ul>
        {lechAi(desk) && <p class="hint"><LechAi desk={desk} /></p>}
        {cu && <p class="hint">{EN ? `Last time: ${cu}. The desk will ask you again when you get to that step.` : `Lần trước: ${cu}. Tới bước cần dùng, desk sẽ hỏi lại bạn.`}</p>}
        <div class="actions"><button type="button" class="btn led solid" disabled={con.length > 0} onClick={() => chay(4)}>{EN ? 'Go on and run step 4' : 'Đi tiếp, chạy bước 4'}</button>{con.length > 0 && <span class="hint">{EN ? 'Choose the cost first.' : 'Bạn chọn mức chi phí trước đã.'}</span>}</div>
      </div>
    </section>
  );
}
function ChonNhanh({ k, dat, nay }) {
  const f = TRUONG[k];
  return (
    <div class="chon-nhanh" role="group" aria-label={f.hoi}>
      <p>{f.hoi} <a href={`#/bai/${f.bai}`}>{EN ? 'See lesson' : 'Xem bài'} {f.bai}</a></p>
      <div class="actions">{f.options.filter((o) => o.v !== nay).map((o) => <button key={o.v} type="button" class="btn led" onClick={() => dat(k, o.v)}>{o.ten}</button>)}</div>
    </div>
  );
}

export const veThiTruong = (gt) => {
  const t = TY_LE[gt], ten = GIA_THUYET[gt].ten.toLowerCase();
  return EN ? `Your desk’s simulated market was picked so that ${ten} has a small edge. Nobody does that for you in real life: across ${TY_LE.thiTruong} markets of the same kind, at 0.95 points per round trip, the algorithm failed right at step 4 in ${t.hong4}.`
    : `Thị trường mô phỏng của desk được chọn sẵn để ${ten} có một lợi thế nhỏ. Ngoài đời không ai chọn giúp bạn như vậy: thử trên ${TY_LE.thiTruong} thị trường cùng kiểu, trừ 0,95 điểm mỗi round trip, có ${t.hong4} thị trường mà thuật toán không đạt ngay từ bước 4.`;
};
export { CAN, CACH_DAT, haoPhiThat, HAT, MAC_DINH, TRUONG };
