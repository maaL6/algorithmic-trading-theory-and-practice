import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { GhiBan } from '../../ban/ban.jsx';
import { useWidth } from '../../core/app.jsx';
import { num, pct, signedPct } from '../../core/format.js';
import { useTron } from '../../core/nhip.js';
import { chay, gac, gacTheoLuat, KHONG_SAN, lo3, LUAT, NAC, NAM_THUA, SO_PHIEN, SO_TK, TIN } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b47.css';

const b1 = (x) => num(x, 1), tr = (x) => num(x * 100, 1), p1 = (x) => signedPct(x, 1);
const TEN = { het: 'Accept all', rong: '0.5 to 1.5', hep: '0.8 to 1.2', khong: 'Around 0', tay: 'Custom' };
const MAY = ['price momentum', 'breakout', 'mean reversion', 'SMA'];
const tu = (n) => Array.from({ length: n }, () => true);

function TrucBeta({ beta, vung, cot, nhan }) {
  const [ref, w] = useWidth();
  const truot = useTron(beta, beta, 350); // chấm trượt sang mức mới, còn số thì đổi ngay
  const lo = -1, hi = 5, W = Math.max(w, 260), H = cot ? 200 : 96, m = 12, y0 = H - 34;
  const x = (v) => m + ((v - lo) / (hi - lo)) * (W - 2 * m), rong = x(NAC) - x(0);
  const dem = useMemo(() => { if (!cot) return null; const d = {}; for (const b of cot) d[Math.round(b * 10)] = (d[Math.round(b * 10)] ?? 0) + 1; return Object.entries(d).map(([k, n]) => [k / 10, n]); }, [cot]);
  const cao = dem ? Math.max(...dem.map((d) => d[1])) : 1;
  return (
    <div class="chart" ref={ref}>
      {w > 0 && (
        <svg width={W} height={H} role="img" aria-label={nhan}>
          {vung && <rect class="b47-vung" x={x(Math.max(lo, vung[0]))} y={cot ? 8 : 26} width={Math.max(2, x(Math.min(hi, vung[1])) - x(Math.max(lo, vung[0])))} height={y0 - (cot ? 8 : 26)} />}
          {dem?.filter(([b]) => b >= lo).map(([b, n]) => <rect key={b} class="b47-cot" x={x(b) - rong * 0.42} y={y0 - (n / cao) * (y0 - 14)} width={rong * 0.84} height={(n / cao) * (y0 - 14)} />)}
          <line class="b47-truc" x1={x(lo)} x2={x(hi)} y1={y0} y2={y0} />
          {[-1, 0, 1, 2, 3, 4, 5].map((t) => <g key={t}><line class="b47-truc" x1={x(t)} x2={x(t)} y1={y0} y2={y0 + 5} /><text class="tick" x={x(t)} y={y0 + 20} text-anchor="middle">{num(t)}</text></g>)}
          {beta !== undefined && <g><circle class="dot white" cx={x(truot)} cy={y0} r="8" /><text class="mark-label b47-chu" x={x(truot)} y={y0 - 16} text-anchor="middle">beta {b1(beta)}</text></g>}
        </svg>
      )}
    </div>
  );
}

const Bang = ({ cot, hang }) => (
  <div class="table-scroll"><table class="quote b47-bang">
    <thead><tr>{cot.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
    <tbody>{hang.map((h) => <tr key={h.id} class={h.dau ? 'b47-dau' : ''}><th scope="row">{h.o[0]}</th>{h.o.slice(1).map((o, i) => <td key={i} class={h.tone?.[i] ?? ''}>{o}</td>)}</tr>)}</tbody>
  </table></div>
);

const TAY = {
  het: (b) => (b >= 2.5 ? `You planned to accept everything, and beta climbed to ${b1(b)}.` : `You planned to accept everything, but when you went through the signals yourself you stopped at a beta of ${b1(b)}.`),
  rong: (b) => (b > 1.5 ? `You planned to keep beta at 1.5 or less, but it ended up at ${b1(b)}. Taken one at a time, every signal looks worth accepting.` : `You planned to keep beta at 1.5 or less, and you did. It ended up at ${b1(b)}.`),
  hep: (b) => (b < 0.8 ? `You planned to keep beta at 0.8 or more, but it ended up at ${b1(b)}.` : b > 1.2 ? `You planned to keep beta at 1.2 or less, but it ended up at ${b1(b)}. Taken one at a time, every signal looks worth accepting.` : `You planned to keep beta at 1.2 or less, and you did. It ended up at ${b1(b)}.`),
  khong: (b) => (b > 0.2 ? `You wanted beta around 0, but only two of the 12 signals were short, so you ended up at ${b1(b)}. To get to 0 you would have to sell some of your holdings yourself.` : `You wanted beta around 0, and you got it to ${b1(b)}.`),
};

function GacCong({ guess, chon, keep }) {
  const i = chon.length, g = gac(chon), xong = i === TIN.length, s = TIN[i], bam = (c) => keep({ chon: [...chon, c] });
  const hang = (id, ten, k, dau) => ({ id, dau, o: [ten, String(k.nhan), b1(k.beta), tr(k.truoc), tr(k.sau)] });
  return (
    <>
      {!xong ? <p class="lead-in">Go back three weeks. The account has 100 million VND, beta is only 1 and the market is calm. <b>Each time a signal comes in, do you accept it or reject it?</b> Every signal you accept earns you about 0.2% of your capital, and moves beta up or down by {b1(NAC)}.</p>
        : <p class="lead-in"><b>Then the market fell 5% in session 13, another 5% in session 14, and 5% more in session 15.</b> None of the algorithms saw it coming. Your beta at that point was {b1(g.beta)}.</p>}
      <TrucBeta beta={g.beta} vung={xong ? [0.8, 1.2] : undefined} nhan={`Beta scale from −1 to 5. Beta is now ${b1(g.beta)}.`} />
      {!xong ? (
        <div class="b47-tin">
          <p aria-live="polite"><span>Signal {i + 1} of {TIN.length}</span><b>The {MAY[i % 4]} algorithm wants to go {s > 0 ? 'long' : 'short'}.</b> If you accept, beta {s > 0 ? 'rises' : 'falls'} from {b1(g.beta)} to {b1(g.beta + s * NAC)}.</p>
          <div class="actions"><button type="button" class="btn led solid" onClick={() => bam(true)}>Accept</button><button type="button" class="btn led" onClick={() => bam(false)}>Reject</button></div>
          <p class="hint">You now have {tr(g.truoc)} million VND. So far you have accepted {g.nhan} and rejected {i - g.nhan}.</p>
        </div>
      ) : (
        <>
          <div class="stats b47-ba">
            <Stat label="Before the crash" value={tr(g.truoc)} note="million VND" />
            <Stat label="After the crash" value={tr(g.sau)} note="million VND" />
            <Stat label="Lost in three days" value={g.beta > 0 ? `−${pct(lo3(g.beta), 1)}` : p1(-lo3(g.beta))} tone={g.beta > 0 ? 'down' : ''} note={`beta ${b1(g.beta)}`} />
          </div>
          <Bang cot={['Approach', 'Accepted', 'Beta', 'Before', 'After']} hang={[hang('ban', 'You', g, true), ...['het', 'rong', 'hep'].map((k) => hang(k, k === 'het' ? TEN[k] : `Keep ${TEN[k]}`, gac(k === 'het' ? tu(12) : gacTheoLuat(...LUAT[k]))))]} />
          <div class="verdict">
            <p><b>{TAY[guess](g.beta)}</b> The gray band on the scale is 0.8 to 1.2, the range the book recommends.</p>
            <p>Before the crash, accepting everything is only {num((gac(tu(12)).truoc - gac(gacTheoLuat(...LUAT.hep)).truoc) * 100, 1)} million ahead of keeping beta within 0.8 to 1.2. After the crash, it is more than {num(Math.floor((gac(gacTheoLuat(...LUAT.hep)).sau - gac(tu(12)).sau) * 100))} million behind.</p>
            <p>Of course, this lesson planned the crash in advance. What if it never comes?</p>
            <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ mo: 2 })}>Try it on {num(SO_TK)} accounts</button></div>
          </div>
        </>
      )}
    </>
  );
}

function DatLuat({ guess, thu, dang, san0, tran0, keep, unlock, unlocked, read }) {
  const k0 = dang ?? guess, v0 = k0 === 'tay' ? [san0, tran0] : LUAT[k0];
  const [v, setV] = useState(v0), dau = [Math.max(-1, v[0]), v[1]];
  const k = Object.keys(LUAT).find((x) => LUAT[x][0] === v[0] && LUAT[x][1] === v[1]) ?? 'tay';
  const o = useMemo(() => chay(...v), [v[0], v[1]]);
  const da = thu.includes(guess) ? thu : [guess, ...thu];
  const ghi = (id, w) => { const moi = [...new Set([...da, id])]; keep({ thu: moi, dang: id, ...(id === 'tay' ? { san: w[0], tran: w[1] } : {}) }); if (moi.length >= 2) unlock(); };
  const chon = (id) => { setV(LUAT[id]); ghi(id); };
  const keo = (a, b, thaTay) => { const t = (x) => Math.round(x * 10) / 10, w = [a <= -1 ? KHONG_SAN : t(a), t(b)]; setV(w); if (thaTay) ghi(Object.keys(LUAT).find((x) => LUAT[x][0] === w[0] && LUAT[x][1] === w[1]) ?? 'tay', w); };
  const tuSan = (a) => { const s = Math.min(a, 4.6); return [s, Math.max(v[1], s + 0.4)]; }, tuTran = (b) => { const t = Math.max(b, -0.6); return [Math.min(v[0], t - 0.4), t]; };
  const hang = da.map((id) => { const w = id === 'tay' ? (k === 'tay' ? v : [san0, tran0]) : LUAT[id], q = chay(...w); return { id, dau: id === k, o: [id !== 'tay' ? TEN[id] : w[0] === KHONG_SAN ? `Up to ${b1(w[1])}` : `${b1(w[0])} to ${b1(w[1])}`, pct(q.bo), p1(q.em), p1(q.co), p1(q.te)], tone: ['', q.em < 0 ? 'down' : 'up', q.co < 0 ? 'down' : 'up', q.te < 0 ? 'down' : 'up'] }; });
  return (
    <>
      <p class="lead-in">This time there are {num(SO_TK)} accounts. Each one runs for {SO_PHIEN} sessions with one signal per session, and about six in ten signals are long. Every account runs twice: once with a calm market all the way through, and once with a crash on a day nobody knows in advance. <b>Below is the result of the rule you chose. Now try another one.</b></p>
      <Segments label="Beta limits" value={k} options={Object.keys(LUAT).map((id) => ({ v: id, ten: TEN[id] }))} onChange={chon} />
      <div class="controls b47-hai">
        <Slider label="Lower limit" min={-1} max={5} step={0.1} value={dau[0]} onInput={(a) => keo(...tuSan(a))} onChange={(a) => keo(...tuSan(a), true)} fmt={(x) => (x <= -1 ? 'none' : b1(x))} />
        <Slider label="Upper limit" min={-1} max={5} step={0.1} value={dau[1]} onInput={(b) => keo(...tuTran(b))} onChange={(b) => keo(...tuTran(b), true)} fmt={b1} />
      </div>
      <figure class="solo">
        <figcaption>Beta of the {num(SO_TK)} accounts on the morning of the crash. The taller the bar, the more accounts have that beta. The gray band is the range you allow.</figcaption>
        <TrucBeta cot={o.luc} vung={v} nhan={`Distribution of beta across ${num(SO_TK)} accounts when the crash comes. The median is ${b1(o.beta)}, the lowest ${b1(o.luc[0])}, the highest ${b1(o.luc.at(-1))}.`} />
      </figure>
      <Bang cot={['Beta', 'Rejected', 'Calm', 'Crash', 'Worst']} hang={hang} />
      <p class="hint">“Calm” and “Crash” show the return of the median account. “Worst” is the level that one in 20 accounts falls below when there is a crash.</p>
      {unlocked && <div class="verdict">
        <p><b>With limits on beta you earn a little less when the market is calm, but lose far less in a crash.</b> In a calm market, accepting everything returns {p1(chay(...LUAT.het).em)}, and staying within 0.5 to 1.5 returns {p1(chay(...LUAT.rong).em)}. With a crash, the figures are {p1(chay(...LUAT.het).co)} and {p1(chay(...LUAT.rong).co)}. Of the {num(SO_TK)} accounts that accept everything, {num(chay(...LUAT.het).nua)} lose more than half their capital.</p>
        <p>Weighing both sides, crashes have to be rarer than about one every {NAM_THUA} years before it pays to accept everything. That figure comes from 100,000 accounts, because with only 1,000 it jumps between 4 and 16 years depending on the seed. It also changes if you change the assumptions.</p>
        <p>Keeping beta around 0 gets you through the crash with the least damage. It still makes money here because the simulation gives every signal a little <Term k="alpha">alpha</Term>. If your signals have no alpha, a beta of 0 leaves you with almost nothing to earn.</p>
        <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
      </div>}
    </>
  );
}

function Choi({ guess, play = {}, keep, unlock, unlocked, read }) {
  const mo = play.mo ?? 1, [xem, setXem] = useState(null), o = Math.min(xem ?? mo, mo), dau = useRef(null);
  const ghi = (x) => { keep(x); if (x.mo) { setXem(null); setTimeout(() => { dau.current?.focus({ preventScroll: true }); dau.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }, 0); } };
  return (
    <>
      <section class="board b47-hoi" ref={dau} tabIndex={-1}>
        <div class="board-head"><h3>{o === 1 ? 'You go through each signal yourself' : 'Set limits on beta'}</h3><span>Part {o} of 2</span></div>
        {mo > 1 && <Segments label="Go back to" value={o} options={[{ v: 1, ten: 'By hand' }, { v: 2, ten: 'With limits' }]} onChange={setXem} />}
        {o === 1 ? <GacCong guess={guess} chon={play.chon ?? []} keep={ghi} />
          : <DatLuat guess={guess} thu={play.thu ?? []} dang={play.dang} san0={play.san} tran0={play.tran} keep={ghi} unlock={unlock} unlocked={unlocked} read={read} />}
      </section>
      <p class="fine">{o === 1 ? 'The prices, the signals and the crash are all simulated. Beta stays the same through the three days of the crash.' : 'In this simulation, a calm market rises 0.03% per session on average, with a daily volatility of 1.2%. Each signal you accept earns an extra 0.1% of your capital. The highest possible beta is 5, the maximum the book gives for futures (p.\u00a0176).'}</p>
    </>
  );
}

const MO = {
  het: 'You chose to accept everything. Each signal is good, but together they make one big bet in one direction.',
  rong: 'You chose 0.5 to 1.5, which is what the book calls the acceptable range.',
  hep: 'You chose 0.8 to 1.2, which is the range the book recommends.',
  khong: 'You chose a beta around 0. It suffers least in a crash, but you also give up the market’s gains.',
};
export default function Lesson47() {
  return (
    <LessonShell id={47}
      intro={
        <div class="prose">
          <p>Four algorithms share your account. Its <Term k="beta">beta</Term> is 1.5 right now, which means that when the market goes up 1% the account goes up about 1.5%, and when the market goes down 1% the account drops by about as much.</p>
          <p>The market has been calm for three weeks, and nearly every signal has been long. Now another good-looking long signal comes in. If you accept it, beta goes up to 1.7.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'How do you handle signals from now on?',
        options: [
          { id: 'het', text: 'Accept them all, because good signals should be followed' },
          { id: 'rong', text: 'Reject any signal that pushes beta outside 0.5 to 1.5' },
          { id: 'hep', text: 'Be stricter and keep beta within 0.8 to 1.2' },
          { id: 'khong', text: 'Bring beta down to around 0, so market swings don’t matter' },
        ],
        say: (g) => ({ het: 'accept everything', rong: 'keep beta within 0.5 to 1.5', hep: 'keep beta within 0.8 to 1.2', khong: 'bring beta down to around 0' })[g],
      }}
      sim={(x) => <Choi {...x} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO[g]} When many algorithms run at once, positions can pile up on one side unnoticed, until a <Term k="thiennganden">black swan</Term> shows up (<Page n="176" />).</p>
          <p>The book’s rule is no new longs when beta is above 1.5, and no new shorts when it is below 0.5 (<Page n="178" />). The range to aim for is 0.8 to 1.2. The authors admit these numbers are “not mathematically proven” (<Page n="177" />).</p>
          <p>Why not keep beta at 0? Because the book expects the market to grow about 7% a year in the long run. To go far above 1 you have to borrow on <Term k="marginvay">margin</Term>, and the interest eats into your profit. With a beta of 1, split evenly between stocks and derivatives, 40% of your capital is still free for a <Term k="trunglap">market-neutral</Term> strategy (<Page n="177" />).</p>
          <p>The book says that between 0.8 and 1.2 the system survives any crash “unless all assets become worthless.” In fact, at a beta of 1.2 a market drop of {pct(1 / 1.2, 1)} already wipes you out (see <a href="#/dinh-chinh">errata</a>).</p>
          <p>All of this only helps if your system already generates alpha (<Page n="176" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <GhiBan k="vungBeta" />
          <HienNay k="ky-quy-vn30" />
        </>
      }
    />
  );
}
