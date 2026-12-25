import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { OMa } from '../../py/o-ma.jsx';
import { chayPython } from '../../py/may.js';
import { useTien } from '../../core/nhip.js';
import { num, pct, signed } from '../../core/format.js';
import { banChep, BAY, CO_N, DO, docDo, gio, KIEM, LO, LOI, LOI_GIAI, MAU, N0, N5, SANG, SAU, soHaiBan, TONG_CHEP } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b61.css';

const TEN = { cho: 'Do nothing', mua: 'Open long', ban: 'Open short', giu: 'Hold', dong: 'Close' };
const mauLai = (x) => (x > 0 ? 'up' : x < 0 ? 'down' : 'tc');
const gia1 = (x) => num(x, Number.isInteger(x) ? 0 : 1);

// The scale fits the data: with a small N, the old function’s SMA sits far above the price.
function truc(ds) {
  const lo = Math.min(...ds), hi = Math.max(...ds), b = [2, 5, 10, 20, 50, 100].find((k) => (hi - lo) / k <= 6);
  const min = Math.floor(lo / b) * b, max = Math.ceil(hi / b) * b;
  return { min, max, ticks: Array.from({ length: (max - min) / b + 1 }, (_, i) => min + i * b), fmt: (v) => num(v), tip: (v) => `${num(v, 2)} points` };
}
function DoThi({ n, cao = 230 }) {
  const d = useMemo(() => banChep(n), [n]), p = useTien(n, 900); // vừa đổi N thì hai đường vẽ lại từ đầu buổi
  return (
    <figure class="solo">
      <figcaption><i class="key white" />Price <i class="key dash b61-key" />{num(n)}-tick SMA from the function</figcaption>
      <LineChart height={cao} den={p < 1 ? p * SANG : undefined} label={`Price and the ${num(n)}-tick SMA from the function. At the end the price is ${num(d.gia.at(-1)[1], 1)} and the SMA is ${num(d.sma.at(-1)[1], 1)}.`}
        series={[{ id: 'gia', name: 'price', tone: 'white', points: d.gia, end: false }, { id: 'sma', name: 'SMA', tone: 'dash', points: d.sma, end: false }]}
        tipX={(v) => <em>{gio(v)}</em>}
        x={{ min: 0, max: SANG, ticks: [0, 1800, 3600, 5400], fmt: (v) => gio(v).slice(0, 5), label: 'Time' }}
        y={truc([...d.gia, ...d.sma].map((p) => p[1]))} />
    </figure>
  );
}

const NHAN_N = { duyet: 'You approved the function', them: 'You wanted to run more data', so: 'You wanted to compare the charts', nho: 'You wanted to try six prices you can add up' };

function SoiBanChep({ guess, p, keep, sang2 }) {
  const { n, thu, o, cong, bo } = p, d = useMemo(() => banChep(n), [n]);
  const doi = (v) => keep({ n: v, thu: thu.includes(v) ? thu : [...thu, v] });
  const tong = o.reduce((s, i) => s + SAU[i], 0), du = thu.length >= 3 || cong;
  const cham = (i) => {
    if (cong) { keep({ bo: i }); return; }
    const moi = o.includes(i) ? o.filter((x) => x !== i) : [...o, i];
    keep({ o: moi, ...(moi.reduce((s, k) => s + SAU[k], 0) === TONG_CHEP ? { cong: true } : {}) });
  };
  return (
    <>
      <div class="lead">
        <h2>Find the bug without the code</h2>
        <p>{NHAN_N[guess]}. Your colleague hasn’t sent the code yet, but you can call his function with any N. Try at least two other values and see what comes back.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Your colleague’s SMA function</h3><span>Simulated prices, {num(SANG)} ticks, {gio(0).slice(0, 5)} to {gio(SANG).slice(0, 5)}</span></div>
        <div class="controls"><Segments label="N, the number of ticks to average" value={n} options={CO_N.map((v) => ({ v, ten: num(v) }))} onChange={doi} /></div>
        <DoThi n={n} />
        <div class="stats b61-ba">
          <Stat label="Signals all morning" value={num(d.tinHieu)} />
          <Stat label="SMA above the price" value={pct(d.tren)} note="share of ticks" />
          <Stat label="SMA at the end" value={num(d.sma.at(-1)[1], 1)} note={`the price is ${num(d.gia.at(-1)[1], 1)}`} />
        </div>
        {!du && <p class="hint">{thu.length < 2 ? 'Nothing looks odd at N = 2,000. Try a smaller N.' : 'Try one more N. After that, a small test by hand opens below.'}</p>}
      </div>
      {du && (
        <div class="board">
          <div class="board-head"><h3>Six prices, N = {N5}</h3><span>The newest price is on the right</span></div>
          <p>The function returns an SMA of <b>{num(TONG_CHEP / N5)}</b>, so the prices it added up come to <b>{num(TONG_CHEP)}</b>. {cong ? <>You’ve reached the same total. Now tap the price that should <b>not</b> be in it.</> : 'Which prices did it add? Tap them until you reach that total.'}</p>
          <div class="b61-o" role="group" aria-label="Six prices, oldest on the left, newest on the right">
            {SAU.map((v, i) => <button key={i} type="button" class={cong ? (bo === i ? 'bo' : 'on') : o.includes(i) ? 'on' : ''} aria-pressed={cong ? bo !== i : o.includes(i)} disabled={cong && bo === 0} onClick={() => cham(i)}>{num(v)}</button>)}
          </div>
          {!cong && <p class="hint" aria-live="polite">{o.length ? `${o.length} ${o.length === 1 ? 'price' : 'prices'}, total ${num(tong)}. ${tong < TONG_CHEP ? `${num(TONG_CHEP - tong)} to go.` : ''}` : 'You haven’t picked a price yet.'}</p>}
          {cong && (
            <div class="verdict b61-ket" aria-live="polite">
              <p><b>The function adds up 6 prices and divides by {N5}.</b> {bo === undefined ? `The average of the five newest prices has to lie between the lowest and the highest of them. It can’t be ${num(TONG_CHEP / N5)}.` : bo === 0 ? `Take out ${num(SAU[0])}, the oldest price, and you get 5,215 ÷ 5 = 1,043.` : bo === 5 ? 'That’s the newest price, so the SMA needs it. Look for the one that isn’t among the five newest.' : 'That’s one of the five newest prices, so it belongs. Look for an older one.'}</p>
              {bo === 0 && <>
                <p>One price too many pushes the SMA up by the price divided by N. With the price at 1,040 and N = 20, that’s 52 points, and anyone would notice. At N = {num(N0)} it’s only 0.52 points, so the chart still looks fine.</p>
                <div class="actions"><button type="button" class="btn led solid" onClick={sang2}>Play the algorithm for 7 ticks</button></div>
              </>}
            </div>
          )}
        </div>
      )}
    </>
  );
}

const LY_DO = [
  () => 'The price was already above the SMA on the previous tick, and it still is. Nothing has crossed, so there is no signal.',
  () => 'The price fell 1 point but is still above the SMA. The rule only looks for a crossing, so a falling price isn’t enough.',
  () => 'On the previous tick the price was 1,044, above the SMA of 1,043.6. Now it’s 1,042, below the SMA. The price has crossed down, so you open a short.',
  () => 'You went short at 1,042 and the price is now 1,039. That’s a 3-point profit, and you need 4 to take it. The stop-loss formula on p. 233 subtracts 3 from the opening price, which gives exactly 1,039. Follow it here and you would close a position that is making money.',
  () => 'You’re only 1 point ahead now. The price hasn’t reached either level, so you hold.',
  () => 'The price has just crossed above the SMA. But while a position is open, the rule only looks at take-profit and stop-loss. You’re 1 point behind, so you still hold.',
  () => 'You went short at 1,042 and the price is now 1,045. That’s a 3-point loss, which is your stop-loss, so you close.',
];
function ChayTay({ p, keep, sang3, dau }) {
  const { lam, qua } = p, het = qua >= BAY.length, b = BAY[Math.min(qua, BAY.length - 1)], tra = lam[qua];
  const xong = BAY.slice(0, het ? BAY.length : qua + (tra ? 1 : 0));
  const dung = lam.filter((v, i) => v === BAY[i].viec).length;
  const nut = b.vt ? ['giu', 'dong'] : ['cho', 'mua', 'ban'];
  return (
    <>
      <div class="lead" ref={dau} tabIndex={-1}>
        <h2>Play the algorithm for 7 ticks</h2>
        <p>This time the SMA covers {N5} ticks and adds up exactly {N5} prices. When the price crosses above the SMA, open a <Term k="vithemua">long</Term>. When it crosses below, open a <Term k="vitheban">short</Term>. Landing exactly on the SMA counts as a crossing. While you hold a <Term k="vithe">position</Term>, only two levels matter: your <Term k="chotloi">take-profit</Term> at {LOI} points of gain and your <Term k="catlo">stop-loss</Term> at {LO} points of loss.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>{het ? 'All 7 ticks done' : `Tick ${qua + 1} of ${BAY.length}`}</h3><span>Simulated prices</span></div>
        {!het && <>
          <div class="b61-cua" role="img" aria-label={`${num(b.roi)} has just dropped out and ${num(b.p)} has come in. The five prices in the average: ${b.cua.map((v) => num(v)).join(', ')}.`}>
            <s>{num(b.roi)}</s>{b.cua.map((v, i) => <b key={i} class={i === N5 - 1 ? 'moi' : ''}>{num(v)}</b>)}
          </div>
          <div class="table-scroll">
            <table class="quote b61-hai">
              <caption class="sr">Price against the SMA on the previous tick and on this one</caption>
              <thead><tr><th scope="col">Tick</th><th scope="col">Price</th><th scope="col">SMA {N5}</th><th scope="col">Price vs. SMA</th></tr></thead>
              <tbody>
                <tr><th scope="row">Previous</th><td>{num(b.giaTruoc)}</td><td>{num(b.smaTruoc, 1)}</td><td>{b.giaTruoc > b.smaTruoc ? 'above' : 'below'}</td></tr>
                <tr><th scope="row">Current</th><td>{num(b.p)}</td><td>{num(b.sma, 1)}</td><td>{b.p > b.sma ? 'above' : 'below'}</td></tr>
              </tbody>
            </table>
          </div>
          <p>{b.vt ? <>You’re short 1 contract, opened at {num(b.vt.gia)}.</> : 'You have no open position.'}</p>
          <div class="btn-row" role="group" aria-label="What the algorithm should do">
            {nut.map((v) => <button key={v} type="button" class={`btn led ${tra === v ? 'solid' : ''}`} aria-pressed={tra === v} disabled={!!tra} onClick={() => keep({ lam: [...lam, v] })}>{TEN[v]}</button>)}
          </div>
          {tra && (
            <div class="verdict" aria-live="polite">
              <p><b>{tra === b.viec ? 'That’s what the rule says.' : `The rule says: ${TEN[b.viec].toLowerCase()}.`}</b> {LY_DO[qua]()}</p>
              <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ qua: qua + 1 })}>{qua + 1 < BAY.length ? 'Next tick' : 'Review all 7 ticks'}</button></div>
            </div>
          )}
        </>}
        {xong.length > 0 && <NhatKy label="Ticks so far" cot={['Tick', 'Price', 'SMA', 'Rule', 'You']} dong={xong.map((x, i) => ({ id: i, o: [num(i + 1), num(x.p), num(x.sma, 1), TEN[x.viec], lam[i] === x.viec ? '✓' : `✕ ${TEN[lam[i]]}`] }))} />}
        {het && (
          <div class="verdict">
            <p><b>You got {dung} of {BAY.length} ticks right.</b> By the rule, the algorithm went short at 1,042, closed at 1,045 and lost 3 points. A trading day has thousands of ticks like these, so now you’ll write the code that handles them.</p>
            <div class="actions"><button type="button" class="btn led solid" onClick={sang3}>Write the three functions</button></div>
          </div>
        )}
      </div>
    </>
  );
}

const veVong = (v) => [gio(v[0]), v[1] > 0 ? 'Long' : 'Short', gio(v[2]), <span class={mauLai(v[3])}>{signed(v[3] / 10, 1)}</span>];
function SoSanh({ cua, read }) {
  const h = useMemo(() => soHaiBan(), []), chep = h.vongChep.map((x) => [x.t, x.h, x.ra, x.lai]), cot = ['In', 'Position', 'Out', 'Points'];
  const lai = (ds) => ds.reduce((s, x) => s + x[3], 0) / 10, a = lai(chep), b = cua ? lai(cua.vong) : null;
  return (
    <>
      <div class="stats b61-ba">
        <Stat label="Old function" value={`${num(h.chep)} signals`} note={<>three trades, {signed(a, 1)} points</>} />
        <Stat label="Your function" value={cua ? `${num(cua.so)} signals` : 'no result'} note={cua ? <>three trades, {signed(b, 1)} points</> : 'press Run again'} />
        <Stat label="Signals in common" value={cua ? num(h.trung) : '…'} note="same second, same side" />
      </div>
      {cua && <div class="two b61-doi">
        <figure><figcaption>Old function</figcaption><NhatKy label="The old function’s three trades" cot={cot} dong={chep.map((v, i) => ({ id: i, o: veVong(v) }))} /></figure>
        <figure><figcaption>Your function</figcaption><NhatKy label="Your function’s three trades" cot={cot} dong={cua.vong.map((v, i) => ({ id: i, o: veVong(v) }))} /></figure>
      </div>}
      <p class="verdict"><b>The wrong function made money and the right one lost some.</b> One morning can’t tell you which code is correct, because both are trading on random prices. The six-price test can, because you knew the answer in advance. We also ran 2,000 other mornings, and the two functions never had a single signal in common.</p>
      <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
    </>
  );
}

function SMA({ guess, play, keep, unlock, unlocked, read }) {
  const p = { chang: 1, n: N0, thu: [N0], o: [], lam: [], qua: 0, ...play };
  const dau = useRef(null), kq = useRef(null), ma = useRef(play?.ma ?? MAU);
  const [dangDo, setDangDo] = useState(false);
  const toi = (ref) => setTimeout(() => { ref.current?.focus({ preventScroll: true }); ref.current?.scrollIntoView({ block: 'start' }); }, 0);
  const sang = (n) => { keep({ chang: n }); toi(dau); };
  const xong = async () => {
    setDangDo(true);
    let r = null;
    try { r = docDo((await chayPython({ code: ma.current + DO(), hetGio: 30_000 })).in); } catch { /* if Python breaks, still open the explanation */ }
    setDangDo(false);
    keep({ dat: true, cua: r ?? undefined });
    unlock();
    toi(kq);
  };
  if (p.chang === 1) return <><SoiBanChep guess={guess} p={p} keep={keep} sang2={() => sang(2)} /><p class="fine">The prices here move at random from a fixed seed, and we assume one <Term k="tick">tick</Term> per second.</p></>;
  if (p.chang === 2) return <ChayTay p={p} keep={keep} sang3={() => sang(3)} dau={dau} />;
  return (
    <>
      <div class="lead" ref={dau} tabIndex={-1}>
        <h2>Write three functions for the algorithm</h2>
        <p>Here is your colleague’s code. The first function adds up one price too many, the second hasn’t been written, and the third is only right for a long position. Press Run to see which tests they fail, then fix them.</p>
      </div>
      <OMa khoa="b61-sma" tieuDe="Three functions for the SMA algorithm" mau={MAU} kiem={KIEM} daLuu={play?.ma} luu={(m) => { ma.current = m; keep({ ma: m.slice(0, 8000) }); }} daDat={play?.dat} daTruot={play?.truot} onTruot={(n) => keep({ truot: n })} onDat={xong} loiGiai={LOI_GIAI} cao={20}
        goiY={[
          <><code>prices[-n:]</code> gives you exactly the last n items. Before that, handle the case where there are fewer than n prices.</>,
          <>The SMA on the previous tick is <code>sma(prices[:-1], n)</code>. It can be <code>None</code>.</>,
          'Compare the previous price with the previous SMA, then the current price with the current SMA. The price has only crossed if the two comparisons point in opposite directions.',
          <>In <code>should_close</code>, work out the profit first: <code>price - entry</code> for a long, <code>entry - price</code> for a short. After that, one condition covers both sides.</>,
        ]} />
      {dangDo && <p class="fine" role="status">Running your three functions over {num(SANG)} ticks…</p>}
      {p.dat && (
        <div class="board" ref={kq} tabIndex={-1}>
          <div class="board-head"><h3>The same morning, N = {num(N0)}</h3><span>Simulated, take-profit and stop-loss both 3 points, before fees</span></div>
          <SoSanh cua={p.cua} read={read} />
        </div>
      )}
      {!unlocked && <p class="fine">The explanation opens when all ten tests pass. If you’re stuck, use the hints. After three failed runs you can also open the solution.</p>}
      {p.dat && <p class="fine">We picked this morning because the wrong function happens to make money on it. Averaged over 2,000 mornings, both functions come out close to 0 points before fees.</p>}
    </>
  );
}

const NOI = { duyet: 'go live right away', them: 'run another month of data', so: 'compare it with another chart', nho: 'try six prices you can add up' };
const MO_DAU = {
  duyet: 'You approved a function that is wrong.',
  them: 'Another month of data gives you the same wrong SMA and the same steady signals.',
  so: 'You would hardly see the bug by eye, because the SMA is only 0.52 points off.',
  nho: 'You picked the right test.',
};

export default function Lesson61() {
  return (
    <LessonShell id={61}
      intro={
        <div class="prose">
          <p>Your desk needs a simple algorithm to try out its trading system on the <Term k="vn30f1m">VN30F1M</Term> contract. A colleague has coded the <Term k="sma">simple moving average (SMA)</Term> algorithm in Python. It buys when the price crosses above the average and sells when it crosses below. Each point is worth 100,000 VND.</p>
          <p>He sends you a chart of one morning, with N = 2,000 <Term k="tick">ticks</Term>. It shows 46 <Term k="tinhieu">signals</Term>, and Python reported no errors. His message says: “It works. Shall we put it on the real account?”</p>
          <div class="board b61-gui"><DoThi n={N0} cao={210} /></div>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'What do you tell him?',
        options: [
          { id: 'duyet', text: 'Go live. The SMA follows the price and the signals come in steadily' },
          { id: 'them', text: 'Run another month of data, and go live if the signals stay steady' },
          { id: 'so', text: 'Compare it with your broker’s chart, and go live if they look alike' },
          { id: 'nho', text: 'First run it on six prices we can add up ourselves' },
        ],
        say: (g) => NOI[g],
      }}
      sim={(p) => <SMA {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]} The book’s formula runs from the current price back to the one N − 1 ticks ago, which makes exactly N prices (<Page n="231–232" />). Your colleague went back N ticks, so he added N + 1 prices and still divided by N. It’s a classic off-by-one error, and Python won’t warn you.</p>
          <p>SMA is a <Term k="quantinh">momentum</Term> algorithm: once the price crosses the average, the move is expected to continue for a while (<Page n="231" />). It trades 1 contract at a time and opens at most 3 positions a day. It buys at the <Term k="tranSan">ceiling price</Term> and sells at the floor price so that its orders fill at once (<Page n="232" />). Positions left at the end of the day are closed with an <Term k="atc">ATC</Term> order (<Page n="233" />).</p>
          <p>The take-profit and stop-loss formulas on <Page n="233" /> only fit a long position. For a short, you flip the signs (see the <a href="#/dinh-chinh">errata</a>).</p>
          <p>The book puts N/A for both profit and <Term k="mdd">maximum drawdown</Term>, and only says that the algorithm works well in a clear <Term k="xuhuong">trend</Term> (<Page n="233" />). Get the code right before you <Term k="kiemthu">backtest</Term> it.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>In your own algorithm, give every function that calculates something at least one test whose answer you worked out by hand. Write that test before you run the function on real data.</p>
          <HienNay k="ma-hop-dong" />
          <HienNay k="loai-lenh-phai-sinh" />
        </>
      }
    />
  );
}
