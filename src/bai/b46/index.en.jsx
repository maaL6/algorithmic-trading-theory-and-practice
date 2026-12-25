import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { num, pct } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { chay, DAI_DOAN, rong, SACH, TACH, taiMuc } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b46.css';

const chieu = (x) => (x > 0 ? `${x} long` : x < 0 ? `${-x} short` : 'no position');
const p1 = (x) => pct(x, 1);
const TAB = [{ v: 1, ten: 'One day' }, { v: 2, ten: 'One year' }, { v: 3, ten: 'Similar trio' }];

function MotNgay({ guess, vt0, ket, keep }) {
  const [vt, setVt] = useState(vt0 ?? SACH), r = rong(vt), can = Math.abs(r);
  const tha = (k, v) => { const m = { ...vt, [k]: v }; setVt(m); keep({ vt: m, ...(Math.abs(rong(m)) > 80 ? { ket: true } : {}) }); };
  return (
    <>
      <p class="lead-in">Today A is long 20 contracts, B is short 30 and C has no position. For the shared account, the book adds up 10 + (20 + 10 + 40) = 80 contracts (<Page n="173" />). That is the current <Term k="vitherong">net position</Term>, plus what each algorithm could still open. <b>Drag the three algorithms until 80 isn’t enough.</b></p>
      <div class="controls b46-ba-thanh">
        {['A', 'B', 'C'].map((k) => <Slider key={k} label={`Algorithm ${k}`} min={-40} max={40} step={10} value={vt[k]} onInput={(v) => setVt({ ...vt, [k]: v })} onChange={(v) => tha(k, v)} fmt={chieu} />)}
      </div>
      <p class="b46-rong" aria-live="polite">Net position of the whole account: <b>{r ? chieu(r) : '0'}</b></p>
      <div class="stats b46-bon">
        {[120, 80, 60, 40].map((K) => <Stat key={K} label={`Capital for ${K}`} value={can <= K ? 'enough' : `need ${can - K} more`} tone={can <= K ? 'b46-du' : ''} note={guess === String(K) ? 'your choice' : ''} />)}
      </div>
      {!ket ? <p class="hint">Longs and shorts cancel out, which keeps the net position small. So where do the three have to stand to make it really big?</p> : (
        <div class="verdict">
          <p><b>Capital for 80 contracts can run out.</b> All it takes is for all three algorithms to hold a lot of contracts on the same side. With all of them at their maximum, the net position reaches 120, exactly what three separate accounts would need. The 80 came from one day’s positions, so nothing guarantees it will be enough on other days.</p>
          <p>Is that rare, or does it happen all the time? If it’s rare, you could live with missing a signal now and then.</p>
          <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ mo: 2 })}>Run a whole year</button></div>
        </div>
      )}
    </>
  );
}

// p: năm mô phỏng đã vẽ được bao nhiêu phần, 1 là vẽ xong.
function HinhRong({ kieu, K, p }) {
  const x = chay(kieu), o = taiMuc(kieu, K), den = p === 1 ? undefined : p * DAI_DOAN;
  const series = useMemo(() => [
    { id: 'giu', name: 'actual', tone: 'white', end: false, points: o.giu.map((v, i) => [i, v]) },
    { id: 'muon', name: 'wanted', tone: 'dash', end: false, points: x.muon.map((v, i) => [i, v]) },
  ], [kieu, K]);
  return (
    <figure class="solo">
      <figcaption>Net position over 20 sessions of the simulated year. The two yellow lines are the capital limit, ±{K}. The solid line is the position you hold, the dashed line is the one the three algorithms want, and each dot is a moment when a signal was skipped.</figcaption>
      <LineChart height={250} series={series} den={den} refs={[-K, K]} dots={o.cam.filter((t) => t <= (den ?? DAI_DOAN)).map((t) => ({ x: t, y: x.muon[t] }))} label={`Net position over 20 sessions with capital for ${K} contracts. Signals were skipped at ${o.cam.length} ${o.cam.length === 1 ? 'moment' : 'moments'}.`}
        x={{ min: 0, max: DAI_DOAN, ticks: [0, 20, 40, 60, 80], fmt: (v) => String(v / 4), label: 'Session' }}
        y={{ min: -130, max: 130, ticks: [-120, -80, -40, 0, 40, 80, 120], fmt: (v) => num(Math.abs(v)), tip: chieu }} tipX={(v) => `Session ${Math.floor(v / 4) + 1}`} />
      <p class="hint">Above 0 is long, below 0 is short.</p>
    </figure>
  );
}

const BaSo = ({ o }) => (
  <div class="stats b46-ba">
    <Stat label="Missed" value={p1(o.lo)} note="of the signals" />
    <Stat label={<Term k="tysuat">Return</Term>} value={p1(o.lai)} note="per year" />
    <Stat label={<Term k="mdd">Max drawdown</Term>} value={`−${p1(o.sut)}`} tone="down" note="in a year" />
  </div>
);

function MotNam({ dau, tim, keep, p }) {
  const [K, setK] = useState(tim ? 70 : dau), o = taiMuc('khac', K);
  const s = taiMuc('khac', 60);
  return (
    <>
      <p class="lead-in">This time the three algorithms follow three different kinds of signal through a simulated year. With capital for all 120 contracts, they return 20% with a maximum drawdown of 12%. <b>Find the smallest capital that still misses no more than 5% of the signals.</b></p>
      <div class="controls"><Slider label="Shared capital" min={40} max={120} step={10} value={K} onInput={setK} onChange={(v) => keep({ khac: v, ...(v === 70 ? { tim1: true } : {}) })} fmt={(v) => `${v} contracts`} /></div>
      <BaSo o={o} />
      <HinhRong kieu="khac" K={K} p={p} />
      {!tim ? <p class="hint" aria-live="polite">{o.lo > 0.05 ? `With capital for ${K} you miss ${p1(o.lo)} of the signals, which is too many.` : `With capital for ${K} you miss only ${p1(o.lo)}, so you can still go lower.`}</p> : (
        <div class="verdict">
          <p><b>Capital for 70 contracts is enough, 50 fewer than with three separate accounts.</b> The return goes up from 20% to {p1(taiMuc('khac', 70).lai)}. But the maximum drawdown goes up too, from 12% to {p1(taiMuc('khac', 70).sut)}, because you hold nearly the same positions with less money behind them. That is a form of <Term k="donbay">leverage</Term>.</p>
          <p>The signals you miss aren’t random ones, either. With capital for 60 you miss only {p1(s.lo)} of the signals, but {p1(1 - s.goc / 0.2)} of the profit, because the money tends to run out just when several algorithms want to go big on the same side.</p>
          <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ mo: 3 })}>Swap in three similar algorithms</button></div>
        </div>
      )}
    </>
  );
}

function DoiBan({ guess, doan, tim, dang, keep, unlock, read }) {
  const [g, setG] = useState(doan), [K, setK] = useState(tim ? 100 : dang ?? 70), o = taiMuc('giong', K), K0 = Number(guess), p = useTien(doan, 900);
  const moi = taiMuc('giong', 70);
  return (
    <>
      <p class="lead-in">Now B and C are just versions of A with a few parameters changed. With capital for all 120 contracts, they also return 20% with a maximum drawdown of 12%. <b>If you keep capital for 70, how many signals do you miss?</b></p>
      <Segments label="Your guess" value={doan ?? g} disabled={doan !== undefined} onChange={setG} options={[{ v: 3, ten: 'Still about 3%' }, { v: 8, ten: 'About 8%' }, { v: 16, ten: 'About 16%' }]} />
      {doan === undefined ? <div class="actions"><button type="button" class="btn led solid" disabled={g === undefined} onClick={() => keep({ doan: g })}>Run it with capital for 70</button></div> : (
        <>
          <p><b>{p1(moi.lo)}.</b> {doan === 16 ? 'You guessed right.' : `You guessed about ${doan}%.`} {!tim && <b>Now find the smallest capital that gets you back to missing no more than 5%.</b>}</p>
          <div class="controls"><Slider label="Shared capital" min={40} max={120} step={10} value={K} onInput={setK} onChange={(v) => { keep({ giong: v, ...(v === 100 ? { tim2: true } : {}) }); if (v === 100) unlock(); }} fmt={(v) => `${v} contracts`} /></div>
          <BaSo o={o} />
          <HinhRong kieu="giong" K={K} p={p} />
          {!tim ? <p class="hint" aria-live="polite">{o.lo > 0.05 ? `With capital for ${K} you miss ${p1(o.lo)} of the signals, still too many.` : `With capital for ${K} you miss ${p1(o.lo)}. Try going lower.`}</p> : (
            <div class="verdict">
              <p><b>You need capital for 100 contracts.</b> With three different algorithms you could cut 50 contracts. With three similar ones you can cut only 20. You save capital because the algorithms differ, so that at times one is long while another is short.</p>
              <p>{K0 === 120 ? 'You wanted capital for 120 contracts. That misses nothing in either run, but a lot of your money sits idle most of the time.' : `You wanted capital for ${K0} contracts. That misses ${p1(taiMuc('khac', K0).lo)} of the signals with three different algorithms, and ${p1(taiMuc('giong', K0).lo)} with three similar ones.`}</p>
              <TableView title="See both runs at every level of capital" head={['Capital', 'Different: missed', 'Return / MDD', 'Similar: missed', 'Return / MDD ']}
                rows={chay('khac').theo.map((a, i) => { const b = chay('giong').theo[i]; return [String(a.K), p1(a.lo), `${pct(a.lai)}\u00a0/\u00a0${pct(a.sut)}`, p1(b.lo), `${pct(b.lai)}\u00a0/\u00a0${pct(b.sut)}`]; })} />
              <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
            </div>
          )}
        </>
      )}
    </>
  );
}

function Choi({ guess, play = {}, keep, unlock, read }) {
  const mo = play.mo ?? 1, [xem, setXem] = useState(null), o = Math.min(xem ?? mo, mo), dau = useRef(null), p = useTien(mo, 900);
  const ghi = (x) => { keep(x); if (x.mo) { setXem(null); setTimeout(() => { dau.current?.focus({ preventScroll: true }); dau.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }, 0); } };
  return (
    <>
      <section class="board b46-hoi" ref={dau} tabIndex={-1}>
        <div class="board-head"><h3>{['When is 80 not enough?', 'How many signals can you afford to miss?', 'Three algorithms that are much alike'][o - 1]}</h3><span>Part {o} of 3</span></div>
        {mo > 1 && <Segments label="Go back to" value={o} options={TAB.slice(0, mo)} onChange={setXem} />}
        {o === 1 && <MotNgay guess={guess} vt0={play.vt} ket={play.ket} keep={ghi} />}
        {o === 2 && <MotNam dau={play.khac ?? Number(guess)} tim={play.tim1} keep={ghi} p={p} />}
        {o === 3 && <DoiBan guess={guess} doan={play.doan} tim={play.tim2} dang={play.giong} keep={ghi} unlock={unlock} read={read} />}
      </section>
      {o > 1 && <p class="fine">This is simulated over 100 made-up years, with the algorithms reviewing their positions 1,000 times a year. Return and maximum drawdown are averages per year. The simulation assumes that a stronger signal has a higher expected profit.</p>}
    </>
  );
}

const MO = {
  120: 'With capital for 120 contracts you never miss a signal, but you don’t save any money either.',
  80: 'You wanted capital for 80 contracts, the same as the book’s sum: 10 + (20 + 10 + 40).',
  60: 'You wanted capital for 60 contracts. In the book’s example table, that gives a 38% return.',
  40: 'You wanted capital for 40 contracts. Longs and shorts do cancel out, but they don’t cancel completely every day.',
};
export default function Lesson46() {
  return (
    <LessonShell id={46}
      intro={
        <div class="prose">
          <p>Your desk runs three algorithms on VN30 <Term k="hopdongtuonglai">futures</Term>. Each one can hold up to 40 contracts, <Term k="vithemua">long</Term> or <Term k="vitheban">short</Term>, and has its own account with enough <Term k="kyquy">margin</Term> for 40. Altogether you have to keep capital ready for {TACH} contracts.</p>
          <p>Sometimes one algorithm is long while another is short the very same contract, so your boss wants all three in one account to save capital.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'How many contracts do you want capital for?',
        options: [
          { id: '120', text: '120, the same as now, to be safe' },
          { id: '80', text: '80, a third less' },
          { id: '60', text: '60, only half' },
          { id: '40', text: '40, because longs and shorts cancel out' },
        ],
        say: (g) => `capital for ${g} contracts`,
      }}
      sim={(x) => <Choi {...x} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO[g]} In one account, 20 long and 30 short leave a <Term k="vitherong">net position</Term> of only 10 short, so you need less capital (<Page n="173" />).</p>
          <p>The book says the shared account “can achieve the same performance” with 33.33% less capital (<Page n="173" />). But in the tables on the next page, capital for 80 means running at 99% <Term k="congsuat">capacity</Term>, and the profit drops from 20% to 19.8% of the original capital (<Page n="174" />, see <a href="#/dinh-chinh">errata</a>). You skip a few trades, but the return on that smaller capital is 29.7%.</p>
          <p>The authors accept missing 1% to 5% of trades, and they run at 99% themselves (<Page n="175" />). To find your own level, add up the profit on the past trades you would have skipped.</p>
          <p>A single algorithm is better off in its own account, where the statement is also its track record (<Page n="172" />). A shared account needs three more things (<Page n="175" />): accounting that separates each algorithm’s results, risk management for the whole account, and a <Term k="hangdoi">priority queue</Term> that drops some signals and limits latency to 100 milliseconds.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>If you add another algorithm to the same account later, pick one that follows a different kind of signal. And when the money runs out, your system has to stop sending orders by itself. At 50 requests a second, you would use up DNSE’s limit of 50,000 an hour in less than 17 minutes.</p>
          <HienNay k="dnse-api-han-muc" />
          <HienNay k="gioi-han-vi-the" />
        </>
      }
    />
  );
}
