import { useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Choices, HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { OMa } from '../../py/o-ma.jsx';
import { chayPython } from '../../py/may.js';
import { num, signed } from '../../core/format.js';
import { giua, useTien } from '../../core/nhip.js';
import { DO, DUNG, GIA, KIEM, LOI_GIAI, MAT, MAU, NHIP, chayBot, docDo, taiKhoan, tomTat } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b56.css';

const GOC = chayBot('goc'), CHI_B = chayBot('b');
const TEN_DONG = { A: 'line A, getting the price', B: 'line B, working out the average', C: 'line C, sending the buy order', D: 'line D, remembering the position' };
const DONG = Object.fromEntries(MAU.split('\n').flatMap((d) => { const m = d.match(/^\s*(.*?)\s+# ([A-D])$/); return m ? [[m[2], m[1]]] : []; }));
const giuChu = (v) => (v === 0 ? '0' : v > 0 ? `long ${v}` : `short ${-v}`);

function PhieuDong({ value, onChange, disabled }) {
  return (
    <>
      <pre class="b56-ma" tabIndex={0} aria-label="The bot’s code">{MAU.trimEnd()}</pre>
      <Choices name="dong-56" legend="Pick a line" value={value} onChange={onChange} disabled={disabled}
        options={['A', 'B', 'C', 'D'].map((d) => ({ id: d, text: <>Line {d}: <code class="b56-code">{DONG[d]}</code></> }))} />
    </>
  );
}

const CHUYEN = {
  1: <><b>Step 1: it buys right away.</b> There is only one price so far, but line B already divides by 20, so the “average” comes out as {num(GOC.tb[0])}. Any price is above that.</>,
  21: <><b>Step 21: it sells.</b> From now on line B adds up 21 prices and still divides by 20. The result is about 5% above the true average and always sits above the price.</>,
  119: <><b>It has done nothing for 98 steps.</b> To buy, it needs the price to beat a number that is 5% too high. From the outside, it looks like a bot waiting patiently for a signal.</>,
  120: <><b>Step 120: the network drops.</b> Line A asks for the price without a timeout, so the bot waits there forever. No error is printed.</>,
  300: <><b>The session is over.</b> The network came back at step {MAT[MAT.length - 1] + 1}, but the bot is still stuck on line A. It sent two orders all day, both based on a number it got wrong.</>,
};

function PhatLai({ toi, keep, guess, dat }) {
  const n = Math.min(toi, 119), xa = toi > 21, gia = toi ? GIA[Math.min(toi, NHIP) - 1] : null;
  const tk = taiKhoan(GOC.lenh)[toi], dau = xa ? 21 : 1;
  const ke = DUNG.find((d) => d > toi), p = useTien(toi, 900), truoc = DUNG[DUNG.indexOf(toi) - 1] ?? dau; // đường chạy tiếp từ chỗ dừng trước
  const day = (ds, het) => ds.slice(dau - 1, het).map((v, i) => [dau + i, v]);
  return (
    <div class="board">
      <div class="board-head"><h3>The bot’s first day</h3><span>Simulated prices, {NHIP} steps</span></div>
      {!dat && (
        <>
          <figure>
            <figcaption>VN30 futures price (solid line) and the average the bot works out (dotted line), in points.</figcaption>
            <LineChart height={220} den={p === 1 ? undefined : giua(truoc, toi, p)} label={toi ? `Step ${toi}: price ${num(gia, 1)}${toi < 120 ? `, the bot’s average ${num(GOC.tb[n - 1], 1)}` : ', the bot has hung'}.` : 'The bot isn’t running yet.'}
              series={toi ? [{ id: 'gia', name: 'price', tone: 'white', points: day(GIA, toi) }, { id: 'tb', name: 'bot’s average', tone: 'dash', points: day(GOC.tb, n) }] : []}
              marks={toi >= 120 ? [{ x: 120, label: 'network drops' }] : []} tipX={(v) => <em>Step {num(v)}</em>}
              x={xa ? { min: 21, max: NHIP, ticks: [21, 100, 200, 300], fmt: (v) => num(v), label: 'Step' } : { min: 0, max: 25, ticks: [0, 5, 10, 15, 20, 25], fmt: (v) => num(v), label: 'Step' }}
              y={xa ? { min: 1840, max: 2030, ticks: [1850, 1900, 1950, 2000], fmt: (v) => num(v), tip: (v) => num(v, 1) } : { min: 0, max: 2100, ticks: [0, 500, 1000, 1500, 2000], fmt: (v) => num(v), tip: (v) => num(v, 1) }} />
          </figure>
          <div class="stats b56-ba">
            <Stat label="Step" value={toi || 'not started'} note={toi >= 120 ? 'hung since step 120' : ''} />
            <Stat label="Bot’s average" value={toi === 0 ? 'none yet' : num(GOC.tb[n - 1])} note={toi ? `the price is ${num(gia)}` : ''} />
            <Stat label="Account holds" value={giuChu(tk)} note={Math.abs(tk) === 1 ? 'contract' : 'contracts'} />
          </div>
        </>
      )}
      {toi > 0 && <p class="verdict" aria-live="polite">{CHUYEN[toi]}</p>}
      {toi >= 1 && toi < NHIP && <p class="hint">{guess === 'B' ? 'You guessed right: line B causes trouble on the very first step.' : `You guessed ${TEN_DONG[guess]}. The first trouble actually comes from line B, right at step 1.`}</p>}
      {ke && <button type="button" class="btn led solid" onClick={() => keep({ toi: ke })}>{toi === 0 ? 'Start the bot' : ke === NHIP ? 'Wait for the close' : `Run to step ${ke}`}</button>}
    </div>
  );
}

function BaBot({ cua, xem, keep, read, kq }) {
  const ban = { lenh: cua ?? [], chet: null };
  const ds = [['goc', 'Original bot', GOC], ['b', 'Only line B fixed', CHI_B], ...(cua ? [['ban', 'Your bot', ban]] : [])].map(([id, ten, x]) => ({ id, ten, chet: x.chet, tk: taiKhoan(x.lenh), ...tomTat(x) }));
  const x = ds.find((d) => d.id === xem) ?? ds[ds.length - 1];
  const LOI = {
    goc: <><b>The original bot is almost harmless.</b> With its average wrong, it makes a single <Term k="vonggiaodich">round trip</Term> and then sits still, so nobody notices the other two bugs.</>,
    b: <><b>Fix just one line and the bot gets more dangerous.</b> Now it really trades. Its buy order at step 71 is rejected, but it records the buy anyway, so its next sell opens a <Term k="vitheban">short position</Term>. When the network drops, the account is {giuChu(ds[1].cuoi)}. Nobody closes that position before the end of the day, and the result is {signed(ds[1].lai, 1)} points. On another day that number could be positive, but only by luck. We ran 3,000 other days of prices, and on about 63% of them the bot hung and left a position open.</>,
    ban: <><b>Your bot got through all {NHIP} steps and always knew what the account held.</b> After fees and <Term k="truotgia">slippage</Term> it ends at {signed(ds[2]?.lai ?? 0, 1)} points. Prices here move at random, so this trading rule has no edge. Over 3,000 other days it loses 15 points a day on average, almost exactly what fees and slippage cost. Code that works doesn’t make the rule profitable.</>,
  };
  return (
    <div class="board" ref={kq} tabIndex={-1}>
      <div class="board-head"><h3>Three bots, one day</h3><span>We built this day to include every kind of trouble</span></div>
      <Segments label="Show the account of" value={x.id} onChange={(v) => keep({ xem: v })} options={ds.map((d) => ({ v: d.id, ten: d.ten }))} />
      <figure>
        <figcaption>Contracts held in the account. The yellow line is 0, and anything below it is a short position.</figcaption>
        <LineChart height={180} label={`${x.ten}: ran for ${x.song} steps, with a final position of ${giuChu(x.cuoi)}.`}
          series={[{ id: 'tk', name: 'contracts', tone: 'white', points: x.tk.flatMap((v, i) => (i && x.tk[i - 1] !== v ? [[i, x.tk[i - 1]], [i, v]] : [[i, v]])) }]}
          refs={[0]} marks={x.chet ? [{ x: x.chet, label: 'bot hangs' }] : []} tipX={(v) => <em>Step {num(v)}</em>}
          x={{ min: 0, max: NHIP, ticks: [0, 100, 200, 300], fmt: (v) => num(v), label: 'Step' }} y={{ min: -1.4, max: 1.6, ticks: [-1, 0, 1], fmt: (v) => signed(v) }} />
      </figure>
      <div class="table-scroll">
        <table class="quote b56-bang">
          <caption class="sr">Three bots compared over the same day</caption>
          <thead><tr><th scope="col">Bot</th><th scope="col">Steps survived</th><th scope="col">Orders rejected</th><th scope="col">Final position</th><th scope="col">Net profit (points)</th></tr></thead>
          <tbody>{ds.map((d) => <tr key={d.id}><th scope="row">{d.ten}</th><td>{num(d.song)}</td><td>{d.tuChoi} of {d.gui}</td><td>{giuChu(d.cuoi)}</td><td>{signed(d.lai, 1)}</td></tr>)}</tbody>
        </table>
      </div>
      <p class="verdict" aria-live="polite">{LOI[x.id]}</p>
      <button type="button" class="btn led solid" onClick={read}>See why</button>
    </div>
  );
}

function SuaBot({ guess, play, keep, unlock, unlocked, read }) {
  const toi = play?.toi ?? 0, dat = play?.dat;
  const [dangDo, setDangDo] = useState(false);
  const kq = useRef(null), ma = useRef(play?.ma ?? MAU);
  // Once every test passes, run that same bot through the whole day to collect its orders.
  const xong = async () => {
    setDangDo(true);
    const r = await chayPython({ code: ma.current + DO });
    setDangDo(false);
    keep({ dat: true, cua: docDo(r.in) ?? undefined, xem: 'b' });
    unlock();
    setTimeout(() => kq.current?.focus({ preventScroll: true }), 0);
  };
  return (
    <>
      <div class="lead">
        <h2>{toi < NHIP ? 'Let the bot run for a day' : 'Fix the bot so it lasts the whole day'}</h2>
        <p>{toi < NHIP ? 'The bot runs on a simulated exchange. During the day the network drops, and at times the exchange is too busy and rejects orders. You’ll go from one key moment to the next.' : 'Keep the trading idea and the two orders as they are. Your job is to get the average right, keep the bot from hanging when the network drops, and stop it from assuming that every order it sends goes through.'}</p>
      </div>
      <PhatLai toi={toi} keep={keep} guess={guess} dat={dat} />
      {toi === NHIP && (
        <>
          <div class="b56-san">
            <h3>The simulated exchange has three functions</h3>
            <dl>
              <div><dt><code>exchange.get_price(timeout=2)</code></dt><dd>Returns the current price. If there’s no price after 2 seconds, it raises <code>TimeoutError</code>. Without <code>timeout</code>, it waits forever.</dd></div>
              <div><dt><code>exchange.send("BUY", 1)</code></dt><dd>Sends an order to buy one contract. Use <code>"SELL"</code> to sell. It returns nothing, even when the order is rejected.</dd></div>
              <div><dt><code>exchange.position()</code></dt><dd>Returns how many contracts the account really holds. −1 means it is <Term k="vitheban">short</Term> one contract.</dd></div>
            </dl>
          </div>
          <OMa khoa="b56-bot" tieuDe="The bot to fix" mau={MAU} kiem={KIEM} daLuu={play?.ma} luu={(m) => { ma.current = m; keep({ ma: m.slice(0, 8000) }); }} daDat={play?.dat} daTruot={play?.truot} onTruot={(n) => keep({ truot: n })} onDat={xong} loiGiai={LOI_GIAI} cao={18}
            goiY={[
              <>Line B goes wrong in two ways. It takes one price too many, and it runs before there are 20 prices. <code>prices[-N:]</code> gives you exactly the last N. If there aren’t enough yet, <code>return</code> early.</>,
              <>On line A, pass a <code>timeout</code>, put the call in a <code>try</code>, catch only <code>TimeoutError</code> and <code>return</code>. The bot is called again on the next step, so you don’t need a waiting loop.</>,
              'Line C doesn’t tell you whether the order went through, yet line D records it as bought. Who really knows what the account holds?',
              <>Drop <code>self.position</code> altogether. Before you decide, call <code>position = self.exchange.position()</code> and use that variable in both <code>if</code> conditions.</>,
            ]} />
        </>
      )}
      {dangDo && <p class="fine" role="status">Running your bot through the whole day again…</p>}
      {dat && <BaBot cua={play.cua} xem={play.xem ?? 'b'} keep={keep} read={read} kq={kq} />}
      {!unlocked && toi === NHIP && <p class="fine">The explanation opens when all five tests pass. If you’re stuck, use the hints. After three failed runs you can also open the solution.</p>}
    </>
  );
}

const MO_DAU = {
  B: 'You were right, the first trouble comes from line B. It had one price and already divided by 20, so the bot bought on the very first step.',
  A: 'You guessed line A. It does make the bot hang, but only when the network drops at step 120. Line B is wrong from the first step.',
  C: 'You guessed line C. It only does what the condition above it says, and that condition is wrong from the first step because of line B.',
  D: 'You guessed line D. It’s the most dangerous bug of the three, but it only shows when an order is rejected. Line B is wrong from the first step.',
};

export default function Bai56() {
  return (
    <LessonShell id={56}
      intro={
        <div class="prose">
          <p>You already know Python well, so we can skip the question of which language to learn. Here is an eighteen-line bot that an intern has just sent you. The plan is to run it with real money this afternoon.</p>
          <p>On every step, the function <code class="b56-code">step</code> is called once and gets one price. If the price is above the average of the last 20 prices, the bot buys one contract. If it’s below, the bot sells that contract. In a trial run Python reports no errors.</p>
        </div>
      }
      slip={{
        title: 'Once you start the bot, which line causes trouble first?',
        render: (p) => <PhieuDong {...p} />,
        say: (g) => TEN_DONG[g],
      }}
      sim={(p) => <SuaBot {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p>The bot has three bugs, and Python says nothing because the syntax is fine. The author just never asked: what if there aren’t enough prices yet, the network drops or an order is rejected? Asking questions like these until it becomes a habit is how you build a programming mindset. For the book, that mindset is the most important part of learning to code, more than the choice of language, and it takes time (<Page n="211" />).</p>
          <p>Sites that teach coding in the browser make it easy to start, but they don’t show you how a program works in a real computer system (<Page n="213" />). The editor you just used has the same limit, because our exchange only has two kinds of trouble. A real one also gives you <Term k="khopmotphan">partial fills</Term>, late replies and duplicate orders.</p>
          <p>Classroom, online course or self-study can all work if you have a clear goal. The book’s example is having a simple Python program of your own within six months, alongside a full-time job (<Page n="212–214" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Keep the bot you just fixed. It waits for enough data, uses a timeout, and asks the account before it sends an order. You’ll need the same average again in lesson 61, where the book’s formula on <Page n="231" /> adds up exactly N prices, just like your corrected line B.</p>
          <HienNay k="thu-vien-python" />
          <HienNay k="hoc-cs50" />
          <HienNay k="hoc-codeschool" />
        </>
      }
    />
  );
}
