import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { Bars } from '../../ui/hinh.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { num, pct, signed } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { HAN, KHOI, LUOT, P, SO_PHIEN, chayPhien, ghep, namPhien, xacSuatLech } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b53.css';

const DOAN = { khong: 'hardly any sessions', muoi: 'about 10 sessions', bon: 'about 40 sessions', tam: 'nearly 80 sessions' };
const nhieu = (n, mot) => `${num(n)} ${mot}${n === 1 ? '' : 's'}`;
const thua = (n) => (n === 0 ? 'at 0, just as the software thinks' : `${n > 0 ? 'long' : 'short'} ${nhieu(Math.abs(n), 'contract')}`);

function MotPhien({ i }) {
  const chay = useTien(i, 900);
  const x = useMemo(() => chayPhien(i), [i]);
  return (
    <>
      <figure>
        <figcaption>Contracts actually in the account after each <Term k="vonggiaodich">round trip</Term>. The yellow line is what the software believes, which is always 0.</figcaption>
        <LineChart height={210} den={chay === 1 ? undefined : chay * LUOT} label={`Session ${i + 1}: after ${LUOT} round trips the account holds ${signed(x.cuoi)} contracts.`}
          series={[{ id: 'that', name: 'real account', tone: 'white', points: [[0, 0], ...x.sau.map((v, k) => [k + 1, v])] }]}
          tipX={(v) => <em>After {nhieu(v, 'round trip')}</em>} refs={[0]}
          x={{ min: 0, max: LUOT, ticks: [0, 5, 10, 15, 20], fmt: (v) => num(v), label: 'Round trips' }}
          y={{ min: -5, max: 5, ticks: [-4, -2, 0, 2, 4], fmt: (v) => signed(v), tip: (v) => signed(v) }} />
      </figure>
      <div class="stats b53-ba">
        <Stat label="Software reports" value="0" note="all positions closed" />
        <Stat label="Real account" value={signed(x.cuoi)} note={thua(x.cuoi)} />
        <Stat label="Unfilled orders" value={num(x.hutMua + x.hutBan)} note={`${nhieu(x.hutMua, 'buy')}, ${nhieu(x.hutBan, 'sell')}`} />
      </div>
    </>
  );
}

function TramPhien({ p, cach, tien }) {
  const k = useMemo(() => namPhien(p / 100, cach), [p, cach]);
  const lo = Math.max(3, k.max);
  const rows = Array.from({ length: 2 * lo + 1 }, (_, i) => lo - i).map((v) => ({ id: v, ten: signed(v), v: k.dem[v] ?? 0, tone: v === 0 ? 'tc' : 'white' }));
  return (
    <figure>
      <figcaption>Contracts left in the account at the end of the session, counted over {SO_PHIEN} sessions. The yellow row is where the account matches the software.</figcaption>
      <Bars label="Sessions by number of contracts left at the end" rows={rows} tien={tien} max={Math.max(40, k.dem[0] ?? 0)} fmt={(v) => nhieu(v, 'session')} />
    </figure>
  );
}

const TEN_CONG_CU = { s: 'Ready-made', p: 'Python' };
const demLech = (cach) => namPhien(P, cach).lech;

function KetGhep({ ma }) {
  const r = ghep(ma), lech = demLech(r.cach);
  return (
    <>
      <div class="stats b53-ba">
        <Stat label="Time to build" value={r.tuan ? nhieu(r.tuan, 'week') : 'a few hours'} note={r.kip ? `within the ${HAN} weeks` : `${nhieu(r.tuan - HAN, 'week')} late`} />
        <Stat label="Sessions out of sync" value={`${lech} of ${SO_PHIEN}`} note={r.khop ? 'reads the account before each order' : '1 order in 10 still misses'} />
        <Stat label="First idea tested" value={ma[1] === 's' ? 'this afternoon' : 'in 3 weeks'} note={r.haiBan ? 'two versions of the formula to compare' : 'only one version of the formula'} />
      </div>
      <p class="verdict" aria-live="polite">
        {!r.khop && r.kip && <><b>On time, but the account is still off.</b> The order module still treats every order it sends as filled, so the problem you just saw hasn’t gone away. {ma !== 'ssss' && 'No amount of rewriting the other three modules will fix it.'}</>}
        {r.khop && !r.kip && <><b>The account is right, but you’re late.</b> {ma === 'pppp' ? 'Writing everything yourself gives you full control. But the backtesting module alone took 3 weeks, and ready-made software does that job in an afternoon.' : 'You wrote your own backtesting module and then had to check two versions of the formula against each other. That put you one week over.'}</>}
        {r.dat && <><b>On time, and the account matches.</b> {ma === 'sssp' ? 'The only module you wrote yourself is the one that touches the money.' : `You wrote the module that touches the money.${r.haiBan ? ' It cost you an extra week to check two versions of the formula against each other, because both must give the same signal on the same day.' : ''}`}</>}
      </p>
    </>
  );
}

function XuongGhep({ play, keep, unlock, unlocked, read }) {
  const ma = play.ghep ?? '----', nop = play.nop ?? [], cuoi = nop[nop.length - 1];
  const kq = useRef(null);
  const dat = (i, v) => keep({ ghep: ma.slice(0, i) + v + ma.slice(i + 1) });
  const thu = () => { keep({ nop: [...nop.filter((x) => x !== ma), ma] }); if (ghep(ma).dat) unlock(); setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };
  return (
    <div class="board">
      <div class="board-head"><h3>Six weeks, four modules</h3><span>The weeks are assumed</span></div>
      <p class="lead-in">You have {HAN} weeks to build a system that runs on its own and stays in sync with the account. For each module, do you use ready-made third-party software or write it in Python?</p>
      <ul class="b53-khoi">
        {KHOI.map((k, i) => (
          <li key={k.id}>
            <Segments label={k.ten} value={ma[i]} onChange={(v) => dat(i, v)} options={['s', 'p'].map((v) => ({ v, ten: TEN_CONG_CU[v] }))} />
            <p class="hint">{ma[i] === '-' ? 'Nothing chosen yet.' : ma[i] === 's' ? `${k.san}.` : `${k.py}. Takes ${nhieu(k.tuan, 'week')}.`}</p>
          </li>
        ))}
      </ul>
      {ma !== cuoi && <button type="button" class="btn led solid" disabled={ma.includes('-')} onClick={thu}>{ma.includes('-') ? `${nhieu([...ma].filter((c) => c === '-').length, 'module')} still to choose` : `Put it together and run ${SO_PHIEN} sessions`}</button>}
      <div tabIndex={-1} ref={kq} class="b53-kq">{cuoi && ma === cuoi && <KetGhep ma={cuoi} />}</div>
      {cuoi && !unlocked && <p class="hint">Change any module you like until you’re on time and the account stays in sync.</p>}
      {unlocked && <button type="button" class="btn led solid" onClick={read}>See why</button>}
    </div>
  );
}

function PhanMemMu({ guess, play: luu, keep, unlock, unlocked, read }) {
  const play = { phien: 0, tram: false, p: 90, cach: 'tin', ...luu };
  const { phien, tram, p, cach } = play;
  const kq = useRef(null);
  const k = useMemo(() => namPhien(p / 100, cach), [p, cach]);
  const goc = useMemo(() => namPhien(P, 'tin'), []), moc = useTien(`${tram}/${cach}`, 900);
  const chay = () => { keep({ tram: true }); setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };
  return (
    <>
      <div class="lead">
        <h2>Switch on the AmiBroker version</h2>
        <p>On every signal the software sends an order for 1 contract and marks it as done. Nothing ever tells it which orders didn’t fill.</p>
      </div>
      <div class="board">
        {!tram ? (
          <>
            <div class="board-head"><h3>Session {phien + 1}</h3><span>Simulated, 1 order in 10 misses</span></div>
            <MotPhien i={phien} />
            <div class="actions">
              <button type="button" class="btn led solid" onClick={chay}>Run all {SO_PHIEN} sessions</button>
              <button type="button" class="btn led" onClick={() => keep({ phien: phien + 1 })} disabled={phien >= 98}>See session {phien + 2}</button>
            </div>
          </>
        ) : (
          <>
            <div class="board-head"><h3 tabIndex={-1} ref={kq}>{SO_PHIEN} sessions, {k.lech} out of sync</h3><span>Simulated</span></div>
            <p class="verdict"><b>You guessed {DOAN[guess]}. In fact, at a {pct(P)} fill rate, {goc.lech} of the {SO_PHIEN} ended out of sync.</b> The exact probability works out to {pct(xacSuatLech(P))}. Missed buys and missed sells do cancel out, but only on average over many sessions. Within a single session they match up only about one time in five.</p>
            <div class="controls b53-chinh">
              <Segments label="Before each order, the software" value={cach} onChange={(v) => keep({ cach: v, ...(v === 'doc' ? { thuDoc: true } : {}) })} options={[{ v: 'tin', ten: 'Assumes fills' }, { v: 'doc', ten: 'Reads the account' }]} />
              <Slider label="Fill rate" min={80} max={100} value={p} fmt={(v) => `${v}%`} onInput={(v) => keep({ p: v })} />
            </div>
            <TramPhien p={p} cach={cach} tien={moc} />
            <p class="hint" aria-live="polite">
              {cach === 'doc' ? <>Before each order, the software asks how many contracts the account holds and sends only what is missing. At the end of the session it keeps sending until the account is at 0.{p < 100 && ` About ${100 - p}% of orders still don’t fill, but the misses no longer pile up.`}</>
                : k.lech ? <>Suppose someone resets the account to 0 every morning before starting the software. Over {SO_PHIEN} nights, {nhieu(k.qua, 'contract')} in total would still be held overnight by accident. If the price opens 10 points away the next morning, each of them makes or loses you 1 million VND, on a position you never chose to hold.{p >= 95 && p < 100 ? ' A better fill rate only makes the problem smaller.' : ''}</>
                  : <>You can only trust the software’s own count if every single order fills.</>}
            </p>
            {!play.thuDoc && <p class="hint">Try raising the fill rate. Then try letting the software read the account.</p>}
          </>
        )}
      </div>
      {play.thuDoc && <XuongGhep play={play} keep={keep} unlock={unlock} unlocked={unlocked} read={read} />}
      {!unlocked && !play.thuDoc && tram && <p class="fine">Let the software read the account once to move on to building the system.</p>}
      {play.thuDoc && <p class="fine">The weeks are for someone who knows Python well but has never connected to an API. Your own total may differ.</p>}
    </>
  );
}

const MO = {
  khong: 'Missed buys and missed sells do cancel out, but only on average over many sessions. Taken one at a time, 77 out of 100 sessions ended out of sync.',
  muoi: 'The 10% applies to each order, and a session has 40 of them. That is how 77 out of 100 sessions ended out of sync.',
  bon: 'It was even worse: 77 out of 100 sessions ended out of sync.',
  tam: 'You were close: 77 out of 100 sessions ended out of sync.',
};

export default function Bai53() {
  return (
    <LessonShell id={53}
      intro={
        <div class="prose">
          <p>You have six weeks to get an algorithm trading <Term k="vn30f1m">VN30 futures</Term> on its own. This afternoon a colleague hands you a version already built in AmiBroker, a piece of <Term k="phanmemsan">third-party software</Term>. The signals are right, and orders go straight to the broker.</p>
          <p>Every session it buys and sells back 20 times, 1 contract at a time, so it should end the day holding 0 contracts. It uses <Term k="lenhlo">limit orders</Term>, so about 1 order in 10 never fills, a <Term k="tylekhop">fill rate</Term> of 90%. It also can’t read your account. Once an order is sent, it assumes the order was filled.</p>
        </div>
      }
      slip={{
        title: 'You let it run for 100 sessions. In how many of them is the account not back at 0 by the close?',
        options: [
          { id: 'khong', text: 'Hardly any, because missed buys and missed sells cancel out' },
          { id: 'muoi', text: 'About 10, because only 1 order in 10 misses' },
          { id: 'bon', text: 'About 40' },
          { id: 'tam', text: 'Nearly 80' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <PhanMemMu {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO[g]} The signals were right the whole time. Only the <Term k="vithe">position</Term> was wrong.</p>
          <p>The only way to find out what the account holds is to ask through the broker’s <Term k="api">API</Term>. AmiBroker and MetaTrader don’t know it on their own (<Page n="202" />). Full automation needs the API as well (<Page n="201" />).</p>
          <p>In return, ready-made software is stable and takes a few hours to set up, while the book says a complete system of your own can take years (<Page n="201" />). The weeks above cover just four basic modules. Ready-made tools suit rules that only use price and volume, and struggle when you need Vietnamese financial reports, heavy customization or several algorithms at once (<Page n="201–202" />).</p>
          <p>Table 06 rates third-party software as good for basic algorithmic trading. It rates Python with an API as good for advanced work, though the programming never ends (<Page n="203" />). You can use both (<Page n="202" />). The simplest split is to test ideas with the ready-made tool and write the order module yourself.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>For your own algorithm: before every real order, it has to ask what the account holds. Write that module before any other.</p>
          <p class="fine">If you stay with AmiBroker, you’ll write your rules in <Term k="afl">AFL</Term>, which takes basic programming (<Page n="200–201" />). The book also says AmiBroker and MetaTrader can only run one algorithm per account (<Page n="202" />). For MetaTrader that isn’t right: it runs several robots, each attached to its own chart. See the <a href="#/dinh-chinh">errata</a>.</p>
          <HienNay k="dnse-api" />
          <HienNay k="dnse-ami-tradingview" />
          <HienNay k="gia-du-lieu-amibroker" />
        </>
      }
    />
  );
}
