import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Term, Page, Stat, TableView } from '../../ui/bits.jsx';
import { Slider } from '../../ui/dieu-khien.jsx';
import { XepThe } from '../../ui/hinh.jsx';
import { useBan } from '../../ban/ban.jsx';
import { GIA_THUYET } from '../../sim/ban.js';
import { money, num, pct, signed, signedPct } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { cat, DAI, DEM, DOI, GHI_SO, GIA, KHAC, LAI, MUC, NAM, NGAN, NHOM, SO_NAM, TEN, THE, tomTat, tuongLai, VET } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b37.css';

const VON = 500e6;
const TIEN = { het: 500e6, nua: 250e6 };
const doan = (a, b) => (a === b ? `year ${a}` : `years ${a}–${b}`);
const kq = (d) => (d ? 'Pass' : 'Fail');

function Dai({ k }) {
  const W = 1000, H = 92;
  const d = useMemo(() => {
    const lg = Array.from(GIA.slice(DEM), Math.log), lo = Math.min(...lg), hi = Math.max(...lg);
    return lg.filter((_, i) => i % 6 === 0).map((v, i) => `${i ? 'L' : 'M'}${((i * 6) / (NAM * 10) * W).toFixed(1)} ${(H - 4 - ((v - lo) / (hi - lo)) * (H - 8)).toFixed(1)}`).join('');
  }, []);
  const cao = 53 / Math.max(...LAI); // the part above zero takes 53% of the frame, the part below 37%
  return (
    <div class="b37-dai">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label="Simulated prices over ten years: rising in years 1, 3, 8 and 10, falling in years 4 and 9, sideways in the rest."><path class="line" d={d} /></svg>
      <div class="b37-cot" role="list" aria-label="The algorithm’s return in each year">
        {DAI.map((x, i) => (
          <div class="b37-nam" role="listitem" key={i} aria-label={`Year ${i + 1}, ${TEN[x]} market: ${signedPct(LAI[i])}`}>
            <span class="b37-que" aria-hidden="true"><i class={LAI[i] >= 0 ? 'up' : 'down'} style={LAI[i] >= 0 ? { bottom: '37%', height: `${LAI[i] * cao}%` } : { top: '63%', height: `${-LAI[i] * cao}%` }} /></span>
            <b class={LAI[i] >= 0 ? 'up' : 'down'}>{signed(LAI[i] * 100)}</b><span>{i + 1}</span><small>{NGAN[x]}</small>
          </div>
        ))}
      </div>
      <i class="b37-vach" style={{ left: `calc(${k * 10}% - 1.5px)` }} aria-hidden="true" />
    </div>
  );
}

const MAU = [['up', 'made money'], ['down', 'lost'], ['b37-ngoai', 'stayed out']];
function Tuong({ ten, y, ds, tien }) {
  const o = ds.slice().sort((a, b) => (b ?? -9) - (a ?? -9)).map((x) => (x === null ? 'b37-ngoai' : x < 0 ? 'down' : 'up'));
  const dem = MAU.map(([m, t]) => [m, t, o.filter((x) => x === m).length]).filter((x) => x[2]);
  return (
    <figure class="wall">
      <figcaption><b>{ten}</b> {y}</figcaption>
      <div class="wall-grid" role="img" aria-label={dem.map(([, t, n]) => `${n} ${n === 1 ? 'year' : 'years'} ${t}`).join(', ')}>{o.map((c, i) => <i key={i} class={i < o.length * tien ? c : 'b37-cho'} />)}</div>
      <ul class="legend">{dem.map(([m, t, n]) => <li key={m}><i class={`sw ${m}`} /><b>{n}</b> {n === 1 ? 'year' : 'years'} {t}</li>)}</ul>
    </figure>
  );
}

function NhinLai({ guess, tt }) {
  const { ngay, giay } = tt;
  if (guess === 'giay') return <p><b>You chose paper trading first.</b> Money only goes in if the first {GHI_SO} sessions of paper trading are profitable. That kept you out of {giay.ngoai} years. You avoided {giay.tranh} losing ones and missed {giay.lo_co_hoi} profitable ones. In {giay.lo} years you still lost.</p>;
  if (guess === 'bo') return <p><b>You dropped the algorithm.</b> You didn’t lose anything, and you also passed up {SO_NAM - ngay.lo} profitable years out of {SO_NAM}. This algorithm makes money when prices move firmly one way, and {GHI_SO} sessions of paper trading are a cheap way to find out whether this is such a year.</p>;
  const v = TIEN[guess];
  return <p><b>You put in {money(v)} right away.</b> {ngay.lo} of the {SO_NAM} years ended in a loss, and one year in ten lost {money(-ngay.xau * v)} or more. {guess === 'nua' ? 'Putting in half halves the money you lose. The number of losing years stays the same.' : 'The good out-of-sample result gave you no warning of that.'}</p>;
}

function Choi({ guess, play, keep, unlock, unlocked, read }) {
  const { thu = [7], mo = false, xep = {}, cham = false, lan = 0 } = play ?? {};
  const [k, setK] = useState(thu[thu.length - 1]);
  const sau = useRef(null), the = useRef(null), tien = useTien(mo, 900);
  const b = cat(k), tl = useMemo(() => (mo ? tuongLai() : null), [mo]);
  const tt = useMemo(() => tl && tomTat(tl), [tl]);
  const truot = thu.some((x) => !cat(x).dat), du = thu.length >= 3 && truot;
  const ghi = (v) => { setK(v); if (!thu.includes(v)) keep({ thu: [...thu, v] }); else if (v !== thu[thu.length - 1]) keep({ thu: [...thu.filter((x) => x !== v), v] }); };
  const toi = (ref) => setTimeout(() => { ref.current?.focus({ preventScroll: true }); ref.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }, 0);
  const dung = Object.fromEntries(THE.map((t) => [t.id, t.nhom]));
  const sai = THE.filter((t) => xep[t.id] !== t.nhom).length;
  // The first check only marks the wrong cards. You see their explanations after sorting them once more.
  const raGiai = cham && (sai === 0 || lan >= 2 || unlocked);
  const loi = cham ? Object.fromEntries(THE.filter((t) => raGiai || xep[t.id] === t.nhom).map((t) => [t.id, t.loi])) : {};
  const chamThe = () => { keep({ cham: true, lan: Math.min(9, lan + 1) }); if (sai === 0 || lan >= 1) unlock(); toi(the); };
  const xepLai = () => { keep({ cham: false, xep: Object.fromEntries(THE.filter((t) => xep[t.id] === t.nhom).map((t) => [t.id, t.nhom])) }); toi(the); };

  return (
    <>
      <div class="lead">
        <h2>Try to make this report fail</h2>
        <p>The algorithm’s rules are fixed, and so are the ten years of prices. All you can move is the line that splits them. The firm calls it a pass if the part to the right of the line returns at least {pct(MUC)} a year. Try at least three splits, and find one that turns “Pass” into “Fail.”</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Ten years of prices, one locked algorithm</h3><span>Simulated prices, returns in % a year after costs</span></div>
        <Dai k={k} />
        <div class="b37-phan" style={{ gridTemplateColumns: `${k}fr ${10 - k}fr` }} aria-hidden="true"><span>{k > 1 ? 'In-sample' : ''}</span><span>{k < 8 ? 'Out-of-sample' : k === 8 ? 'OOS' : ''}</span></div>
        <div class="controls b37-keo"><Slider label="Split the data after year" min={1} max={9} value={k} onInput={setK} onChange={ghi} /></div>
        <div class="stats">
          <Stat label={`In-sample, ${doan(1, k)}`} value={signedPct(b.trong)} tone={b.trong >= 0 ? 'up' : 'down'} note="a year on average" />
          <Stat label={`Out-of-sample, ${doan(k + 1, 10)}`} value={signedPct(b.ngoai)} tone={b.ngoai >= 0 ? 'up' : 'down'} note="a year on average" />
          <Stat label="The report says" value={kq(b.dat)} note={`needs ${pct(MUC)} or more out-of-sample`} />
          <Stat label="You have tried" value={`${thu.length} ${thu.length === 1 ? 'split' : 'splits'}`} note={`${thu.filter((x) => cat(x).dat).length} passed`} />
        </div>
        {!mo && (
          <div class="controls">
            {du ? <button type="button" class="btn led solid" onClick={() => { keep({ thu, mo: true }); toi(sau); }}>Run the algorithm through year 11</button>
              : <p class="hint">{thu.length < 3 ? `Try ${3 - thu.length} more ${thu.length === 2 ? 'split' : 'splits'}.` : 'Every split you tried passes. Move the line by a year and see.'}</p>}
          </div>
        )}
        {mo && (
          <div class="b37-tiep" ref={sau} tabIndex={-1}>
            <h3>What happens in year 11?</h3>
            <p>No way of splitting the past can answer that, so here are {SO_NAM} different versions of year 11. Each one is a single market regime, drawn in the same proportions as the ten years you have seen: 4 parts rising, 2 parts falling, 4 parts sideways.</p>
            <div class="two">
              <Tuong ten="Put the money in on day one." y="Each square is one year." tien={tien} ds={tl.map((d) => d.ngay)} />
              <Tuong ten={`Paper trade for ${GHI_SO} sessions first.`} y="Money goes in only if they made a profit." tien={tien} ds={tl.map((d) => d.sau)} />
            </div>
            <NhinLai guess={guess} tt={tt} />
            <p class="hint">The average return is much the same either way: {signedPct(tt.ngay.tb, 1)} a year if the money goes in at once, {signedPct(tt.giay.tb, 1)} with paper trading first. What paper trading cuts is the number of losing years. It cuts that many here because each regime lasts the whole year. In real life the market can change right after your money goes in.</p>
          </div>
        )}
        <TableView title="See the result of each split" head={['Split after year', 'In-sample', 'Out-of-sample', 'Report']}
          rows={(mo ? VET : [...thu].sort((x, y) => x - y)).map((x) => { const c = cat(x); return [num(x), signedPct(c.trong, 1), signedPct(c.ngoai, 1), kq(c.dat)]; })} />
      </div>
      <p class="fine">These ten years were picked out of 6,000 simulated price histories so that splitting them 7 and 3 looks great, and moving the line by one year turns the pass into a fail. That isn’t rare: in 200 markets nobody picked, {DOI} changed their verdict when the line moved by a year.{mo && ` The ${SO_NAM} versions of year 11 weren’t picked. In ${KHAC.bo} other sets of ${SO_NAM}, putting money in at once lost in ${KHAC.ngay[0]} to ${KHAC.ngay[1]} years, and paper trading first lost in ${KHAC.giay[0]} to ${KHAC.giay[1]}.`}</p>
      {mo && (
        <section class="b37-xep" ref={the} tabIndex={-1}>
          <div class="lead"><h2>Which data can you still test on?</h2><p>Somebody at the firm has called each of these seven “out-of-sample.” Put each one where it really belongs.</p></div>
          <XepThe the={THE} nhom={NHOM} xep={xep} khoa={cham} onXep={(t, n) => keep({ thu, xep: { ...xep, [t]: n } })} dung={cham ? dung : undefined} loi={loi} />
          {!cham && Object.keys(xep).length === THE.length && <div class="actions"><button type="button" class="btn" onClick={chamThe}>{lan ? 'Check the seven cards again' : 'Check the seven cards'}</button></div>}
          {cham && <p class="hint"><b>{THE.length - sai} of {THE.length} cards are right.</b> {!raGiai ? 'The cards with a dashed border are in the wrong group. For each one, ask two questions: have these prices happened yet, and did anyone know them when the rules were written?' : sai ? 'The cards with a dashed border are in the wrong group. The reason is right below each one.' : 'The reason is right below each card.'}</p>}
          {cham && <div class="actions">{raGiai && unlocked && <button type="button" class="btn" onClick={read}>See why</button>}{sai > 0 && <button type="button" class={raGiai ? 'btn quiet' : 'btn'} onClick={xepLai}>Sort {sai} wrong {sai === 1 ? 'card' : 'cards'} again</button>}</div>}
        </section>
      )}
    </>
  );
}

function BanCuaBan() {
  const { desk } = useBan(), g = GIA_THUYET[desk.giaThuyet];
  return g
    ? <p>The algorithm you chose is {g.ten.toLowerCase()}. It suits a {g.hopVoi} market and struggles in a {g.ky} one. Keep that in mind for lesson 38, where it helps you tell an algorithm going through a bad spell from one that is broken.</p>
    : <p>When you choose a hypothesis for your desk in lesson 12, also write down the market regime it handles worst. You will need that in lesson 38.</p>;
}

const CHON = [
  { id: 'het', text: 'All 500 million VND. It made money on three years it had never seen' },
  { id: 'nua', text: '250 million VND first, the rest once it makes money' },
  { id: 'giay', text: 'Nothing yet. Let it paper trade for a few months first' },
  { id: 'bo', text: 'Nothing at all. 5% in-sample is too low, so drop it' },
];
const NOI = { het: 'put in all 500 million VND', nua: 'put in 250 million VND first', giay: 'paper trade for a few months first', bo: 'drop the algorithm' };
const MO_DAU = {
  het: (t) => `You put in all ${money(VON)}. The out-of-sample result looked great, and still ${t.ngay.lo} of the ${SO_NAM} versions of year 11 lost money.`,
  nua: (t) => `You put in half. That halves the money you lose, but ${t.ngay.lo} of the ${SO_NAM} versions of year 11 still lost.`,
  giay: (t) => `You paper traded first. That cut the losing versions of year 11 from ${t.ngay.lo} to ${t.giay.lo} out of ${SO_NAM}.`,
  bo: (t) => `You dropped the algorithm over its low in-sample return. You avoided ${t.ngay.lo} losing years and gave up ${SO_NAM - t.ngay.lo} profitable ones.`,
};

export default function Bai37() {
  return (
    <LessonShell id={37}
      intro={
        <div class="prose">
          <p>You have ten years of prices and a <Term k="quantinh">price momentum</Term> algorithm. You tuned it on the first seven years, where it returned {pct(cat(7).trong)} a year on average. You kept the last three years aside as <Term k="trongmau">out-of-sample</Term> data. Today you open them, and it returned {pct(cat(7).ngoai)} a year.</p>
          <p>The rules are locked. The firm has {money(VON)} ready in the account, and from tomorrow morning you may let the algorithm trade.</p>
        </div>
      }
      slip={{ kieu: 'chon', title: 'How much money goes in tomorrow morning?', options: CHON, say: (g) => NOI[g] }}
      sim={(p) => <Choi {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => {
        const t = tomTat(tuongLai());
        return (
          <>
            <p>{MO_DAU[g](t)}</p>
            <p>The reason is the <Term k="trangthai">market regime</Term>. Some algorithms only make money when the market rises. Others make money in any trending market and lose heavily when there is no clear trend (<Page n="132" />). This one is closer to the second kind. It lost in all four sideways years, and by chance none of the last three was sideways.</p>
            <p>Typically 70% of past data is in-sample and the rest is out-of-sample, with no overlap. You still have to do that. But all of it is the past, so mistakes such as <Term k="quakhop">overfitting</Term> or leaving out <Term k="truotgia">slippage</Term> can slip through (<Page n="133" />).</p>
            <p>Nobody knows tomorrow’s prices, so they make a more objective test. This is <Term k="kiemthutuonglai">forward testing</Term>, and it has two stages: paper trading, then real orders with a small amount of capital. Before real trading you want to see two things: a high profit, and similar results in backtesting and forward testing (<Page n="133–134" />).</p>
          </>
        );
      }}
      questions={ND.cauHoi}
      legacy={<BanCuaBan />}
    />
  );
}
