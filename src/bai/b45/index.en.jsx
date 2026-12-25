import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Term, Page, Stat, DataAge, TableView } from '../../ui/bits.jsx';
import { Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { ChayBuoc, useBan } from '../../ban/ban.jsx';
import { EX, DESKS, LOST, desks, kellyInvest, losers, pairReturn, typicalPath, typicalReturn } from '../../sim/kelly.js';
import { maxDrawdown } from '../../core/stats.js';
import Canh from './canh.jsx';
import { useTien } from '../../core/nhip.js';
import ND from './noi-dung.js';
import './b45.css';
import { money, num, pct, signed, signedPct } from '../../core/format.js';

const START = 100e6;
const KELLY = kellyInvest(EX.p, EX.loss, EX.win);
const BOOK = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5];
const times = (L) => `${num(L, Number.isInteger(L) ? 0 : 1)}x`;
const toneOf = (x) => (x > 1.0005 ? 'up' : x < 0.9995 ? 'down' : 'tc');

const thin = (path) => path.filter((_, i) => i % 10 === 0).map((v, i) => [i * 10, v * 100]);
const CURVE = Array.from({ length: 101 }, (_, i) => [i / 20, typicalReturn(i / 20) * 100]);

const DonBay = (p) => <Slider min={0.5} max={5} step={0.1} fmt={times} {...p} />;

// 200 desks, one square each, from the biggest gain to the biggest loss, in the five price board colors.
const BANDS = [
  { id: 'ceil', name: 'Grew 10x or more', test: (x) => x >= 10 },
  { id: 'up', name: 'Made money', test: (x) => x > 1.05 },
  { id: 'tc', name: 'About even (±5%)', test: (x) => x >= LOST },
  { id: 'down', name: 'Lost money', test: (x) => x > 0.1 },
  { id: 'floor', name: 'Lost 90% or more', test: () => true },
];
function Wall({ L, tien }) {
  const cells = useMemo(() => desks(L).slice().sort((a, b) => b - a).map((x) => BANDS.find((b) => b.test(x)).id), [L]);
  const count = (id) => cells.filter((c) => c === id).length;
  return (
    <figure class="wall">
      <figcaption><b>{DESKS} other desks running the same algorithm at {times(L)}</b> Each square is one desk after 3,000 trades. Luck is the only difference between them.</figcaption>
      <div class="wall-grid" role="img" aria-label={BANDS.map((b) => `${b.name}: ${count(b.id)} desks`).join('. ')}>
        {cells.map((c, i) => <i key={i} class={i < tien * DESKS ? c : 'b45-cho'} />)}
      </div>
      <ul class="legend">{BANDS.map((b) => <li key={b.id}><i class={`sw ${b.id}`} /><b>{count(b.id)}</b> {b.name.toLowerCase()}</li>)}</ul>
    </figure>
  );
}

function KellyGame({ guess, play, keep, unlock, unlocked: open, read }) {
  const tries = play?.levels ?? [guess];
  const [L, setL] = useState(tries[tries.length - 1]);
  const found = useRef(null), tien = useTien(tries.length, 900); // vừa thả thanh kéo ở một mức mới thì 3.000 lệnh chạy lại từ đầu
  const path = useMemo(() => typicalPath(L), [L]);
  const ghosts = useMemo(() => tries.filter((t) => t !== L).slice(-4).map((t) => ({ id: `g${t}`, name: times(t), ghost: true, points: thin(typicalPath(t)) })), [tries, L]);
  const end = path[path.length - 1];
  const pair = pairReturn(L);
  const mdd = maxDrawdown(path).mdd;
  const losing = losers(L);
  const best = tries.reduce((a, b) => (typicalReturn(b) > typicalReturn(a) ? b : a));
  const settle = (v) => { if (!tries.includes(v)) keep({ levels: [...tries, v] }); };
  const left = Math.max(0, 4 - tries.length);
  const reveal = () => { unlock(); setTimeout(() => found.current?.focus({ preventScroll: true }), 0); };

  return (
    <>
      <div class="lead">
        <h2>Find the leverage that makes the most money</h2>
        <p>This is a typical desk: exactly 1,500 winning trades and 1,500 losing ones, in mixed order. It’s running at the leverage you just chose. Every time you move the slider and let go, that counts as one try. Look for the level that makes the most money.</p>
        <p>Before each trade, the system resizes the position to match the capital that’s left, so the leverage always stays where you set it.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>100 million VND, 3,000 trades</h3><span>Simulated prices and trades, before fees</span></div>
        <div class="controls"><DonBay id="don-bay" label="Leverage" value={L} onInput={setL} onChange={settle} /></div>
        <div class="stats">
          <Stat label="One win, one loss" value={signedPct(pair, 2)} tone={pair > 0 ? 'up' : 'down'} />
          <Stat label="100 million becomes" value={money(end * START)} tone={toneOf(end)} />
          <Stat label={<Term k="mdd">Max drawdown</Term>} value={`−${pct(mdd, mdd > 0.99 ? 2 : 0)}`} tone="down" note="from the previous peak" />
          <Stat label={`Of ${DESKS} other desks`} value={`${losing} ${losing === 1 ? 'loses' : 'lose'}`} tone={losing > DESKS / 2 ? 'down' : ''} note="down more than 5%" />
        </div>
        <div class="two">
          <figure>
            <figcaption><Term k="duongvon">Equity curve</Term> of the typical desk, in million VND. The yellow line is the starting 100 million.</figcaption>
            <LineChart height={270} label={`Equity curve of the typical desk at ${times(L)} leverage, from 100 million to ${money(end * START)}`}
              series={[...ghosts, { id: 'now', name: `at ${times(L)}`, tone: toneOf(end), points: thin(path) }]} den={tien === 1 ? undefined : tien * 3000}
              tipX={(v) => <em>After {num(v)} trades</em>}
              x={{ min: 0, max: 3000, ticks: [0, 1000, 2000, 3000], fmt: (v) => num(v), label: 'Trades' }}
              y={{ min: 1, max: 100000, log: true, ticks: [1, 10, 100, 1000, 10000, 100000], fmt: (v) => num(v), tip: (v) => `${num(v, v < 10 ? 1 : 0)} million` }}
              refs={[100]} />
          </figure>
          <figure>
            <figcaption>Profit or loss after 3,000 trades at each level of leverage. The yellow line is break-even.</figcaption>
            <LineChart height={270} label={open ? 'Curve of profit by leverage, with its peak near 2.17x and back to zero near 4.35x.' : `Levels of leverage tried so far: ${tries.length}.`}
              series={open ? [{ id: 'k', name: 'after 3,000 trades', tone: 'white', points: CURVE, end: false }] : []}
              tipX={(v) => <em>{num(v, 2)}x leverage</em>}
              dots={[...tries.filter((t) => t !== L).map((t) => ({ x: t, y: typicalReturn(t) * 100, tone: toneOf(1 + typicalReturn(t)) })), { x: L, y: typicalReturn(L) * 100, tone: toneOf(end), big: true }]}
              marks={open ? [{ x: KELLY, label: `Kelly ${num(KELLY, 2)}x` }] : []}
              x={{ min: 0, max: 5.1, ticks: [0, 1, 2, 3, 4, 5], fmt: (v) => num(v), label: 'Leverage' }}
              y={{ min: -150, max: 1400, ticks: [0, 400, 800, 1200], fmt: (v) => `${num(v)}%`, tip: (v) => `${signed(v)}%` }}
              refs={[0]} />
          </figure>
        </div>
        <div class="controls">
          {!open && (left > 0
            ? <p class="hint">Try {left} more {left === 1 ? 'level' : 'levels'} to see the whole curve.{tries.length > 1 && ` Your best so far is ${times(best)}.`}</p>
            : <button type="button" class="btn led solid" onClick={reveal}>Settle on {times(best)} and see the whole curve</button>)}
          {open && <p class="hint" tabIndex={-1} ref={found}>{Math.abs(best - KELLY) < 0.15 ? `You found ${times(best)}, very close to the real peak at ${num(KELLY, 2)}x.` : `The best level you tried was ${times(best)}. The real peak is at ${num(KELLY, 2)}x.`}</p>}
          {open && <button type="button" class="btn led solid" onClick={read}>See why</button>}
        </div>
        <Wall L={L} tien={tien} />
        <TableView title="See the numbers by leverage" head={['Leverage', 'One win, one loss', 'After 3,000 trades', 'Desks down more than 5%, out of 200']}
          rows={(open ? BOOK : [...tries].sort((a, b) => a - b)).map((l) => [times(l), signedPct(pairReturn(l), 2), signedPct(typicalReturn(l), 1), num(losers(l))])} />
      </div>
      <p class="fine">On a real Vietnamese price board, purple marks the <Term k="tranSan">ceiling price</Term> and light blue the floor price. Here those colors are borrowed for the two extremes: desks that grew 10x or more, and desks that lost 90% or more.</p>
      <p class="fine">The simulation lets you trade any fraction of a contract. In real life you can only trade whole ones. With the <Term k="vn30">VN30</Term> at 1,300 points, a single futures contract is worth 130 million VND, so with a small account many levels of leverage are out of reach.</p>
    </>
  );
}

const OPTIONS = [
  { id: 'kelly', L: 2.17, name: 'Full Kelly, 2.17x' },
  { id: 'nua', L: 1.09, name: 'Half Kelly, about 1.1x' },
  { id: 'mot', L: 1, name: 'No leverage, 1x' },
];
function KeepLeverage() {
  const { desk, kq, dat } = useBan();
  // The lesson’s formula, applied to the learner’s own out-of-sample run (step 6).
  const x = desk.toi >= 6 && !(kq.hong && kq.hong <= 6) ? kq.buoc[6].daily.filter((r) => r !== 0) : [];
  const thang = x.filter((r) => r > 0), thua = x.filter((r) => r < 0), tb = (a) => a.reduce((s, r) => s + Math.abs(r), 0) / a.length;
  const cua = thang.length && thua.length ? { p: thang.length / x.length, a: tb(thua), b: tb(thang) } : null, K = cua && kellyInvest(cua.p, cua.a, cua.b);
  // Two standard errors of the win rate: how far luck alone usually moves it over that many days.
  const lech = cua && 2 * Math.sqrt((cua.p * (1 - cua.p)) / x.length), Kthap = cua && kellyInvest(cua.p - lech, cua.a, cua.b);
  return (
    <fieldset class="keep">
      <legend>How much leverage will your desk use?</legend>
      <p>Of these three, full Kelly makes the typical desk the most money and also gives it the deepest drawdown. Many people run at half Kelly, giving up some profit for a smoother ride (this part isn’t in the book).</p>
      {OPTIONS.map((o) => (
        <label key={o.id} class={desk.leverage === o.L ? 'choice on' : 'choice'}>
          <input type="radio" name="giu-don-bay" checked={desk.leverage === o.L} onChange={() => dat('leverage', o.L)} />
          <span><b>{o.name}</b> The typical desk turns 100 million into {money((1 + typicalReturn(o.L)) * START)}, with a maximum drawdown of {pct(maxDrawdown(typicalPath(o.L)).mdd)}.</span>
        </label>
      ))}
      {cua && <p>Here is the lesson’s formula applied to the {num(x.length)} days your desk held a position in step 6. It made money on {pct(cua.p)} of those days. An average winning day earned {pct(cua.b, 2)} and an average losing day cost {pct(cua.a, 2)}. Kelly comes out at {num(K, 1)}x. <b>Don’t use that number.</b> The formula treats every winning day as the same size, and every losing day too, which makes the result too high. Over that many days, luck alone can move the share of winning days by {num(lech * 100)} percentage points, and then Kelly {Kthap > 0 ? `drops to ${num(Kthap, 1)}x` : 'turns negative, which means you shouldn’t put any money in'}. In the derivatives market you can only go up to about 5x anyway, and for the typical desk 5x was already too much.</p>}
      {desk.leverage > 1 && kq.buoc[7] && <p>The {pct(kq.buoc[7].nguong, 1)} stop threshold you locked in at step 7 doesn’t grow with leverage. At {num(desk.leverage, 2)}x, a drop of about {pct(kq.buoc[7].nguong / desk.leverage, 1)} in the algorithm is enough to stop it.</p>}
      <p class="fine">{desk.leverage && <>Saved to your <a href="#/ban">desk log</a>. {desk.toi >= 9 ? 'Step 9 below has been run at this level.' : 'Step 9 below will run at this level.'} </>}The money and drawdowns above belong to the typical desk in this lesson, not to your own algorithm.</p>
    </fieldset>
  );
}

export default function Lesson45() {
  return (
    <LessonShell id={45}
      intro={
        <div class="prose">
          <p>The algorithm in this lesson wins exactly 50% of its <Term k="lenh">trades</Term>. A winning trade makes 2%, and a losing one loses 1.84%. After one win and one loss, your capital is up 0.12%. It’s a small edge, but a real one.</p>
          <p>In the Vietnamese <Term k="phaisinh">derivatives</Term> market you can use up to 5x <Term k="donbay">leverage</Term>. You have 100 million VND, and the algorithm is about to make 3,000 trades.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'How much leverage do you use?',
        initial: 3,
        render: ({ value, onChange, disabled }) => <DonBay id="phieu-don-bay" label="Leverage for all 3,000 trades" value={value} onInput={onChange} disabled={disabled} />,
        say: (g) => `${times(g)} leverage`,
      }}
      sim={(p) => <KellyGame {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => {
        const r = typicalReturn(g);
        return (
          <>
            <p>At {times(g)}, the typical desk turned 100 million into {money((1 + r) * START)}. {Math.abs(g - KELLY) < 0.35 ? 'You were very close to the peak.' : g > KELLY ? 'You went past the peak, taking more risk for less money.' : 'You stopped short of the peak, which is safer but earns less.'}</p>
            <p>In your head, 5x leverage should make 0.12% × 5 = 0.6% on each win-and-loss pair. Yet the book’s table shows an 83.5% loss after 3,000 trades (<Page n="168" />). Multiply it out and you get 1.10 × 0.908 = 0.9988, so each pair loses 0.12%. Double the leverage and your edge doubles, but the drag from mixing wins with losses quadruples.</p>
            <p>The <Term k="kelly">Kelly criterion</Term> tells you where the peak is: win rate divided by the size of a loss, minus loss rate divided by the size of a win. Here that is 50% ÷ 1.84% − 50% ÷ 2% = 2.17 (<Page n="169" />). For a game you win 60% of the time at even odds, it says to bet 20% of your money (<Page n="166" />).</p>
            <p>Kelly needs your exact win rate and the exact size of wins and losses, which investors rarely know (<Page n="167" />). You can only estimate them by <Term k="kiemthu">backtesting</Term>, and a backtest that looks too good will give you too much leverage.</p>
          </>
        );
      }}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Everything above used a typical desk to show the Kelly curve. Now back to the algorithm on your own desk.</p>
          <KeepLeverage />
          <ChayBuoc n={9} />
          <DataAge chuDe="Leverage on the VN30 contract" book="The default leverage for derivatives is 5" page="168"
            now={<>The initial <Term k="kyquy">margin</Term> on a VN30 futures contract is 17% of its value, which in theory allows about 5.9x. If you use all of it, your account sits right at the level where the broker steps in, and brokers may also ask for more margin than that. The source page was last updated on 30 April 2025.</>}
            source="VPBankS user guide" href="https://hdsd.vpbanks.com.vn/phai-sinh/quy-dinh-giao-dich-phai-sinh/quy-dinh-ve-hdtl-chi-so-vn30" seen="23 Dec 2026" />
        </>
      }
    />
  );
}
