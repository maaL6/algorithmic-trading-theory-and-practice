import { useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { OMa } from '../../py/o-ma.jsx';
import { num, signed } from '../../core/format.js';
import { BIEN, chayBuoi, DUT, GIA_NAY, KIEM, LOI_GIAI, MAU, N, NAM_DONG, nhich, NHAT_KY, NHICH, SAN, SO, TRAN, VO_LY } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b63.css';

const vt = (x) => (x ? `${x > 0 ? 'long' : 'short'} ${Math.abs(x)}` : '0');
const tien = (diem) => `${signed(diem / 10, 2)} million VND`; // one point is 100,000 VND

function DocNhatKy({ guess, p, keep, tiep }) {
  const dau = p.dau ?? [], n = nhich(p.lech);
  const bat = VO_LY.filter((d) => dau.includes(d)).length, oan = dau.length - bat;
  const cham = (id) => keep({ dau: dau.includes(id) ? dau.filter((x) => x !== id) : [...dau, id] });
  return (
    <>
      <div class="lead">
        <h2>How far can one new price move the SMA?</h2>
        <p>You guessed that {NOI[guess]}. On every tick, the SMA takes in one new price and drops the oldest one, while the other {num(N - 1)} stay the same. The new price is {num(GIA_NAY, 1)}. However far away the old price was, it can’t have been outside the <Term k="tranSan">ceiling and floor prices</Term>.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>{num(N)}-tick SMA</h3><span>Ceiling {num(TRAN, 1)}, floor {num(SAN, 1)} (p. 249)</span></div>
        <div class="controls"><Slider id="b63-lech" label="Gap between the prices" min={0} max={BIEN} step={0.5} value={p.lech} fmt={(v) => `${num(v, v % 1 ? 1 : 0)} points`} onInput={(v) => keep({ lech: v })} /></div>
        <div class="stats b63-hai">
          <Stat label="SMA moves by" value={`${num(n, 4)} points`} note={`${num(p.lech, p.lech % 1 ? 1 : 0)} ÷ ${num(N)}`} />
          <Stat label="Largest possible gap" value={`${num(BIEN, 1)} points`} note={`${num(TRAN, 1)} − ${num(GIA_NAY, 1)}`} />
        </div>
        <p class="hint">{p.lech >= BIEN ? `Even with the old price right at the ceiling, the SMA moves only ${num(NHICH, 4)} points. Any line that moves more than that can’t be right.` : 'Drag it all the way to the right to see the largest possible move.'}</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Nine log lines from the book</h3><span>Pp. 239 and 247</span></div>
        <p>{p.cham ? 'The last column shows how many points apart the two prices would have to be.' : 'Mark the lines that can’t be right. Remember to allow 0.01 for rounding.'}</p>
        <NhatKy label="Log of the SMA algorithm" picked={dau} onPick={p.cham ? undefined : cham}
          cot={p.cham ? ['SMA before', 'SMA now', 'Change', `× ${num(N)}`] : ['SMA before', 'SMA now', 'Change']}
          dong={NHAT_KY.map((d) => ({ id: d.id, o: [num(d.truoc, 2), num(d.nay, 2), signed(d.doi, 2), ...(p.cham ? [<span>{num(d.can)}{d.vo ? ' ✕' : ''}</span>] : [])] }))} />
        {!p.cham && <div class="actions"><button type="button" class="btn led solid" disabled={!dau.length} onClick={() => keep({ cham: true })}>{dau.length ? `Check ${dau.length} marked ${dau.length === 1 ? 'line' : 'lines'}` : 'Mark at least one line'}</button></div>}
        {p.cham && (
          <div class="verdict" aria-live="polite">
            <p><b>{VO_LY.length} of the {NHAT_KY.length} lines can’t be right. You found {bat}{oan ? ` and marked ${oan} by mistake` : ''}.</b> On p. 239 alone, {NAM_DONG.filter((d) => d.vo).length} of the {NAM_DONG.length} are wrong. For the SMA to move 0.70 points, the two prices would have to be 1,400 points apart. That day the gap could be {num(BIEN, 1)} at most.</p>
            <p class="b63-cach">The line with a move of 0.06 is the hardest to spot. Even after you allow for rounding, it needs a gap of 100 points. There’s one more clue: “SMA now” on one line should match “SMA before” on the next, but on p. 239 that fails for {DUT} of the {NAM_DONG.length - 1} pairs. The book doesn’t say why. If you see this in a live system, stop the algorithm and run the SMA function on a few prices you can add up yourself, as in lesson 61.</p>
            <div class="actions"><button type="button" class="btn led solid" onClick={tiep}>See the position code</button></div>
          </div>
        )}
      </div>
      <p class="fine">One line is printed on both pages, so it appears only once here. The book doesn’t say what day these logs are from, so we assume it’s the same day as the ceiling and floor prices on p. 249.{p.cham && ' If it isn’t, only the moves of 0.06 and 0.10 need another look. Anything from 0.19 up is still impossible.'}</p>
    </>
  );
}

const TEN = { chep: 'Original code', sua: 'Your code' };
function MotBuoi({ p, keep, read }) {
  const ban = p.ban ?? 'chep', c = chayBuoi(false), s = chayBuoi(true), b = ban === 'chep' ? c : s;
  const lech = c.dong.filter((d) => d.san !== d.may).length;
  return (
    <div class="board">
      <div class="board-head"><h3>The same prices, {SO} contracts</h3><span>Simulated, before fees</span></div>
      <div class="stats b63-hai">
        <Stat label={TEN.chep} value={tien(c.lai)} tone="down" note={`still ${vt(c.san)} at the end`} />
        <Stat label={TEN.sua} value={tien(s.lai)} tone="up" note="no position left at the end" />
      </div>
      <div class="controls"><Segments label="Tick by tick" value={ban} options={[{ v: 'chep', ten: TEN.chep }, { v: 'sua', ten: TEN.sua }]} onChange={(v) => keep({ ban: v })} /></div>
      <NhatKy label={`Tick by tick, ${TEN[ban].toLowerCase()}`} cot={['Tick', 'Price', 'Order', 'Exchange', 'Code']}
        dong={b.dong.map((d, i) => ({ id: i, tone: d.san === d.may ? undefined : 'b63-lech', o: [i + 1, num(d.gia, 1), d.gui ? `${d.gui[0] === 'BUY' ? 'buy' : 'sell'} ${d.gui[1]}` : '', vt(d.san), <span>{vt(d.may)}{d.san === d.may ? '' : ' ✕'}</span>] }))} />
      <p class="verdict"><b>The original code has the wrong position on {lech} of the {c.dong.length} ticks.</b> It buys 3 contracts and thinks it has 1, sends two stop-loss orders for the same position, then believes it’s short while the exchange still has it long. As the price falls, it buys more to “take profit.” Yet if you only read its log line by line, nothing looks strange.</p>
      <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
    </div>
  );
}

function SuaMa({ p, keep, unlock, unlocked, read, dau }) {
  const ma = useRef(p.ma), kq = useRef(null);
  const xong = () => { keep({ ma: ma.current?.slice(0, 8000), dat: true }); unlock(); setTimeout(() => { kq.current?.focus({ preventScroll: true }); kq.current?.scrollIntoView({ block: 'start' }); }, 0); };
  return (
    <>
      <div class="lead" ref={dau} tabIndex={-1}>
        <h2>Three bugs in the position code</h2>
        <p>Your desk wants to reuse the code on <Page n="241–245" /> and go from 1 contract to {SO}. This is a shortened version of the part that keeps track of the position. The <Term k="lailochuachot">unrealized P&L</Term> is measured from the actual fill price, not from the price at the time of the signal (<Page n="237" />). Press Run, read the errors and fix them. Keep the names of the class, its methods and its variables as they are.</p>
      </div>
      <OMa khoa="b63-may" tieuDe="The class that tracks the position" mau={MAU} kiem={KIEM} daLuu={p.ma} luu={(m) => { ma.current = m; keep({ ma: m.slice(0, 8000) }); }} daDat={p.dat} daTruot={p.truot} onTruot={(n) => keep({ truot: n })} onDat={xong} loiGiai={LOI_GIAI} cao={24}
        goiY={[
          <>Which argument does the TypeError say is missing? The book has the same problem: a function takes four parameters, and the calls pass only three. If a parameter isn’t used for anything, the simplest fix is to remove it.</>,
          <><code>self.pending</code> gets set, but nothing ever reads it. While an order is waiting to be filled, <code>on_price</code> should return right away.</>,
          <>In <code>on_fill</code>, first ask whether the fill is on the same side as the position you hold. If it is, add it. If it’s on the opposite side, subtract it.</>,
          <>Only update <code>entry</code> when you open a position. If you’ve closed just part of it, the rest still counts from the old entry price.</>,
        ]} />
      {p.dat && <div class="b63-kq" ref={kq} tabIndex={-1}><MotBuoi p={p} keep={keep} read={read} /></div>}
      {!unlocked && <p class="fine">The explanation opens when all seven tests pass. If you’re stuck, use the hints. After three failed runs you can also open the solution.</p>}
      {p.dat && <p class="fine">For this comparison, we gave the original code its missing argument. Otherwise it would stop on the first tick. In this simulation, each order fills 1 contract after 2 ticks and the rest after 3. We built these prices so that all three bugs show up. With 1 contract and instant fills, you would never notice the second and third bugs.</p>}
      <p class="fine">The code on pp. 241–242 also ignores every fill message after the first one for the same order. So when an order is filled in several parts, it counts too few contracts.</p>
    </>
  );
}

function TrucMay({ guess, play, keep, unlock, unlocked, read }) {
  const p = { chang: 1, lech: 0, ...play }, dau = useRef(null);
  const tiep = () => { keep({ chang: 2 }); setTimeout(() => { dau.current?.focus({ preventScroll: true }); dau.current?.scrollIntoView({ block: 'start' }); }, 0); };
  if (p.chang === 1) return <DocNhatKy guess={guess} p={p} keep={keep} tiep={tiep} />;
  return <SuaMa p={p} keep={keep} unlock={unlock} unlocked={unlocked} read={read} dau={dau} />;
}

const NOI = { khong: 'none are wrong', mot: 'one is wrong', bon: 'four are wrong', nam: 'all five are wrong' };
const MO_DAU = {
  khong: 'You thought all five lines were fine. The numbers do look close together, but an average of 2,000 prices can’t move 0.65 points in one tick.',
  mot: 'You suspected one line, but three others can’t be right either.',
  bon: 'You guessed right. On four of the lines, the SMA moves further than it possibly could.',
  nam: 'You suspected all five. The SMA can still move while the price stands still, because an old price drops out on every tick. Four lines are wrong because the move is too big.',
};

export default function Lesson63() {
  return (
    <LessonShell id={63}
      intro={
        <div class="prose">
          <p>It’s 9:55. Your desk’s SMA algorithm is trading VN30 <Term k="hopdongtuonglai">futures</Term> with 100 million VND. The <Term k="sma">SMA</Term> is the average of the last 2,000 <Term k="tick">ticks</Term>. You open the <Term k="nhatkymay">log</Term> and read the last five lines.</p>
          <div class="board b63-dau">
            <div class="board-head"><h3>logs.log, 09:55</h3><span>From p. 239, with the price steady at 1,038.7</span></div>
            <NhatKy label="Five log lines" cot={['Time', 'SMA before', 'SMA now']} dong={NAM_DONG.map((d) => ({ id: d.id, o: [d.gio, num(d.truoc, 2), num(d.nay, 2)] }))} />
          </div>
          <p>Your colleague says: “New lines keep coming, so the system is fine.” It’s up to you whether to stop the algorithm.</p>
        </div>
      }
      slip={{
        title: 'How many of these five lines can’t be right?',
        options: [
          { id: 'khong', text: 'None, so let the algorithm run' },
          { id: 'mot', text: 'One' },
          { id: 'bon', text: 'Four' },
          { id: 'nam', text: 'All five. If the price doesn’t move, neither can the SMA' },
        ],
        say: (g) => NOI[g],
      }}
      sim={(p) => <TrucMay {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p>The book prints this log to show you how to monitor the algorithm (<Page n="239" />). When you read a log, compare each number with what could actually happen. New lines only tell you that the program is still running. This mistake and the bugs below are all in the <a href="#/dinh-chinh">errata</a>.</p>
          <p>In the book’s code, one function is cut short in print (<Page n="243" />). Another is called with an argument missing, so the program stops at the first signal (<Page n="244–245" />). When an order fills, the code subtracts the filled quantity from the quantity held and takes the absolute value (<Page n="242" />). That only works if every order fills in one go. Avoiding duplicate orders is left to a private library that isn’t printed, so our version has to do it itself.</p>
          <p>From 14:29:50, the program closes any open position with an <Term k="atc">ATC</Term> order (<Page n="245" />). To change a parameter, you edit the config file, save it and restart the <Term k="nhan">kernel</Term> (<Page n="240" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <HienNay k="gio-giao-dich-phai-sinh" />
          <HienNay k="lenh-atc-som" />
        </>
      }
    />
  );
}
