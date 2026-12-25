import { useMemo, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { money, num, pct, signed } from '../../core/format.js';
import { BOT, chamCap, CO, coGioi, congDon, DAU, DIEM_DONG, GIOI, hoaVon, lenhCuaBot, NHIEU, PHI, SO_BOT, thangNgauNhien, TONG, tuongBot } from './mo-phong.js';
import Canh from './canh.jsx';
import { useTien } from '../../core/nhip.js';
import ND from './noi-dung.js';
import './b18.css';

const mau = (x) => (x > 0.005 ? 'up' : x < -0.005 ? 'down' : 'tc');
const diem = (v) => `${num(v)}\u00a0${v === 1 ? 'point' : 'points'}`;
const DAU_XEM = 5; // bot no. 12: its next 180 trades end close to the group average
const daMo = { xu: false, hiem: false, ba: true, chac: false };

function Bot({ guess, play, keep, unlock, unlocked, read }) {
  const { tha, hd, xem = DAU_XEM, cap = [], co = [] } = play ?? {};
  const T = useMemo(tuongBot, []);
  return (
    <>
      <div class="lead">
        <h2>Can a bot that trades at random win 20 in a row?</h2>
        <p>You’re about to run a thousand bots that enter trades at random. They all follow the same rule: take profit at {BOT.loi} point, cut the loss at {BOT.lo} points, then open the next trade. Prices here move at random too.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Part 1: run 1,000 random bots</h3><span>Simulated prices, moving at random</span></div>
        <div>
          <p>This is the seller’s account statement for the last {DAU} trades, in points, before fees:</p>
          <div class="b18-saoke" role="img" aria-label={`${DAU} trades, each with a profit of ${BOT.loi} point`}>{Array.from({ length: DAU }, (_, i) => <b key={i} class="up">+{BOT.loi}</b>)}</div>
        </div>
        {!tha && <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ tha: true })}>Run 1,000 random bots for {DAU} trades</button></div>}
        {tha && <>
          <figure>
            <figcaption class="hint">Each square is one bot after {DAU} trades. Green bots won all {DAU} and are in profit. Red bots lost at least one and are down overall.</figcaption>
            <div class="b18-tuong" role="img" aria-label={`${T.dep.length} bots won all ${DAU} trades, ${SO_BOT - T.dep.length} bots are losing money`}>{T.bot.map((x) => <i key={x.b} class={x.dau === DAU ? 'up' : 'down'} />)}</div>
          </figure>
          <div class="verdict">
            <p><b>{num(T.dep.length)} of the {num(SO_BOT)} random bots have a statement just as perfect.</b> {daMo[guess] ? 'You guessed right, about one in three.' : `You guessed ${PHIEU_CHU[guess]}.`} The take-profit is close and the stop-loss is far away, so every trade has a {pct(thangNgauNhien(BOT.loi, BOT.lo))} chance of winning. All the seller has to do is pick one of the green bots and show it around.</p>
          </div>
        </>}
      </div>
      {tha && <ChayTiep T={T} hd={hd} xem={xem} keep={keep} />}
      {hd !== undefined && <TimCap cap={cap} keep={keep} />}
      {cap.length >= 3 && <CoTai co={co} keep={keep} unlock={unlock} unlocked={unlocked} read={read} />}
      <p class="fine">Every bot and every pair of levels has a fixed seed, so running them again gives the same results.{hd !== undefined && ' Bot no. 12 comes up first because its next 180 trades end close to the average for the green bots.'} The fee of {num(PHI, 2)} points per round trip is based on 2026 fees for VN30 futures and doesn’t include <Term k="truotgia">slippage</Term>.</p>
    </>
  );
}

function ChayTiep({ T, hd, xem, keep }) {
  const [chon, setChon] = useState(hd ?? 1);
  const bot = T.dep[xem % T.dep.length];
  const chay = hd !== undefined, soHd = hd || 1;
  const thang = useMemo(() => lenhCuaBot(bot.b), [bot.b]);
  const von = useMemo(() => congDon(thang).map((v, i) => [i, (v * soHd * DIEM_DONG) / 1e6]), [thang, soHd]);
  const p = useTien(`${hd}/${xem}`, 900); // vừa cho chạy, hoặc vừa đổi bot, thì đường lãi lỗ đi dần từ lệnh đầu
  const cuoi = von[TONG][1], sau = cuoi - von[DAU][1], thua = thang.filter((w) => !w).length, dauTien = thang.indexOf(false) + 1;
  const lo = Math.min(...von.map((v) => v[1])), b = soHd === 1 ? 5 : 15, hi = Math.max(...von.map((v) => v[1]));
  const min = Math.floor(lo / b) * b, max = Math.max(b, Math.ceil(hi / b) * b), ticks = []; for (let t = min; t <= max; t += b) ticks.push(t);
  return (
    <div class="board b18-viec">
      <div class="board-head"><h3>Part 2: do you keep it running?</h3><span>Bot no. {bot.b}, one of the green ones</span></div>
      <p class="lead-in">You’re looking at the statement of bot no. {bot.b}, which won all {DAU} of its trades. It has {TONG - DAU} more trades to go. How many contracts do you let it trade?</p>
      <div class="controls">
        <Segments label="Contracts per trade" value={hd ?? chon} disabled={chay} options={[{ v: 0, ten: 'Don’t run it' }, { v: 1, ten: '1 contract' }, { v: 3, ten: '3 contracts' }]} onChange={setChon} />
      </div>
      {!chay && <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ hd: chon })}>{chon ? `Run ${TONG - DAU} trades with ${chon} ${chon === 1 ? 'contract' : 'contracts'}` : `Stay out and watch it make ${TONG - DAU} trades`}</button></div>}
      {chay && <>
        <div class="stats">
          <Stat label={hd ? `Result of the next ${TONG - DAU} trades` : 'If you had run 1 contract'} value={money(sau * 1e6)} tone={mau(sau)} note={hd ? `${hd} ${hd === 1 ? 'contract' : 'contracts'} per trade` : 'you stayed out, so you lost nothing'} />
          <Stat label={`Win rate over all ${TONG} trades`} value={pct(1 - thua / TONG, 1)} note={`${thua} ${thua === 1 ? 'loss' : 'losses'}`} />
          <Stat label="First losing trade" value={`no. ${dauTien}`} tone="down" note={`wipes out ${num((BOT.lo + PHI) / (BOT.loi - PHI))} wins`} />
          <Stat label={`All ${num(T.dep.length)} green bots`} value={`${num(T.sauLai)} made money`} note={`over the next ${TONG - DAU} trades`} />
        </div>
        <figure class="solo">
          <figcaption>Running profit and loss of bot no. {bot.b}, in million VND, after fees. The yellow line is break-even.</figcaption>
          <LineChart height={260} label={`Running profit and loss over ${TONG} trades, ending at ${money(cuoi * 1e6)}`} series={[{ id: bot.b, name: 'P&L', tone: mau(cuoi), points: von }]} den={p === 1 ? undefined : TONG * p}
            marks={[{ x: DAU, label: 'the statement ends here' }]} tipX={(v) => <em>After {num(v)} {v === 1 ? 'trade' : 'trades'}</em>}
            x={{ min: 0, max: TONG, ticks: [0, 50, 100, 150, 200], fmt: (v) => num(v), label: 'Trades' }}
            y={{ min, max, ticks, fmt: (v) => num(v), tip: (v) => `${signed(v, 2)} million` }} refs={[0]} />
        </figure>
        <div class="actions"><button type="button" class="btn led" onClick={() => keep({ xem: (xem + 1) % T.dep.length })}>Look at another green bot</button></div>
      </>}
    </div>
  );
}

function TimCap({ cap, keep }) {
  const cuoi = cap[cap.length - 1];
  const [loi, setLoi] = useState(cuoi?.[0] ?? 3), [lo, setLo] = useState(cuoi?.[1] ?? 6);
  const da = cap.some((c) => c[0] === loi && c[1] === lo), con = Math.max(0, 3 - cap.length);
  const caoNhat = cap.length ? Math.max(...cap.map((c) => chamCap(...c).thang)) : 0;
  return (
    <div class="board b18-viec">
      <div class="board-head"><h3>Part 3: set the levels yourself</h3><span>Simulated prices, moving at random</span></div>
      <p class="lead-in">Try to find a take-profit and a stop-loss that make a random bot profitable. Each pair runs for {num(NHIEU)} trades, with a fee of {num(PHI, 2)} points per round trip.</p>
      <div class="two">
        <Slider label="Take-profit" min={1} max={10} value={loi} fmt={diem} onInput={setLoi} />
        <Slider label="Stop-loss" min={1} max={20} value={lo} fmt={diem} onInput={setLo} />
      </div>
      <div class="actions"><button type="button" class={`btn led ${da ? '' : 'solid'}`} disabled={da} onClick={() => keep({ cap: [...cap, [loi, lo]].slice(-60) })}>{da ? 'You’ve tested this pair' : `Test ${loi} and ${diem(lo)}`}</button>
        {con > 0 && <span class="hint">Test at least {con} more {con === 1 ? 'pair' : 'pairs'}.</span>}</div>
      {cap.length > 0 && <NhatKy label="Pairs you’ve tested" cao={cap.length > 7 ? 330 : undefined} cot={['Take-profit', 'Stop-loss', 'Win rate', 'Average per trade']}
        dong={[...cap].reverse().map((c) => { const k = chamCap(...c); return { id: c.join('-'), tone: mau(k.tb), o: [diem(c[0]), diem(c[1]), pct(k.thang, 1), `${signed(k.tb, 2)} points`] }; })} />}
      {con === 0 && <p class="verdict">You can get as high a win rate as you like by setting the take-profit very close and the stop-loss very far away. The highest among the pairs you’ve tried is {pct(caoNhat)}. But look at the last column: every pair loses about {num(PHI, 2)} points per trade, give or take a little randomness. <b>That’s exactly the fee.</b> However many pairs you test, a random bot won’t make money.</p>}
    </div>
  );
}

function CoTai({ co, keep, unlock, unlocked, read }) {
  const [t, setT] = useState(co[co.length - 1] ?? 1);
  const da = co.includes(t);
  const chay = () => { keep({ co: [...co, t] }); if (coGioi(t) > 0) unlock(); };
  return (
    <div class="board b18-viec">
      <div class="board-head"><h3>Part 4: a bot with real skill</h3><span>We assume it gets the direction right {pct(GIOI)} of the time</span></div>
      <p class="lead-in">This bot opens a trade when it sees a certain <Term k="mauhinh">pattern</Term> on the chart. Scalpers who trade this way often put the take-profit and the stop-loss at the same distance (<Page n="54" />), so everything depends on the win rate. The book points to the profit/loss ratio instead, but when the levels are equal, that ratio is always 1 (<a href="#/dinh-chinh">errata</a>). Say the bot really is good and wins {pct(GIOI)} of its trades. How far away do you put the two levels for it to make money?</p>
      <div class="controls"><Segments label="Take-profit and stop-loss, each at" value={t} options={CO.map((v) => ({ v, ten: diem(v) }))} onChange={setT} /></div>
      <div class="actions"><button type="button" class={`btn led ${da ? '' : 'solid'}`} disabled={da} onClick={chay}>{da ? 'You’ve run this level' : `Run the bot at ${diem(t)}`}</button>
        {da && !unlocked && <span class="hint">It still loses. Would the fee hurt less with the levels closer in or farther out?</span>}</div>
      {co.length > 0 && <NhatKy label="Levels you’ve run" cot={['Level', 'Fee as a share of the take-profit', 'Break-even win rate', 'Average per trade']}
        dong={CO.filter((v) => co.includes(v)).map((v) => ({ id: v, tone: mau(coGioi(v)), o: [diem(v), pct(PHI / v), pct(hoaVon(v, v), 1), `${signed(coGioi(v), 2)} points`] }))} />}
      {unlocked && <div class="verdict">
        <p><b>It’s the same bot, but when the levels are too close, the fee eats the whole profit.</b> At 1 point it has to win {pct(hoaVon(1, 1), 1)} of its trades to break even. At 8 points, {pct(hoaVon(8, 8), 1)} is enough. This table assumes the bot is right {pct(GIOI)} of the time at any distance. That may not hold in real life, so you’d have to measure the win rate again at every level.</p>
        <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
      </div>}
    </div>
  );
}

const PHIEU_CHU = { xu: 'about one in a million', hiem: 'about 1%', ba: 'about one in three', chac: 'over 90%' };
export default function Bai18() {
  return (
    <LessonShell id={18}
      intro={
        <div class="prose">
          <p>Someone wants to sell you a <Term k="luotsong">scalping</Term> bot for VN30 futures for 15 million VND. According to the account statement, it won every one of its last 20 trades and made 1 <Term k="diem">point</Term> on each.</p>
          <p>There’s some small print at the bottom of the page: <Term k="chotloi">take-profit</Term> 1 point, <Term k="catlo">stop-loss</Term> 19 points, fee {num(PHI, 2)} points per <Term k="vonggiaodich">round trip</Term>.</p>
          <p>Before you pay, turn the question around. What if this bot knows nothing, and just enters trades at random in a market that also moves at random?</p>
        </div>
      }
      slip={{
        title: 'How likely is a bot that trades at random to win its first 20 trades?',
        options: [
          { id: 'xu', text: 'About one in a million, like getting heads 20 times in a row' },
          { id: 'hiem', text: 'About 1%, rare but it happens now and then' },
          { id: 'ba', text: 'About one in three' },
          { id: 'chac', text: 'Over 90%, almost any bot can do it' },
        ],
        say: (g) => PHIEU_CHU[g],
      }}
      sim={(p) => <Bot {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 'ba' && 'You guessed right. '}
            {g === 'xu' && 'One in a million is right for a coin toss. '}
            {g === 'hiem' && 'The real figure is much higher than 1%. '}
            {g === 'chac' && 'Over 90% is the chance of winning a single trade. '}
            A price that moves at random usually reaches the nearer level first. Here each trade has a 19 ÷ (1 + 19) = 95% chance of winning, and 20 wins in a row come to about 36%.
          </p>
          <p>So anyone can get a high <Term k="tylethang">win rate</Term> by moving the stop-loss far away. The catch is that one losing trade wipes out 34 winning ones. The book warns that a single large loss may erase the profits of hundreds of trades (<Page n="55" />).</p>
          <p>The number to ask for is the <Term k="hoavon">break-even win rate</Term>: (stop-loss + fee) ÷ (take-profit + stop-loss). This bot needs 97.2%, so winning 95% still loses money.</p>
          <p>The book describes three kinds of scalping: placing orders on both sides (lesson 17), trading chart patterns, and buying a solid stock and waiting for it to move. In Vietnam, where fees are high and shares take time to arrive, the last kind often takes profit at 2% (<Page n="54" />).</p>
          <p>Each trade earns so little that costs, liquidity and volatility decide the result. To scalp derivatives you also need a stable <Term k="api">API</Term> and good data (<Page n="55" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>The break-even win rate works for any algorithm. In step 4 you’ll take the fee off every round trip before you look at the win rate.</p>
          <HienNay k="tong-phi-co-phieu-mot-vong" />
          <HienNay k="api-noi-nao-mo" />
        </>
      }
    />
  );
}
