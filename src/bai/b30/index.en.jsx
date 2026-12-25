import { useMemo } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { Bars, NhatKy } from '../../ui/hinh.jsx';
import { GhiBan } from '../../ban/ban.jsx';
import { num, pct } from '../../core/format.js';
import { CAN, chayLuat, chuoiNgay, demNhat, doiNguon, HAN, HAT_CHUOI, HAT_NGAY, HON200, kip, LUAT, MA, motNgay, nhat, SO_TIN, soDo, TB200 } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b30.css';

const TIN = motNgay(HAT_NGAY), CUOI = demNhat(TIN), DO = MA.map((_, i) => soDo(TIN, i));
const CHUOI = chuoiNgay(HAT_CHUOI, CAN);
const KQ = Object.fromEntries(Object.keys(LUAT).map((l) => [l, chayLuat(CHUOI, l)]));
const ms = (x) => (x === 0 ? 'lost' : `${num(x)} ms`);
const chuHan = (h) => (h < 1000 ? `${h} ms` : h === 1000 ? '1 second' : `${h / 1000} seconds`);
const DOAN = { x1: 'stick with today’s biggest winner', thang: 'count again every evening, use the winner the next day', bon: 'use all four, whichever comes first' };

function DuaTin({ guess, play, keep, unlock, unlocked, read }) {
  const n = play?.tin ?? 0, han = play?.han ?? CAN, luat = play?.luat ?? guess, thu = play?.thu ?? [];
  const w = useMemo(() => demNhat(TIN.slice(0, n)), [n]);
  const t = n ? TIN[n - 1] : null, ve = t && nhat(t), het = n >= SO_TIN;
  const kp = MA.map((_, i) => kip(TIN, i, han)), tot = kp.indexOf(Math.max(...kp));
  const chay = () => { const m = thu.includes(luat) ? thu : [...thu, luat]; keep({ thu: m, luat }); if (m.length > 1) unlock(); };

  return (
    <>
      <div class="lead">
        <h2>Race the four sources for a day</h2>
        <p>Every trade matched on the exchange is one message. All four sources send that message to your computer, and your program records which one got there first.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>{het ? `End of the day, ${num(SO_TIN)} messages` : n ? `Message ${num(n)} of ${num(SO_TIN)}` : `No messages yet, ${num(SO_TIN)} to come`}</h3><span>Simulated to resemble Figure 07 (p. 99)</span></div>
        {!het && (
          <div class="actions">
            <button type="button" class="btn led solid" onClick={() => keep({ tin: n + 1 })}>Next message</button>
            <button type="button" class="btn led" onClick={() => keep({ tin: Math.min(SO_TIN, n + 10) })}>10 more</button>
            <button type="button" class="btn led" onClick={() => keep({ tin: SO_TIN })}>Run the whole day</button>
          </div>
        )}
        {t && !het && (
          <figure>
            <figcaption class="hint">How long this message took to reach you, in milliseconds (ms)</figcaption>
            <Bars label={`Latency of the four sources on message ${n}`} max={Math.max(500, ...t.filter(Number.isFinite))} fmt={ms}
              rows={MA.map((k, i) => ({ id: k, ten: k, v: Number.isFinite(t[i]) ? Math.round(t[i]) : 0, note: i === ve ? 'first' : Number.isFinite(t[i]) ? `${num(Math.round(t[i]) - Math.round(t[ve]))} slower` : 'never arrived' }))} />
          </figure>
        )}
        {n > 0 && (
          <figure>
            <figcaption class="hint">First places after {num(n)} {n === 1 ? 'message' : 'messages'}</figcaption>
            <Bars label="Number of first places" max={Math.max(...w)} fmt={(v) => num(v)} rows={MA.map((k, i) => ({ id: k, ten: k, v: w[i] }))} />
          </figure>
        )}
        {!het && <p class="hint">Watch the times X1 loses too, and how much it loses by. For the full table, press “Run the whole day.”</p>}
        {het && (
          <>
            <Segments label="A message is still useful if it arrives within" value={han} onChange={(v) => keep({ han: v })} options={HAN.map((v) => ({ v, ten: chuHan(v) }))} />
            <NhatKy label="The four sources after one day" cot={['Source', 'First places', 'Slowest 1%', 'Lost', 'On time']}
              dong={MA.map((k, i) => ({ id: k, o: [k, num(CUOI[i]), `over ${num(DO[i].p99 / 1000, 1)} s`, pct(DO[i].mat, 1), i === tot ? <b>{pct(kp[i], 1)}, best</b> : pct(kp[i], 1)] }))} />
            <p class="b30-chu" aria-live="polite">X1 came first most often. {tot === 1 ? `If you need each message within ${chuHan(han)}, X1 is also the source with the most messages on time, though that’s only ${pct(kp[1], 1)}.` : `But if you need each message within ${chuHan(han)}, the source with the most messages on time is ${MA[tot]}.${tot === 3 ? ' X3 almost never comes first, but it never loses a message either.' : ' When X1 loses, it’s sometimes several seconds late, and sometimes the message never arrives.'}`}</p>
          </>
        )}
      </div>

      {het && (
        <div class="board b30-hai">
          <div class="board-head"><h3>The next 20 days</h3><span>Simulated. Messages are needed within {CAN} ms</span></div>
          <p class="b30-chu">Every source gets congested now and then, for a few days at a time. Choose a way to pick your source and run it. You need to run at least two to compare them.</p>
          <Segments label="How you pick the source" value={luat} onChange={(v) => keep({ luat: v })} options={Object.entries(LUAT).map(([v, l]) => ({ v, ten: l.ten }))} />
          <div class="actions"><button type="button" class="btn led solid" disabled={thu.includes(luat)} onClick={chay}>{thu.includes(luat) ? 'Already run' : 'Run 20 days'}</button></div>
          {thu.length > 0 && (
            <ul class="b30-luat">
              {thu.map((l) => (
                <li key={l}>
                  <span><b>{LUAT[l].ten}</b>{l === guess && ' (your choice)'}<small>{LUAT[l].y}{l === 'thang' || l === 'kip' ? `, ${doiNguon(KQ[l].o)} switches` : ''}</small></span>
                  <strong>{pct(KQ[l].tb, 1)}</strong>
                  <div class="b30-cot" role="img" aria-label={`Share of messages on time each day, lowest ${pct(Math.min(...KQ[l].o.map((x) => x.kip)), 0)}, highest ${pct(Math.max(...KQ[l].o.map((x) => x.kip)), 0)}.`}>{KQ[l].o.map((x, d) => <i key={d} style={{ height: `${x.kip * 100}%` }} />)}</div>
                </li>
              ))}
            </ul>
          )}
          {thu.length > 0 && <p class="hint">The large number is the share of messages that arrive on time, averaged over 20 days. Each bar is one day. On the short ones, the source you were using was congested.</p>}
          {thu.length > 1 && (
            <div class="verdict">
              <p>{thu.includes('bon')
                ? <><b>With all four sources, messages are almost always on time,</b> because all four are rarely congested at once. In return, you have four connections to write and look after, and you need to throw away duplicates.</>
                : thu.includes('x1') ? <><b>Measuring again every evening beats sticking with one source.</b> Congestion lasts a few days, so what you measure tonight is usually still true in the morning. You haven’t run all four sources together yet.</>
                  : <><b>Both of these measure again every evening. They only differ in what they count.</b> Over these 20 days, counting on-time messages did slightly better than counting first places. You still have two to run: sticking with X1, and using all four.</>}</p>
              {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>}
            </div>
          )}
        </div>
      )}
      <p class="fine">{!het ? 'Run the whole day to get to the next 20 days. ' : !unlocked ? 'Run two of them to open the explanation. ' : ''}Latencies, lost messages and congestion are all assumptions. These 20 days were chosen because their results are close to average.{thu.length > 3 && ` Over 200 runs with different seeds, the averages are: ${Object.keys(LUAT).map((l) => `${LUAT[l].ten.toLowerCase().replace('x1', 'X1')} ${pct(TB200[l], 1)}`).join(', ')}. Using the latest winner beat sticking with X1 in ${HON200} of the 200 runs, so it doesn’t always come out ahead.`}</p>
    </>
  );
}

const MO_DAU = {
  x1: `X1 won most often on the first day, but if you stick with it, only ${pct(KQ.x1.tb, 1)} of messages arrive on time, the lowest of the four methods.`,
  thang: `Counting again every evening does beat sticking with X1: ${pct(KQ.thang.tb, 1)} of messages on time against ${pct(KQ.x1.tb, 1)}. If you count on-time messages instead of wins, you get ${pct(KQ.kip.tb, 1)}.`,
  bon: `With all four sources, ${pct(KQ.bon.tb, 1)} of messages arrive on time, far more than with any other method. The price is four connections to write and look after.`,
};

export default function Lesson30() {
  return (
    <LessonShell id={30}
      intro={
        <div class="prose">
          <p>You have four <Term k="api">APIs</Term> that all report trades in the VN30 <Term k="hopdongtuonglai">futures contract</Term>. Call them X0, X1, X2 and X3. Your <Term k="luotsong">scalping</Term> algorithm opens and closes a trade within seconds, so a message that takes longer than 250 milliseconds is no use to it.</p>
          <p>Today you run all four side by side and count which one gets each message to you first.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'You have the counts. Starting tomorrow, which source do you use?',
        options: [
          { id: 'x1', text: 'Today’s biggest winner, and stick with it' },
          { id: 'thang', text: 'Yesterday’s winner, counting again every evening' },
          { id: 'bon', text: 'All four, using whichever message arrives first' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <DuaTin {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p>The book counts how many times each API is fastest, then makes today’s winner the main source for the next trading day (<Page n="98–99" />). That’s easy to do and it keeps up with congestion. It doesn’t tell you how late a source is when it loses, though, so count on-time and lost messages as well (this part isn’t in the book).</p>
          <p>Until you can measure, go by the book’s ranking, from fastest to slowest: APIs, data service providers, brokers’ <Term k="bangdien">price boards</Term>, news websites (<Page n="98" />).</p>
          <p>For <Term k="taolap">market making</Term>, scalping and <Term k="chenhlechgia">arbitrage</Term>, a slower source leaves you with only <Term k="laigiay">paper profits</Term>. Other algorithms use a fast source to cut down <Term k="nhieu">noise</Term>, so the book says every algorithmic trader wants one (<Page n="97" />). If you hold positions for hours, though, a few extra seconds won’t hurt, and a source that never loses a message is worth more than a fast one (also not in the book).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <GhiBan k="doTre"><p>Choose for the algorithm you plan to write. All three desk algorithms hold for at least a whole session, so even 5 seconds of latency adds only 0.05 points to each round trip at step 8. If you were planning to scalp, you would need the fastest source.</p></GhiBan>
          <HienNay k="gia-du-lieu-amibroker" />
          <HienNay k="tcbs-api" />
        </>
      }
    />
  );
}
