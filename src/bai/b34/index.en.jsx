import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { HeatMap, NhatKy } from '../../ui/hinh.jsx';
import { GhiBan } from '../../ban/ban.jsx';
import { TY_LE } from '../../sim/ban.js';
import { num, pct } from '../../core/format.js';
import { useTron } from '../../core/nhip.js';
import { A, COT, HANG, LAI, LUOT, MO_IT_NHAT, N, O_DINH, O_SACH, O_VUNG, SUT, THUOC, TONG, bang, diem, dongHang, hang, ke4, leoDoi, nhich, oCua, so, thaLeo, totNhat, uuTien } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b34.css';

const p2 = (x) => `${num(x, 2)}%`;
const sut2 = (x) => `−${p2(x)}`; // max drawdown always shows with a minus sign
const tienSut = (k) => Math.round((500 * sutO(k)) / 100);
const FMT = { lai: p2, tyle: (x) => num(x, 2), sut: (x) => `−${num(-x, 2)}%` };
const alpha = (j) => num(A[j], A[j] ? 1 : 0);
const luotChay = (n) => `${num(n)} ${n === 1 ? 'run' : 'runs'}`;
const tenO = (k) => { const [i, j] = oCua(k); return `N\u00a0=\u00a0${N[i]}, α\u00a0=\u00a0${alpha(j)}%`; };
const laiO = (k) => LAI[oCua(k)[0]][oCua(k)[1]];
const sutO = (k) => SUT[oCua(k)[0]][oCua(k)[1]];

function DoTham({ guess, play, keep, unlock, unlocked, read }) {
  const p = { mo: [], duong: [], o: null, doi: 0, thuoc: guess === 'chua' ? 'lai' : guess, ...play };
  const xongRef = useRef(null), chonRef = useRef(null);
  const daChot = p.chot !== undefined, t = p.thuoc, con = LUOT - p.mo.length;
  const [lan, setLan] = useState(0), soMo = Math.round(useTron(p.mo.length, lan, 900)); // quét cả hàng hay hill climbing thì các ô mở lần lượt
  const hien = soMo < p.mo.length ? p.mo.slice(0, soMo) : p.mo;
  const cells = useMemo(() => { const b = bang(t); return daChot ? b : b.map((r, i) => r.map((v, j) => (hien.includes(so(i, j)) ? v : null))); }, [t, daChot, p.mo, soMo]);
  const [lo, hi] = useMemo(() => { const f = bang(t).flat(); return [Math.min(...f), Math.max(...f)]; }, [t]);
  const luu = (x) => keep({ ...p, ...x });
  const moThem = (ds, o) => { if (ds.length > 1) setLan(lan + 1); luu({ mo: [...new Set([...p.mo, ...ds])], o, duong: [] }); };
  const bam = (i, j) => {
    const k = so(i, j);
    if (daChot || p.mo.includes(k)) return luu({ o: k });
    if (con > 0) moThem([k], k);
  };
  const doiThuoc = (v) => luu({ thuoc: v, doi: p.doi + (daChot || v === t ? 0 : 1) });
  const leo = () => { setLan(lan + 1); const r = leoDoi(t, p.o, p.mo, LUOT); luu({ mo: r.mo, duong: r.duong, o: r.duong.at(-1) }); };
  const [oi, oj] = p.o === null ? [null, null] : oCua(p.o);
  const chuaMo = (ds) => ds.filter((k) => !p.mo.includes(k));
  const dong = oi === null ? [] : A.map((_, j) => so(oi, j)), cot = oi === null ? [] : N.map((_, i) => so(i, oj));
  const thieuDong = chuaMo(dong).length, thieuCot = chuaMo(cot).length;
  const nhatDaMo = p.mo.length ? totNhat(t, p.mo) : null;
  const chot = () => { luu({ chot: p.o, tc: t }); setTimeout(() => xongRef.current?.focus({ preventScroll: true }), 0); };
  const dem = (v) => { luu({ dem: v }); unlock(); setTimeout(() => chonRef.current?.focus({ preventScroll: true }), 0); };

  const r0 = con === 0 && p.duong.length > 0 && ke4(p.duong.at(-1)).some((k) => !p.mo.includes(k));
  const marks = {};
  p.duong.filter((k) => hien.includes(k)).forEach((k) => { marks[oCua(k).join('-')] = 'b34-duong'; });
  if (daChot) { dongHang(t).forEach((k) => { marks[oCua(k).join('-')] = 'b34-dau'; }); marks[oCua(O_SACH).join('-')] = 'b34-sach'; marks[oCua(p.chot).join('-')] = 'b34-ban'; }

  return (
    <>
      <div class="lead">
        <h2>31 backtests</h2>
        <p>Each cell is one pair of N and α. Tap a covered cell to backtest that pair, which uses up one run. You can open cells one at a time, test a whole row or column, or use <Term k="leodoi">hill climbing</Term>. When you’re happy with a cell, lock it in.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>{daChot ? 'The whole table' : '25 values of N × 7 values of α'}</h3><span>Figures from Tables 01 and 02 of the book, pp. 118–119</span></div>
        {(daChot || guess === 'chua') && <Segments label={daChot ? 'Color the table by' : 'Score by (you can switch any time)'} value={t} options={Object.entries(THUOC).map(([v, x]) => ({ v, ten: x.ten }))} onChange={doiThuoc} />}
        <div class="b34-san">
          <div class="b34-lenh">
            <p class="b34-o" aria-live="polite"><span>{p.o === null ? <>No cell selected.<br />Tap any cell to start.</> : <><b>{tenO(p.o)}</b><br />Profit <b>{p2(laiO(p.o))}</b>, max drawdown <b>{sut2(sutO(p.o))}</b>{t === 'tyle' && <>, ratio <b>{num(diem(t, p.o), 2)}</b></>}</>}</span>{!daChot && <b>{luotChay(con)} left</b>}</p>
            {!daChot && p.duong.length > 0 && <p class="hint">{p.duong.length > 1 ? `Hill climbing took ${p.duong.length - 1} ${p.duong.length === 2 ? 'step' : 'steps'} along the dots, then stopped` : 'Hill climbing couldn’t take a single step'}{r0 ? ' because you ran out of runs.' : ' because no neighbor scores higher.'}</p>}
            {!daChot && <div class="b34-nut">
              {p.o !== null && <>
                <button type="button" class="btn led" disabled={!thieuDong || thieuDong > con} onClick={() => moThem(dong, totNhat(t, dong))}>{thieuDong ? `Test this row (${luotChay(thieuDong)})` : 'This row is done'}</button>
                <button type="button" class="btn led" disabled={!thieuCot || thieuCot > con} onClick={() => moThem(cot, totNhat(t, cot))}>{thieuCot ? `Test this column (${luotChay(thieuCot)})` : 'This column is done'}</button>
                <button type="button" class="btn led" disabled={con === 0} onClick={leo}>Hill climb from here</button>
                <button type="button" class="btn led" disabled={nhatDaMo === p.o} onClick={() => luu({ o: nhatDaMo, duong: [] })}>{nhatDaMo === p.o ? 'This is the best cell so far' : 'Go to the best cell so far'}</button>
              </>}
              <button type="button" class="btn led solid b34-chot" disabled={p.o === null || p.mo.length < MO_IT_NHAT} onClick={chot}>{p.o === null || p.mo.length < MO_IT_NHAT ? `Lock in this cell (open ${MO_IT_NHAT} first, ${p.mo.length} so far)` : `Lock in ${tenO(p.o)}`}</button>
            </div>}
            {daChot && <p class="hint">B is the cell you locked in, S is the book’s pick, and 1 is the winner by the score on display.</p>}
          </div>
          <div class="b34-map">
            <HeatMap cells={cells} rowNames={N.map(String)} colNames={A.map((_, j) => alpha(j))} rowTitle="N" colTitle="α (%)" fmt={FMT[t]} lo={lo} hi={hi}
              picked={p.o === null || !(daChot || hien.includes(p.o)) ? null : oCua(p.o)} onPick={bam} marks={marks} label={`Table of ${HANG} values of N by ${COT} values of α. Brighter means a better score`} />
          </div>
        </div>
        {daChot && <KetQua p={p} guess={guess} xongRef={xongRef} />}
        {daChot && <Nhich p={p} dem={dem} chonRef={chonRef} />}
        {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>}
      </div>
      <p class="fine">The book doesn’t say how many years these tables cover, or whether fees were deducted. Use them to compare cells with each other, and don’t read them as yearly returns. Both are titled “Mean-Reversion Algorithms,” but they show this prediction algorithm (<a href="#/dinh-chinh">errata</a>). The limit of {LUOT} runs is this lesson’s own rule.</p>
      {!unlocked && <p class="fine">Lock in a cell, then pick one to run, and the explanation will open.</p>}
    </>
  );
}

const CHAM_BANG = { lai: 'profit', tyle: 'profit divided by max drawdown', sut: 'max drawdown' };
function KetQua({ p, guess, xongRef }) {
  const tc = p.tc, h = hang(tc, p.chot), dau = dongHang(tc), uu = uuTien(tc), l = useMemo(() => leoDoi(tc, so(N.indexOf(21), A.indexOf(0.3))), [tc]), tha = useMemo(() => thaLeo(tc), [tc]);
  const oL = l.duong.at(-1), rankMo = Object.keys(THUOC).filter((x) => totNhat(x, p.mo) === p.chot);
  const sutBang = dongHang('sut').map(laiO);
  return (
    <div class="verdict" tabIndex={-1} ref={xongRef}>
      <p><b>{h === 1 ? 'You locked in the best cell in the table.' : `Your cell ranks ${h} out of ${TONG}.`}</b> {guess === 'chua'
        ? <>You didn’t choose a score in advance{p.doi ? `, and you switched it ${p.doi === 1 ? 'once' : `${num(p.doi)} times`} along the way` : ''}. Among the {p.mo.length} cells you opened, yours {rankMo.length ? `comes first by ${rankMo.map((x) => CHAM_BANG[x]).join(' and by ')}` : 'doesn’t come first by any of the three scores'}.</>
        : <>You had decided in advance to score by {CHAM_BANG[tc]}.</>}</p>
      <div class="stats">
        <Stat label="Profit of your cell" value={p2(laiO(p.chot))} />
        <Stat label="Max drawdown" value={sut2(sutO(p.chot))} note={`${num(tienSut(p.chot))} million out of 500 million VND`} />
        <Stat label="Rank by your score" value={`${h}/${TONG}`} />
        <Stat label="Backtests run" value={`${p.mo.length} pairs`} note={`the full table has ${TONG}`} />
      </div>
      <h3 class="lead-in" style={{ marginTop: '22px' }}>Change the score and the winner changes</h3>
      <NhatKy label="Three scores and the winner by each" cot={['Score', 'Winner', 'Profit', 'Max drawdown']} dong={[
        { id: 'lai', o: ['Profit', tenO(O_DINH), p2(laiO(O_DINH)), sut2(sutO(O_DINH))] },
        { id: 'tyle', o: ['Profit divided by max drawdown', tenO(totNhat('tyle')), p2(laiO(totNhat('tyle'))), sut2(sutO(totNhat('tyle')))] },
        { id: 'sut', o: ['Max drawdown', `${dongHang('sut').length} cells tied`, `${p2(Math.min(...sutBang))} to ${p2(Math.max(...sutBang))}`, sut2(sutO(dongHang('sut')[0]))] },
      ]} />
      <h3 class="lead-in" style={{ marginTop: '22px' }}>Four ways to search, all scored by {CHAM_BANG[tc]}</h3>
      <NhatKy label="Four searches of the same table" cot={['Search', 'Runs', 'Stopped at', 'Rank']} dong={[
        { id: 'luoi', o: ['Grid search over every pair', TONG, dau.length > 1 ? `${dau.length} cells tied` : tenO(dau[0]), 1] },
        { id: 'uu', o: ['Fix α = 1% and sweep N, then sweep α', uu.mo.length, tenO(uu.o), hang(tc, uu.o)] },
        { id: 'leo', o: [`Hill climbing from N = 21, α = ${alpha(A.indexOf(0.3))}%`, l.mo.length, tenO(oL), hang(tc, oL)] },
        { id: 'ban', o: ['You', p.mo.length, tenO(p.chot), h] },
      ]} />
      <p class="hint">The second row is a priority parameter search. The book also spends 31 runs on it but ends at N = 15, α = 0.3% (p. 117). It may have used a different score. It doesn’t say which one.</p>
      {tc !== 'sut' && <p class="hint">The book starts climbing from this same cell but moves along N first, and it reaches N = 19, α = 0.2%, its best pair (p. 117). This lesson always takes the steepest step and ends up somewhere else. Which uphill step you take first can decide where you stop.</p>}
      <p class="hint">Start hill climbing from each of the {TONG} cells in turn and it stops at {tha.dinh} different peaks. Only {tha.toi} of those climbs reach {dau.length > 1 ? 'one of the winning cells' : 'the winning cell'}.</p>
    </div>
  );
}

const UNG_VIEN = [
  { id: 'dinh', k: O_DINH, ten: 'Most profitable cell' }, { id: 'sach', k: O_SACH, ten: 'The book’s pick' }, { id: 'vung', k: O_VUNG, ten: 'Middle of a high area' },
];
const T0 = 40, T1 = 140, vt = (x) => `${Math.max(0, Math.min(100, ((x - T0) / (T1 - T0)) * 100))}%`;
function Nhich({ p, dem, chonRef }) {
  const ds = UNG_VIEN.some((u) => u.k === p.chot) ? UNG_VIEN : [...UNG_VIEN, { id: 'minh', k: p.chot, ten: 'Your cell' }];
  const c = ds.find((u) => u.id === p.dem) ?? null, n = c && nhich(c.k), mat = c && 1 - n.thap / laiO(c.k);
  return (
    <div class="verdict">
      <h3>What is left if you’re one step off?</h3>
      <p>When the market changes, the best pair shifts with it. The gray bar runs from the lowest neighbor to the highest, meaning N, α or both are off by one step. The white mark is the cell’s own profit. Which cell do you want to run?</p>
      <div class="b34-thang" aria-hidden="true"><span><i>{T0}%</i><i>{(T0 + T1) / 2}%</i><i>{T1}%</i></span></div>
      <ul class="b34-dai">
        {ds.map((u) => {
          const x = nhich(u.k);
          return (
            <li key={u.id} class={p.dem === u.id ? 'b34-chon' : ''}>
              <span><b>{u.ten}{u.id !== 'minh' && u.k === p.chot ? ', also your cell' : ''}</b><small>{tenO(u.k)}</small><small>Profit {p2(laiO(u.k))}, max drawdown {sut2(sutO(u.k))}</small></span>
              <span class="b34-truc" role="img" aria-label={`Profit ${p2(laiO(u.k))}, neighbors from ${p2(x.thap)} to ${p2(x.cao)}`}><i style={{ left: vt(x.thap), width: `calc(${vt(x.cao)} - ${vt(x.thap)})` }} /><b style={{ left: vt(laiO(u.k)) }} /></span>
              <button type="button" class={p.dem === u.id ? 'btn led solid' : 'btn led'} aria-pressed={p.dem === u.id} onClick={() => dem(u.id)}>{p.dem === u.id ? 'Your pick' : 'Pick this cell'}</button>
            </li>
          );
        })}
      </ul>
      {c && <div tabIndex={-1} ref={chonRef} style={{ outline: 'none', marginTop: '14px' }}>
        <p>You picked <b>{tenO(c.k)}</b>. One step off in the worst direction, its profit drops from {p2(laiO(c.k))} to <b>{p2(n.thap)}</b>, which is {pct(mat)} less. {LOI[c.id]()}</p>
        <p class="hint">This is still in-sample data, the prices used for tuning. The book’s tables don’t show which cell would do better in real trading.</p>
      </div>}
      <TableView title="See the numbers for each cell" head={['Cell', 'Profit', 'Lowest neighbor', 'Highest neighbor', 'Max drawdown']} rows={ds.map((u) => [tenO(u.k), p2(laiO(u.k)), p2(nhich(u.k).thap), p2(nhich(u.k).cao), sut2(sutO(u.k))])} />
      <p class="hint">Around N = 30, one step in the table is 5 days (25, 30, 35). Around N = 19 or 21 it is only 1 day, so this comparison is a little unfair to the N = 30 cell.</p>
    </div>
  );
}
const LOI = {
  dinh: () => 'It has the highest profit in the table, and it also falls the furthest of the three suggested cells.',
  sach: () => `It has the smallest drawdown of the three suggested cells, but it sticks out from everything around it. None of its neighbors reaches ${num(Math.ceil(nhich(O_SACH).cao))}%.`,
  vung: () => `It falls the least of the three suggested cells. The price is a max drawdown of ${sut2(sutO(O_VUNG))}, ${num(sutO(O_VUNG) - sutO(O_SACH), 2)} points deeper than the book’s pick.`,
  minh: () => `For comparison, the book’s pick loses ${pct(1 - nhich(O_SACH).thap / laiO(O_SACH))} and the middle of the high area loses ${pct(1 - nhich(O_VUNG).thap / laiO(O_VUNG))}.`,
};

const SAY = { lai: 'score by profit', tyle: 'score by profit divided by maximum drawdown', sut: 'score by drawdown', chua: 'look at the numbers first, then choose a score' };
const MO_DAU = {
  lai: () => <>By profit, N = 30, α = 0.1% wins: it made 128.11% with a −14.04% maximum drawdown. The book’s pick trails by 0.49 percentage points, but its drawdown is 2.21 percentage points shallower (<Page n="117–119" />).</>,
  tyle: () => <>Your score lands on the same cell as the book: N = 19, α = 0.2%, which made 127.62% with a maximum drawdown of −11.83% (<Page n="117" />). It isn’t the most profitable cell in the table.</>,
  sut: () => <>By drawdown, eight cells tie for first at −10.56%, and they make only 56.37% to 85.31%. The book’s pick has a drawdown 1.27 points deeper and makes 127.62% (<Page n="117–119" />).</>,
  chua: () => <>If you choose the score after you’ve seen the numbers, you can find one that praises whichever cell you like. The three scores above give three different results (<Page n="118–119" />).</>,
};

const tong = (k, c) => ['quan-tinh', 'hoi-quy', 'luoi'].reduce((s, g) => s + TY_LE[g][k][c], 0);
const hong = (k) => pct(tong(k, 'hong6') / tong(k, 'toi6'));

export default function Lesson34() {
  return (
    <LessonShell id={34}
      intro={
        <div class="prose">
          <p>Every morning the algorithm in this lesson predicts how far today’s <Term k="vn30f1m">VN30F1M</Term> close will be from yesterday’s, in percent. If it expects a rise bigger than the threshold α, it buys. If it expects a drop bigger than α, it goes <Term k="vitheban">short</Term>. The order goes in at the <Term k="ato">ATO</Term> auction in the morning, and the position is closed at the <Term k="atc">ATC</Term> auction at the end of the day. N is the number of past days it uses to make the prediction.</p>
          <p>With 25 values of N and 7 values of α, you have 175 pairs of <Term k="thamso">parameters</Term>. It’s 21:40. Backtesting one pair takes 20 minutes and gives you two numbers: the profit and the <Term k="mdd">maximum drawdown</Term>. By 8:00 tomorrow there is only time for 31 pairs. That’s when 500 million VND starts trading on the one you locked in.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'How will you score each pair?',
        options: [
          { id: 'lai', text: 'By profit: the pair that makes the most money wins' },
          { id: 'tyle', text: 'By profit divided by maximum drawdown' },
          { id: 'sut', text: 'By drawdown: the pair that falls the least wins' },
          { id: 'chua', text: 'No rush. I’ll see the numbers first, then choose a score' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <DoTham {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]()}</p>
          <p>The proper name for this score is the <Term k="hammuctieu">objective function</Term>. The book wants it to balance risk and return, and often uses the <Term k="sharpe">Sharpe ratio</Term> (<Page n="114" />). Fixing it before you see any numbers is this lesson’s own advice.</p>
          <p><Term k="timluoi">Grid search</Term> tries all 25 × 7 = 175 pairs. A priority parameter search sweeps one parameter at a time, so it needs only 25 + 7 − 1 = 31 runs. The book’s ends at N = 15, α = 0.3%, with a profit of 103.95% (<Page n="117" />). Hill climbing takes even fewer runs but often gets stuck on a low peak.</p>
          <p>Before you search, turn any number that should follow the market into a rule, such as a threshold based on how much prices moved recently (<Page n="115" />). Only tune an idea you can explain, on enough past data for plenty of trades (<Page n="114" />). And the best pair on past prices may not do as well on future ones (<Page n="116" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>The book’s tables only cover in-sample data. For the three hypotheses you can pick for your desk, we also have out-of-sample data, so we can measure how often each way of tuning fails step 6, meaning that it keeps less than half of its yearly return out-of-sample. Across {num(3 * TY_LE.thiTruong)} simulated markets, one pair at the highest peak failed step 6 in {hong('dinh')} of cases, and one pair from the middle of a stable area in {hong('vung')}. That’s a little better, though not every time. The number of pairs matters much more: one pair per weekday failed in {hong('thu')} of cases, and ten pairs in {hong('muoi')}.</p>
          <GhiBan k="chinh"><p>This choice is for the algorithm on your own desk. We build a table of 175 pairs for it, then take the pair the way you choose here. In lesson 35, step 5 runs with it.</p></GhiBan>
          <HienNay k="gio-giao-dich-phai-sinh" />
          <HienNay k="tong-phi-phai-sinh-mot-vong" />
        </>
      }
    />
  );
}
