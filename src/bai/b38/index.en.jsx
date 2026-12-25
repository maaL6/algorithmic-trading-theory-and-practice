import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Term, Page, Stat, Choices, HienNay } from '../../ui/bits.jsx';
import { Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { Bars, NhatKy } from '../../ui/hinh.jsx';
import { ChayBuoc, GhiBan } from '../../ban/ban.jsx';
import { num, pct, signed } from '../../core/format.js';
import { giua, useTien, useTron } from '../../core/nhip.js';
import { ap, chamBan, CHUOI, chuoiDai, duong, GIAY, henCua, HONG, ketQua, locCua, NGOAI_MAU, SO_LOC, SO_PHIEN, sut, SUT_CU, SUT_GIUA, thuaLien, tong, TOT, tyLeTat } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b38.css';

const trieu = (x) => `${num(x, Number.isInteger(x) ? 0 : 1)} million VND`;
const dau = (x) => `${signed(x, 1)} million`;
const CHUOI_CU = chuoiDai(NGOAI_MAU);
const mau = (x) => (x > 0 ? 'up' : x < 0 ? 'down' : undefined);
const boi = (n) => num(n / SUT_CU, n % SUT_CU ? 1 : 0);
const dieuKienDat = (lai) => (lai ? `pass with a profit of ${trieu(lai)} or more` : 'pass if it at least breaks even');
const nhieu = (n, x) => `${num(n)} ${n === 1 ? x : `${x}s`}`;
const HUA = [
  { id: 'loc', text: 'Find a filter that skips losers like those, then carry on' },
  { id: 'giu', text: 'Keep the rules as they are and finish all 40 sessions' },
  { id: 'tat', text: 'Stop the algorithm. Five losses in a row is more than enough' },
];
const NOI_HUA = { loc: 'add a filter', giu: 'keep the rules as they are', tat: 'stop the algorithm' };

function ToGiay({ value, onChange, disabled }) {
  const [o, setO] = useState(value ?? { nguong: 5, lai: 3, hua: null });
  const v = value ?? o;
  const doi = (p) => { const n = { ...v, ...p }; setO(n); if (n.hua) onChange(n); };
  return (
    <div class="b38-o">
      <Slider label="Stop at a drawdown of" min={3} max={12} step={0.5} value={v.nguong} fmt={trieu} disabled={disabled} onInput={(x) => doi({ nguong: x })} />
      <p>That is {v.nguong === SUT_CU ? 'exactly' : `${boi(v.nguong)} times`} the maximum drawdown you saw out-of-sample.</p>
      <Slider label="Pass at a profit of" min={0} max={8} step={0.5} value={v.lai} fmt={trieu} disabled={disabled} onInput={(x) => doi({ lai: x })} />
      <Choices name="b38-hua" legend="If I hit five losing trades in a row, I will" options={HUA} value={v.hua} onChange={(x) => doi({ hua: x })} disabled={disabled} />
    </div>
  );
}

const NUT = {
  loc: (c, T) => ['Add the filter and carry on', c ? 'Treat the threshold as never reached, because with the filter it wouldn’t have been.' : `It’s only a small adjustment, and there are ${SO_PHIEN - T} sessions left to test it on.`],
  giu: (c, T) => ['Keep the rules as they are', `Run the last ${SO_PHIEN - T} sessions on the rules you locked.`],
  lai: () => ['Add the filter and start again from session 1', 'Throw away the sessions so far and wait another two months.'],
  dung: (c, T, hua) => ['Stop the algorithm', c ? 'It reached the threshold, so it stops, just as you decided.' : hua === 'tat' ? 'Five losses in a row means stop, just as you decided.' : 'It hasn’t reached the threshold, but five losses in a row is enough.'],
};

function BieuDo({ chinh, mo, net, nguong, ten, den }) {
  const d = duong(chinh), all = [...d, ...(mo ? duong(mo) : []), ...(net ? duong(net) : [])];
  let dinh = 0;
  const san = d.map((v, i) => { dinh = Math.max(dinh, v); return [i, dinh - nguong]; });
  const lo = Math.floor(Math.min(...all, -nguong) / 2) * 2, hi = Math.max(6, Math.ceil((Math.max(...all) + 0.5) / 2) * 2);
  const ticks = []; for (let t = lo; t <= hi; t += hi - lo > 12 ? 4 : 2) ticks.push(t);
  const diem = (a) => a.map((v, i) => [i, v]);
  const cuoi = d[d.length - 1];
  return (
    <figure class="solo">
      <figcaption>Cumulative profit and loss, in million VND. The yellow staircase is the stop threshold, always {trieu(nguong)} below the peak. The dashed line is zero.{ten && ` ${ten}`}</figcaption>
      <LineChart height={260} den={den} label={`After ${nhieu(d.length - 1, 'session')}, cumulative profit and loss is ${dau(cuoi)}`}
        series={[...(mo ? [{ id: 'm', name: '', ghost: true, points: diem(duong(mo)) }] : []), { id: 'c', name: 'paper trading', tone: mau(cuoi) ?? 'white', points: diem(d) }, { id: 's', name: 'stop threshold', tone: 'tc', points: san, end: false },
          ...(net ? [{ id: 'n', name: 'with the filter', tone: 'dash', points: diem(duong(net)) }] : [])]}
        tipX={(v) => <em>Session {num(v)}</em>}
        x={{ min: 0, max: SO_PHIEN, ticks: [0, 10, 20, 30, 40], fmt: (v) => num(v), label: 'Session' }}
        y={{ min: lo, max: hi, ticks, fmt: (v) => signed(v), tip: (v) => dau(v) }} refs={[0]} />
    </figure>
  );
}

function SoSanhHua({ hua, quyet, cham }) {
  if (cham && quyet === 'lai') return <p><b>The first run still goes down as a fail,</b> because it reached the stop threshold. The version with the filter is a new attempt, held to the same criteria.</p>;
  if (cham) return <p>{quyet === 'dung' ? <><b>You did what you said you would.</b> The drawdown reached the threshold, so the algorithm stopped.</> : <><b>You had decided to stop at the threshold.</b> You carried on anyway, after seeing the loss.</>}</p>;
  const lam = { giu: 'giu', loc: 'loc', lai: 'loc', dung: 'tat' }[quyet];
  if (lam === hua) return <p><b>You did what you promised before session 1:</b> {NOI_HUA[hua]}{quyet === 'lai' ? ', and you even started the count again' : ''}.</p>;
  return <p><b>Before session 1 you promised to {NOI_HUA[hua]}.</b> After five losing trades you chose to {quyet === 'lai' ? 'add the filter and start again' : NOI_HUA[lam]}. The algorithm is the same one. What changed is that you were losing.{hua === 'tat' && quyet === 'giu' && ' Carrying on did no harm this time, but next time write down what you will really do.'}</p>;
}

function KetLuan({ guess, quyet, kq, T, cham }) {
  const t = tong(kq.x), dau20 = tong(kq.x.slice(0, T)), sau20 = tong(kq.x.slice(T)), goc = tong(GIAY.slice(0, T));
  const muc = guess.lai ? `the ${trieu(guess.lai)} you asked for` : 'break-even', so = guess.lai ? (kq.dat ? 'meets' : 'falls short of') : kq.dat ? 'is above' : 'is below';
  if (quyet === 'giu') return <p><b>The report says {dau(t)}, which {so} {muc}.</b> You can rely on this number, because all 40 sessions ran on one set of rules locked in advance.{kq.dat ? '' : ' When a run falls short, paper trade for longer or go back to step 1. Don’t lower the bar.'}</p>;
  if (quyet === 'loc') return <p><b>The report says {dau(t)}, which {so} {muc}, but you can’t rely on it.</b> The first {num(T)} sessions went from {dau(goc)} to {dau(dau20)} because the filter was chosen after you had seen them. Only the {num(kq.x.length - T)} sessions after that are a real test: {dau(sau20)} with the filter, against {dau(tong(GIAY.slice(T)))} without it.</p>;
  if (quyet === 'lai') return <p><b>The new report says {dau(t)}{!kq.dat && kq.dung ? `. The algorithm stopped at session ${kq.dung}, short of` : `, which ${so}`} {muc}.</b> You had to wait all over again, and in return you got {num(kq.x.length)} sessions the filter had never seen. You can rely on this number.</p>;
  const nua = ' The faint line shows where it would have gone if you had let it run.';
  return cham
    ? <p><b>The report says “failed, stopped at session {T}.”</b>{nua} This algorithm was in fact still good, so it was a false alarm. A tight threshold comes with false alarms. If you want a different one, change it before the next run starts.</p>
    : <p><b>{guess.hua === 'tat' ? 'The algorithm stopped after five losses in a row, just as you decided.' : 'You stopped the algorithm before it met any condition you had set.'}</b>{nua} This algorithm was in fact still good, and it had lost {CHUOI_CU} trades in a row before, during its {NGOAI_MAU.length} out-of-sample sessions. Even with a 55% win rate, the chance of five losses in a row somewhere in 40 trades is {pct(CHUOI)}.</p>;
}

function NghinBan({ guess }) {
  const { b0, rows } = useMemo(() => {
    const ds = [...new Set([5, 7.5, 10, guess.nguong])].sort((a, b) => a - b);
    return { b0: chamBan(0, guess), rows: ds.map((g) => ({ id: g, tone: g === guess.nguong ? 'tc' : undefined, o: [`${num(g, g % 1 ? 1 : 0)} million${g === guess.nguong ? ', yours' : ''}`, `${boi(g)}x`, num(tyLeTat(TOT, g) * 1000), num(tyLeTat(HONG, g) * 1000)] })) };
  }, [guess]);
  const n = (x) => Math.round(x * 1000);
  return (
    <>
      <h4>One run can be luck, so here are 1,000 algorithms with no edge at all</h4>
      <p class="hint">They are judged by the criteria you set. Any algorithm that passes here passes by mistake.</p>
      <Bars label="Algorithms that pass by mistake, out of 1,000" max={1000} fmt={(v) => num(v)} rows={[
        { id: 'giu', ten: 'Keep the rules', v: n(b0.giu) },
        { id: 'loc', ten: 'Add a filter midway', v: n(b0.loc) },
        { id: 'lai', ten: 'Add a filter, start again', v: n(b0.moi) },
      ]} />
      <p class="hint">The filter improves the very sessions it was chosen on, so {num(n(b0.loc) - n(b0.giu))} more algorithms pass by mistake. Start the count again and only {num(n(b0.moi))} pass{b0.moi > b0.giu * 1.08 ? '. That is still more than with unchanged rules, because the filter skips some trades and the threshold is reached less often' : b0.moi < b0.giu * 0.92 ? '. That is even fewer than with unchanged rules, because with fewer trades it takes more luck to reach the profit you asked for' : ', about the same as with unchanged rules'}.</p>
      <h4>A tight threshold gives false alarms, and a loose one finds trouble late</h4>
      <NhatKy label="Stop thresholds and how many algorithms they stop" cot={['Threshold', 'Vs. old drawdown', 'Good, but stopped', 'Broken and stopped']} dong={rows} />
      <p class="hint">Each column counts out of 1,000 algorithms running for 40 sessions. The good ones make 0.13 million VND per trade on average, and the broken ones lose that much.</p>
    </>
  );
}

function Choi({ guess, play, keep, unlock, unlocked, read }) {
  const { T, cham } = henCua(guess.nguong);
  const { quyet = null, xong = false } = play ?? {}, n = quyet ? T : Math.min(play?.n ?? 0, T);
  const tin = useRef(null), ket = useRef(null), [lan, setLan] = useState(0);
  const ve = useTron(n, lan, 900), not = useTien(xong, 900); // chạy nhiều phiên một lúc thì đường vẽ dần, còn số đổi ngay
  const toi = (ref) => setTimeout(() => { ref.current?.focus({ preventScroll: true }); ref.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' }); }, 0);
  const daChay = GIAY.slice(0, n), den = n === T;
  const loc = useMemo(() => ap(GIAY, locCua(T)), [T]);
  const boThua = loc.slice(T - thuaLien(GIAY.slice(0, T)), T).filter((x) => x === 0).length;
  const kq = quyet && ketQua(guess, quyet);
  const chayThem = (k) => { const m = Math.min(T, n + k); if (k > 1) setLan(lan + 1); keep({ n: m }); if (m === T) toi(tin); };
  const chon = (q) => { if (quyet) return; keep({ n: T, quyet: q, xong: q === 'dung' }); if (q === 'dung') { unlock(); toi(ket); } };
  const chayNot = () => { keep({ xong: true }); unlock(); toi(ket); };
  const buocLe = n >= 15 || n >= T - 1;
  const d = duong(daChay), dinh = Math.max(...d), hien = xong ? kq.x : daChay;
  const cuoi = tong(hien), sutNay = dinh - d[d.length - 1];
  const thuTu = cham ? ['loc', 'dung', 'lai'] : ['loc', 'giu', 'lai', 'dung'];

  return (
    <>
      <div class="lead">
        <h2>Forty sessions of paper trading</h2>
        <p>The algorithm makes one trade per session. The system records it at the live price and sends nothing to the broker. Run a few sessions at a time and keep an eye on the yellow staircase.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Paper account, 100 million VND</h3><span>Simulated trades, after taxes and fees</span></div>
        <div class="b38-ky">
          <p>What you decided before session 1: stop when drawdown reaches <b>{trieu(guess.nguong)}</b>, <b>{dieuKienDat(guess.lai)}</b>, and after five losses in a row, <b>{NOI_HUA[guess.hua]}</b>.</p>
          <p class="hint">These criteria are locked until all 40 sessions are done. Reloading the page won’t unlock them.</p>
        </div>
        <div class="stats">
          <Stat label="Sessions run" value={xong && quyet === 'lai' ? `${T} + ${hien.length}` : `${hien.length}`} note={xong && quyet === 'lai' ? 'started again from session 1' : `out of ${SO_PHIEN}`} />
          <Stat label="Profit and loss" value={dau(cuoi)} tone={mau(cuoi)} note={guess.lai ? `needs ${trieu(guess.lai)}` : 'needs to break even'} />
          <Stat label={xong ? 'Max drawdown' : 'Drawdown now'} value={`${num(xong ? sut(kq.x).lon : sutNay, 1)} million`} tone={(xong ? sut(kq.x).lon : sutNay) > 0 ? 'down' : undefined} note={`stops at ${trieu(guess.nguong)}`} />
          {xong ? <Stat label="The report says" value={kq.dat ? 'Pass' : 'Fail'} note={quyet === 'loc' ? 'but the rules changed midway' : quyet !== 'dung' ? 'the rules never changed midway' : cham || guess.hua === 'tat' ? 'stopped as you had decided' : 'you stopped it early'} />
            : <Stat label="Losing streak" value={nhieu(thuaLien(hien), 'trade')} note={`longest out-of-sample: ${CHUOI_CU}`} />}
        </div>
        {xong
          ? <BieuDo den={not < 1 ? giua(quyet === 'lai' ? 0 : T, kq.x.length, not) : undefined} chinh={kq.x} mo={quyet === 'giu' ? null : GIAY} nguong={guess.nguong} ten={quyet === 'giu' ? '' : quyet === 'lai' ? 'The faint line is the run you threw away, and where it would have gone.' : quyet === 'loc' ? 'The faint line is the result without changing the rules.' : 'The faint line is what came after you stopped.'} />
          : <BieuDo den={ve < n ? ve : undefined} chinh={daChay} net={den ? loc.slice(0, T) : null} nguong={guess.nguong} ten={den ? 'The dotted white line is the result recalculated with the filter.' : ''} />}
        {!den && (
          <div class="controls">
            <div class="btn-row">
              <button type="button" class="btn led solid" onClick={() => chayThem(1)}>Run 1 session</button>
              <button type="button" class="btn led" disabled={buocLe} onClick={() => chayThem(5)}>Run 5 sessions</button>
            </div>
            <p class="hint">{n >= 15 ? `The last trade made ${dau(GIAY[n - 1])}. From here, go one session at a time.` : n ? `The last trade made ${dau(GIAY[n - 1])}.` : 'No trades yet.'}</p>
          </div>
        )}
        {den && !quyet && (
          <div class="b38-tin" ref={tin} tabIndex={-1}>
            <h3>{cham ? `Session ${T}: drawdown is ${num(sutNay, 1)} million, past the threshold you set` : `Session ${T}: ${thuaLien(daChay)} losses in a row, now at ${dau(tong(daChay))}`}</h3>
            <p>A colleague messages you: “I tried {SO_LOC} filters on the last {T} sessions. This one is the best. It skips {boThua === thuaLien(daChay) ? 'all' : `${boThua} of the`} {thuaLien(daChay)} losing trades at the end, and with it we’d be at {dau(tong(loc.slice(0, T)))} instead of {dau(tong(daChay))}. Shall we add it?”</p>
            <div class="b38-nut">{thuTu.map((q) => { const [ten, y] = NUT[q](cham, T, guess.hua); return <button key={q} type="button" class="btn led" onClick={() => chon(q)}><span>{ten}</span><small>{y}</small></button>; })}</div>
            <p class="hint">Once you choose, you can’t change it.</p>
          </div>
        )}
        {quyet && !xong && (
          <div class="controls"><button type="button" class="btn led solid" onClick={chayNot}>{quyet === 'lai' ? 'Run 40 new sessions' : `Run the last ${SO_PHIEN - T} sessions`}</button>
            <p class="hint">You chose to {NUT[quyet](cham, T)[0].toLowerCase()}.</p></div>
        )}
        {xong && (
          <div class="verdict b38-ket" ref={ket} tabIndex={-1}>
            <KetLuan guess={guess} quyet={quyet} kq={kq} T={T} cham={cham} />
            <SoSanhHua hua={guess.hua} quyet={quyet} cham={cham} />
            <NghinBan guess={guess} />
            {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>}
          </div>
        )}
      </div>
      {xong && <p class="fine">These 40 sessions were picked so that five losses in a row fall on sessions 16 to 20. The filter wasn’t picked to look bad: it does about as well as the average of 1,000 searches like this one.{quyet === 'lai' && ' The 40 new sessions were also picked close to the average.'} The out-of-sample period was picked too, and it is a smooth one. Run this same algorithm 1,000 times and in half of the runs the maximum drawdown is more than {num(SUT_GIUA, 1)} million VND, so don’t take {num(SUT_CU)} million as the worst that can happen.</p>}
    </>
  );
}

const MO_DAU = {
  giu: 'You decided to keep the rules as they are during a losing streak. That is the first point on the book’s list, too.',
  loc: 'You decided to add a filter during a losing streak. That is exactly what the book warns against.',
  tat: `You decided to stop after five losses in a row. Even a good algorithm has a ${pct(CHUOI)} chance of that in 40 trades.`,
};

export default function Bai38() {
  const nm = sut(NGOAI_MAU).lon;
  return (
    <LessonShell id={38}
      intro={
        <div class="prose">
          <p>The algorithm in this lesson has passed the <Term k="trongmau">out-of-sample</Term> test: over {NGOAI_MAU.length} sessions it made {num(tong(NGOAI_MAU), 1)} million VND on 100 million of capital, with a <Term k="mdd">maximum drawdown</Term> of {num(nm, 0)} million.</p>
          <p>Tomorrow morning it starts 40 sessions of <Term k="trengiay">paper trading</Term>, about two months. No trades have happened yet and you are calm, so write down your criteria now. It is much harder to decide well while you are losing.</p>
        </div>
      }
      slip={{
        title: 'Set your criteria before session 1',
        kieu: 'cam',
        render: (p) => <ToGiay {...p} />,
        say: (g) => `stop at a drawdown of ${trieu(g.nguong)}, ${dieuKienDat(g.lai)}, and after five losses in a row, ${NOI_HUA[g.hua]}`,
      }}
      sim={(p) => <Choi {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g.hua]} Even a small change to the rules partway through turns paper trading into <Term k="toiuu">optimization</Term>. If you really have to change something, consider starting the whole test again (<Page n="135" />).</p>
          <p>The reason is that the sessions you have seen are no longer future data. Any filter you choose afterwards makes them look better, even if the algorithm is worthless.</p>
          <p>So define your criteria before you start, as numbers you can check. In the book’s example, the maximum drawdown out-of-sample was 6.98% (<Page n="136" />). For real trading at 3.5 times <Term k="donbay">leverage</Term>, they expect a drawdown of 36.65% and stop when it reaches 50% or the annual return falls under 7% (<Page n="137" />). Our guess is that 36.65 = 6.98 × 1.5 × 3.5, using the 150% mark on p. 163.</p>
          <p>A good algorithm still has bad periods. What matters is whether it behaves the way it did in similar periods in the past (<Page n="138" />). This one does: it also lost five trades in a row out-of-sample.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Now back to the algorithm on your own desk. Set the <Term k="nguongdung">stop threshold</Term> first, then run it. After the run the threshold is locked, and changing it means starting over.</p>
          <GhiBan k="boiDung"><p>Think back to the 1,000 algorithms above. With thresholds of 1, 1.5 and 2 times the old drawdown, {[5, 7.5, 10].map((g) => num(tyLeTat(TOT, g) * 1000)).join(', ').replace(/, ([^,]*)$/, ' and $1')} good algorithms were stopped by mistake, and {[5, 7.5, 10].map((g) => num(tyLeTat(HONG, g) * 1000)).join(', ').replace(/, ([^,]*)$/, ' and $1')} broken ones were stopped. The game measured the threshold against the out-of-sample drawdown. Your desk uses step 5, the in-sample one, as the book does (<Page n="127" />).</p></GhiBan>
          <ChayBuoc n={7} />
          <p>At the end of this stage you have the numbers to estimate return and drawdown and to calculate the <Term k="kelly">Kelly criterion</Term> for real trading (<Page n="138" />). Lesson 45 shows you how.</p>
          <p>Those numbers are only worth something if each trade is recorded the moment its signal appears. Fill them in later, once you know where the price went, and you are just backtesting. Taxes and fees also have to be deducted in full from the first trade (<Page n="135" />). The rates have changed since the book came out:</p>
          <HienNay k="tong-phi-phai-sinh-mot-vong" />
        </>
      }
    />
  );
}
