import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Term, Page, Stat, HienNay, TableView } from '../../ui/bits.jsx';
import { Segments, Slider, Switch } from '../../ui/dieu-khien.jsx';
import { Bars, NhatKy } from '../../ui/hinh.jsx';
import { ChayBuoc } from '../../ban/ban.jsx';
import { money, num, pct, signed } from '../../core/format.js';
import { cham, dat, dotCua, GIA_DINH, GIAY, giayKhop, lauDai, LECH, LON, NGUONG, SO, SO_NAM, tien } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b39.css';

const giay = (x) => `${num(x, 1)} seconds`;
const diem = (x, d = 2) => `${num(x, d)} points`;
const mau = (x) => (x > 0.004 ? 'up' : x < -0.004 ? 'down' : '');
const le1 = (x) => Math.round(x * 10) / 10; // the “Lost” column subtracts the two numbers on screen, so it checks out by hand
const mau1 = (x) => (Math.abs(x) < 0.05 ? '' : mau(x)); // shown to one decimal: 0.0 stays white
const LOAI = { tt: 'market orders', gh: 'limit orders' };
const DAU = dotCua([], 0);
const VI = { sap: 'system down', 'khong-khop': 'not filled' };
const cung = (a, b) => a.tre === b.tre && a.loai === b.loai && a.canh === b.canh;

function BangDo({ d }) {
  const c = cham(d);
  const hang = [
    ['tre', 'Latency', 'from the signal to the fill', giay(d.tre), `under ${num(NGUONG.tre)} seconds`],
    ['hao', 'Fill price', `how much worse than paper, over at least ${NGUONG.so} trades`, d.so ? diem(d.hao) : 'none yet', `at most ${num(NGUONG.hao, 1)}`],
    ['khop', 'Fill rate', `${d.so} trades from ${SO} signals`, pct(d.khop), `${pct(NGUONG.khop)} or more`],
    ['song', 'Uptime', 'share of trading hours the system was running', pct(d.song, 1), `${pct(NGUONG.song)} or more`],
  ];
  return (
    <div class="table-scroll">
      <table class="quote b39-do">
        <caption class="sr">Measurements from run {d.i + 1}</caption>
        <thead><tr><th scope="col">Check</th><th scope="col">Measured</th><th scope="col">Needed</th><th scope="col">Result</th></tr></thead>
        <tbody>{hang.map(([k, ten, y, do_, can]) => <tr key={k}><th scope="row">{ten}<small>{y}</small></th><td>{do_}</td><td class="tc">{can}</td><td class="b39-ket">{c[k] ? '✓ Pass' : k === 'hao' && d.so < NGUONG.so ? `✕ Only ${d.so} trades` : '✕ Fail'}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

const DOI = { khong: 'You guessed that nothing was being lost.', it: 'You guessed about 0.1 to 0.2 points.', nua: 'You guessed about half a point, and that’s right.', mot: 'You guessed more than a point, which is a little too much.' };
const HUONG = {
  tre: 'With this much latency, the price has moved before your order gets there. Try bringing the latency down.',
  hao: 'Your fills are bad because of latency, and because of the spread between the buying and the selling price.',
  song: 'Each time the system crashes, it takes about an hour for someone to notice. It needs to restart by itself.',
};

function TaiKhoanChinh({ d, kho }) {
  const c = cham(d), hong = Object.values(c).filter((x) => !x).length;
  const nho = kho(d.may, 1), lon = kho(d.may, LON);
  return (
    <>
      <h3>Main account: {LON} contracts, {SO_NAM} signals, the setup from run {d.i + 1}</h3>
      <Bars label="Average result after 300 signals" fmt={(v) => money(v)} rows={[
        { id: 'g', ten: 'Paper trading', v: tien(GIAY), tone: 'white' },
        { id: 'n', ten: 'Small account, scaled up', v: tien(nho.moiTin), tone: mau(nho.moiTin) || 'tc' },
        { id: 'l', ten: 'Main account', v: tien(lon.moiTin), tone: mau(lon.moiTin) || 'tc' },
      ]} />
      {hong > 0
        ? <p><b>You scaled up with {hong} {hong === 1 ? 'check' : 'checks'} still failing.</b> {lon.moiTin < 0 ? `On average the main account loses ${money(-tien(lon.moiTin))}, when paper trading promised a profit of ${money(tien(GIAY))}.` : `On average the main account makes only ${pct(lon.moiTin / GIAY)} of what paper trading promised.`} Go back up, change the setup and do another run.</p>
        : <p><b>All four checks pass.</b> {d.may.loai === 'gh' ? '' : <>Even so, an order for {LON} contracts eats deep into the <Term k="solenh">order book</Term> and costs another {diem(nho.moiTin - lon.moiTin, 1)} per trade. </>}A one-contract account can’t warn you about that, so add capital in steps and measure again at each one.</p>}
    </>
  );
}

// Everyone sees what limit orders cost, including people who got the setup right without trying them.
function SoLenhGioiHan({ d, kho }) {
  const g = kho({ ...d.may, loai: 'gh' }, 1), t = kho({ ...d.may, loai: 'tt' }, 1);
  return <p><b>So what about switching to limit orders?</b> With this same setup and one contract, they have no slippage, but only {pct(g.khop)} of the signals get filled. On paper, the trades that fill make {num(g.giayKhop, 1)} points on average, and the ones that get away would have made {num(g.giayLo, 1)}. Count the misses too, and limit orders make {num(g.moiTin, 1)} points per signal, against {num(t.moiTin, 1)} for market orders.</p>;
}

function Choi({ guess, play, keep, unlock, unlocked, read }) {
  const { ghep = false, dot = [], nop = null } = play ?? {};
  const cuoiMay = dot.length ? dot[dot.length - 1] : DAU.may;
  const [may, setMay] = useState(cuoiMay);
  const ds = useMemo(() => [DAU, ...dot.map((_, i) => dotCua(dot, i + 1))], [dot]);
  const d = ds[ds.length - 1], c = cham(d), daSua = !cung(may, cuoiMay), doi = (p) => setMay((m) => ({ ...m, ...p }));
  const nho = useRef(new Map());
  const kho = (m, q) => { const k = `${JSON.stringify(m)}/${q}`; if (!nho.current.has(k)) nho.current.set(k, lauDai(m, q)); return nho.current.get(k); };
  const rGhep = useRef(null), rDo = useRef(null), rNop = useRef(null);
  const toi = (ref) => setTimeout(() => { ref.current?.focus({ preventScroll: true }); ref.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' }); }, 0);
  const chay = () => { keep({ dot: [...dot, may] }); toi(rDo); };
  const len = () => { keep({ nop: ds.length - 1 }); if (dat(d)) unlock(); toi(rNop); };
  const truot = ['tre', 'song', 'hao'].find((k) => !c[k]);
  const gh = d.may.loai === 'gh' && kho({ ...d.may }, 1);

  return (
    <>
      <div class="lead">
        <h2>Go through it trade by trade</h2>
        <p>While you were sending real orders, paper trading kept running alongside, on exactly the same <Term k="tinhieu">signals</Term> as the real account. Both close their positions at the same price at the end of the day, so any difference comes from the entry.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Run 1: {SO} signals, {DAU.so} real trades</h3><span>Simulated, in points per contract</span></div>
        <div class="stats">
          <Stat label="Paper trading, first two months" value={signed(GIAY, 1)} tone="up" note="points per trade" />
          <Stat label="Small account" value={signed(DAU.that, 1)} tone="up" note={`${DAU.so} filled trades`} />
          <Stat label={`Paper trading, the same ${DAU.so} trades`} value={ghep ? signed(giayKhop(DAU), 1) : 'not compared'} tone={ghep ? 'up' : undefined} note="same days, same signals" />
          <Stat label="Lost on each real trade" value={ghep ? diem(DAU.hao) : 'not compared'} tone={ghep ? 'down' : undefined} note={`on top of the ${num(GIA_DINH, 2)} already deducted`} />
        </div>
        {!ghep && <div class="controls"><button type="button" class="btn led solid" onClick={() => { keep({ ghep: true }); toi(rGhep); }}>Compare every trade with paper trading that day</button></div>}
        {ghep && (
          <div class="b39-khuc" ref={rGhep} tabIndex={-1}>
            <NhatKy label="Every trade in run 1" cao={296} cot={['Day', 'Paper', 'Real', 'Lost', 'Delay']}
              dong={DAU.lenh.map((x, i) => ({ id: i, tone: x.that === null ? 'mo' : undefined, o: [num(i + 1), signed(x.giay, 1), x.that === null ? VI[x.vi] : <span class={mau1(x.that)}>{signed(x.that, 1)}</span>, x.that === null ? '' : num(le1(x.giay) - le1(x.that), 1), x.that === null ? '' : giay(x.tre)] }))} />
            <p><b>{DOI[guess]}</b> Next to 0.8, a profit of 0.9 makes the real account look better than paper. But that 0.8 comes from the first two months. The next two were kinder to the strategy, and paper trading made {num(giayKhop(DAU), 1)} points a trade. Day for day, each real trade is losing {diem(DAU.hao)}.</p>
          </div>
        )}
        {ghep && (
          <div class="b39-khuc" ref={rDo} tabIndex={-1}>
            <h3>Run {d.i + 1} results: {giay(d.may.tre)} of latency, {LOAI[d.may.loai]}, {d.may.canh ? 'automatic restart' : 'no automatic restart'}</h3>
            <BangDo d={d} />
            {ds.length === 1 ? <p>Your partner writes: “That’s just slippage. Switch to limit orders and it’s gone, no need to touch the system.” Choose the setup you want, then do another run.</p>
              : gh ? <p class="hint">Limit orders have no slippage, so “Lost” reads −{num(GIA_DINH, 2)}: paper trading deducted that much and you never paid it. But when the price moves your way, a limit order gets left behind. Over the long run, the trades that fill make only {num(gh.giayKhop, 1)} points on paper, and the ones you miss would have made {num(gh.giayLo, 1)}.</p>
              : truot ? <p class="hint">{HUONG[truot]}</p> : <p class="hint">All four checks pass. You can scale up now.</p>}
            <div class="b39-may">
              <Slider label="Latency" min={0.2} max={5} step={0.2} value={may.tre} fmt={giay} onInput={(x) => doi({ tre: Math.round(x * 10) / 10 })} />
              <Segments label="Order type" value={may.loai} options={[{ v: 'tt', ten: 'Market orders' }, { v: 'gh', ten: 'Limit orders' }]} onChange={(x) => doi({ loai: x })} />
              <Switch label="Automatic restart" note="Back up 2 minutes after a crash" checked={may.canh} onChange={(x) => doi({ canh: x })} />
            </div>
            <div class="controls">
              <div class="btn-row">
                <button type="button" class={`btn led ${daSua || !dat(d) ? 'solid' : ''}`} disabled={dot.length >= 60} onClick={chay}>Run {SO} signals with this setup</button>
                <button type="button" class={`btn led ${!daSua && dat(d) ? 'solid' : ''}`} disabled={daSua} onClick={len}>Scale up to {LON} contracts</button>
              </div>
              <p class="hint">{daSua ? 'You just changed the setup. Do another run to get measurements for it.' : 'Every run takes two months with one contract.'}</p>
            </div>
            {ds.length > 1 && <>
              <NhatKy label="Your runs so far" cot={['Run', 'Setup', 'Real', 'Lost', 'Checks']} dong={ds.map((x) => ({ id: x.i, o: [num(x.i + 1), `${giay(x.may.tre)}, ${LOAI[x.may.loai]}`, <span class={mau1(x.that)}>{signed(x.that, 1)}</span>, num(x.hao, 2), dat(x) ? '✓ Pass' : '✕ Fail'] }))} />
              <p class="hint">“Real” goes up and down with luck: single trades swing by about {num(LECH, 1)} points, so even the average of {SO} trades can be a few tenths off. “Lost” follows your setup closely, because the paper trade and the real one ride the same price move and the luck cancels out.</p>
            </>}
          </div>
        )}
        {nop !== null && ds[nop] && (
          <div class="b39-khuc" ref={rNop} tabIndex={-1}>
            <TaiKhoanChinh d={ds[nop]} kho={kho} />
            {unlocked && <>
              <SoLenhGioiHan d={ds[nop]} kho={kho} />
              <TableView title="See the results for each setup" head={['Setup, with automatic restart', 'Fill rate', 'Points per signal', `At ${LON} contracts`, `Losing runs of ${SO} signals`]}
                rows={[[0.2, 'tt'], [1, 'tt'], [2, 'tt'], [5, 'tt'], [1, 'gh']].map(([tre, loai]) => { const m = { tre, loai, canh: true }, a = kho(m, 1), b = kho(m, LON); return [loai === 'tt' ? `${giay(tre)}, market orders` : 'Limit orders', pct(a.khop), signed(a.moiTin, 2), signed(b.moiTin, 2), pct(a.lo)]; })} />
              <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
            </>}
          </div>
        )}
      </div>
      <p class="fine">We picked run 1 because it falls in a good stretch, but not the runs after it. The slippage at each latency, the fill rates and the extra cost of {LON} contracts are assumptions for this lesson, not market data. So is the {pct(NGUONG.khop)} bar for the fill rate, since the book gives no number. The price check is simplified too: the book looks at how many trades miss by more than 0.3 points, and here we use the average.</p>
    </>
  );
}

const CHON = [
  { id: 'khong', text: 'Nothing. It is doing better than on paper' },
  { id: 'it', text: 'About 0.1 to 0.2 points, nothing unusual' },
  { id: 'nua', text: 'About half a point' },
  { id: 'mot', text: 'More than a point' },
];
const NOI = { khong: 'nothing', it: 'about 0.1 to 0.2 points', nua: 'about half a point', mot: 'more than a point' };
const MO_DAU = {
  khong: 'You guessed that nothing was being lost. Trade by trade, the real account is half a point behind paper trading.',
  it: 'You guessed a small loss. Trade by trade, the real account is half a point behind paper trading, more than three times the slippage already deducted.',
  nua: 'You guessed right: trade by trade, the real account is half a point behind paper trading, however good the profit looks.',
  mot: 'You were right to be suspicious, but the gap is smaller: trade by trade, the real account is half a point behind paper trading.',
};

export default function Lesson39() {
  return (
    <LessonShell id={39}
      intro={
        <div class="prose">
          <p>In two months of <Term k="trengiay">paper trading</Term>, the algorithm in this lesson made {num(GIAY, 1)} <Term k="diem">points</Term> per trade on average. That is after deducting {num(GIA_DINH, 2)} points for <Term k="truotgia">slippage</Term>.</p>
          <p>For the next two months you send real orders, one contract at a time. In all, {DAU.so} trades fill, making {num(DAU.that, 1)} points on average. Your partner is thrilled: “It does even better with real money than on paper. Let’s go to {LON} contracts.”</p>
        </div>
      }
      slip={{ title: 'How much is each real trade losing, compared with paper trading?', options: CHON, say: (g) => NOI[g] }}
      sim={(p) => <Choi {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]} The two should match (<Page n="139" />), and you can only check that over the same days.</p>
          <p>A small account tests your assumptions, and the book has you measure four of them (<Page n="140" />): <Term k="dotre">latency</Term>, under 2 seconds; fill prices, with a second look if more than 20% of trades miss by over 0.3 points; the <Term k="tylekhop">fill rate</Term>, above all with <Term k="lenhlo">limit orders</Term>; and uptime, at least 99%.</p>
          <p>Thirty trades are enough to measure those, but they don’t prove a profit. The book says 30 will do for a momentum strategy (<Page n="140" />), yet it asks for at least 300 on <Page n="17" /> (see the <a href="#/dinh-chinh">errata</a>). The authors’ main point is that an <Term k="quakhop">overfitted</Term> algorithm will probably fail here (<Page n="140" />).</p>
          <p>If the results are poor, was it bad luck or a wrong assumption? The authors say it’s the assumption more than 95% of the time (<Page n="141" />). Some assumptions can only be tested with a lot of capital, so passing here doesn’t settle everything (<Page n="139" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Now the algorithm on your own desk goes on a small account. Its real costs depend on the order placement and data latency you chose earlier, and they are compared with what you deducted in the backtest.</p>
          <ChayBuoc n={8} />
          <p>The book lets you move on when the small account meets either of two criteria: what you expect from this particular algorithm, or a general level you ask of any algorithm (<Page n="141" />). Write both down before you start.</p>
          <p>When you code the fill price, add slippage to a buy and subtract it from a sell. The book subtracts it every time (<Page n="140" />), see the <a href="#/dinh-chinh">errata</a>.</p>
          <HienNay k="buoc-gia-phai-sinh" />
          <HienNay k="gio-giao-dich-phai-sinh" />
          <p>With 240 minutes of continuous trading, 99% uptime means the system can be down for only 2.4 minutes a day.</p>
        </>
      }
    />
  );
}
