import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { GhiBan } from '../../ban/ban.jsx';
import { num, pct, signed } from '../../core/format.js';
import { CACH, CAN, chiaDeu, datHan, GIA, HAN, mua, TROI, VANG_TU } from './mo-phong.js';
import Canh from './canh.jsx';
import { giua, useTien } from '../../core/nhip.js';
import ND from './noi-dung.js';
import './b08.css';

const ty = (x, d = 1) => `${signed(x / 1e9, d)} billion`;
const tone = (x) => (x > 0 ? 'down' : 'up');
const SAY = { gap: 'buy fast and take everything on offer', pov: 'buy 10% of the volume each session', twap: 'buy exactly 250,000 shares each session' };
const CHON = Object.entries(CACH).map(([v, c]) => ({ v, ten: c.ten }));
const cuoi = (x) => x.doi ?? x.cach;
const ten = (x) => (x.doi ? `${CACH[x.cach].ten}, then ${x.doi === 'gap' ? 'rush' : CACH[x.doi].ten} from session 6` : CACH[x.cach].ten);

function MuaLenh({ guess, play, keep }) {
  const cach = play?.cach ?? guess, toi = play?.toi ?? 0, doi = play?.doi ?? null, luot = play?.luot ?? [];
  const kq = useRef(null);
  const chay = useMemo(() => mua(cach, { doi, toi: toi === 0 ? 0 : toi === 5 ? 5 : 400 }), [cach, doi, toi]);
  // Vừa bấm chạy thì hai biểu đồ đi từng phiên. Quyết định ở phiên 6 xong thì đi tiếp từ phiên 5.
  const p = useTien(`${toi}/${luot.length}`, 900), den = p === 1 ? undefined : giua(toi === 99 && cach !== 'gap' ? 5 : 0, chay.phien, p);
  const truoc = useMemo(() => luot.slice(0, toi === 99 ? -1 : undefined).slice(-3).map((x) => ({ x, k: mua(x.cach, { doi: x.doi }) })), [play?.luot, toi]);
  const nhin = () => setTimeout(() => { kq.current?.focus({ preventScroll: true }); kq.current?.scrollIntoView({ block: 'nearest' }); }, 0);
  const xong = (d) => { keep({ cach, toi: 99, doi: d, luot: [...luot, { cach, doi: d }].slice(-20) }); nhin(); };
  const bat = () => { if (cach === 'gap') xong(null); else { keep({ cach, toi: 5, doi: null }); nhin(); } };
  const caoNhat = Math.max(40, ...truoc.map((t) => t.k.dinh * 100), chay.dinh * 100);
  const thieu = ['pov', 'twap'].filter((c) => !luot.some((x) => cuoi(x) === c));
  const Dai = (x) => mua(x.cach, { doi: x.doi });
  return (
    <div class="board">
      <div class="board-head"><h3>Buy 5,000,000 shares, starting from {num(GIA)} VND</h3><span>Simulated market and prices</span></div>
      <div class="controls">
        <Segments label="Method" value={cach} disabled={toi === 5} onChange={(v) => keep({ cach: v, toi: 0, doi: null })} options={CHON} />
        {toi !== 5 && <button type="button" class={`b08-chay btn led ${toi === 0 ? 'solid' : ''}`} onClick={bat}>{toi === 99 ? 'Run this method again from the start' : cach === 'gap' ? 'Run until the order is filled' : 'Run the first 5 sessions'}</button>}
      </div>
      {toi === 5 && (
        <div class="verdict b08-ket" tabIndex={-1} ref={kq}>
          <p><b>On the morning of session 6, liquidity drops by half.</b> From now on the whole market trades only 1,250,000 shares a session. You have {num(chay.da.at(-1)[1], 2)} million shares and still need 3.75 million. Do you stay with your method or switch?</p>
          <div class="actions">
            <button type="button" class="btn led solid" onClick={() => xong(null)}>Stay with it and keep going</button>
            {['pov', 'twap', 'gap'].filter((c) => c !== cach).map((c) => <button key={c} type="button" class="btn led" onClick={() => xong(c)}>{{ pov: 'Switch to POV 10%', twap: 'Switch to TWAP, 250,000 a session', gap: 'Rush the rest' }[c]}</button>)}
          </div>
        </div>
      )}
      {toi === 99 && (
        <div class="verdict b08-ket" tabIndex={-1} ref={kq}>
          <p>{luot.length === 1 && cach === guess && <><b>You chose to {SAY[guess]}{doi ? ', then switched in session 6' : ''}.</b> </>}The order was filled in <b>{chay.phien} sessions</b> at an average of {num(chay.tb)} VND a share. That is <b>{num(chay.them / 1e9, 1)} billion VND</b> more than at the starting price. {
            { gap: cach === 'gap' ? 'You were done before liquidity dropped, but in each session you bought as much as everyone else put together.' : 'The rest was filled very quickly, and that is also when you pushed the price hardest.',
              pov: 'Your buying stayed at 10% of the volume all the way. In return, the market decides when you finish.', twap: 'You finished in 20 sessions as planned, but from session 6 your orders went from 10% to 20% of the volume.' }[cuoi({ cach, doi })]}</p>
          <NhatKy label="Runs so far" cot={['Method', 'Sessions', 'Extra cost', 'Peak % of volume']} dong={luot.slice(-5).map((x, i) => { const k = Dai(x); return { id: i, o: [ten(x), num(k.phien), `${num(k.them / 1e9, 1)} billion`, pct(k.dinh)] }; })} />
          {thieu.length > 0 && <p class="hint">Now run {thieu.map((c) => CACH[c].ten).join(' and ')} to compare. You can change the method at the top of the board.</p>}
        </div>
      )}
      <div class="two">
        <figure>
          <figcaption>Shares bought so far, in millions. The yellow line marks the 5 million you need.{truoc.length > 0 && ' Faint lines are your earlier runs.'}</figcaption>
          <LineChart height={230} label={`${num(chay.da.at(-1)[1], 2)} million shares bought after ${chay.phien} sessions`}
            series={[...truoc.map((t, i) => ({ id: `t${i}`, ghost: true, points: t.k.da })), { id: 'nay', name: 'bought', tone: 'white', points: chay.da }]} den={den}
            tipX={(v) => <em>End of session {num(v)}</em>}
            x={{ min: 0, max: 40, ticks: [0, 10, 20, 30, 40], fmt: (v) => num(v), label: 'Session' }}
            y={{ min: 0, max: 5.4, ticks: [0, 1, 2, 3, 4, 5], fmt: (v) => num(v), tip: (v) => `${num(v, 2)} million` }} refs={[5]} />
        </figure>
        <figure>
          <figcaption>Your buying in each session, as a % of everyone else’s volume. The higher this goes, the more you push the price up yourself.</figcaption>
          <LineChart height={230} label={`At its highest, your buying equals ${num(chay.dinh * 100)}% of everyone else’s volume`}
            series={[...truoc.map((t, i) => ({ id: `t${i}`, ghost: true, points: t.k.ty })), { id: 'nay', name: 'of others’ volume', tone: 'white', points: chay.ty }]} den={den}
            tipX={(v) => <em>Session {num(v)}</em>}
            marks={toi ? [{ x: VANG_TU, label: 'liquidity halves' }] : []}
            x={{ min: 0, max: 40, ticks: [0, 10, 20, 30, 40], fmt: (v) => num(v), label: 'Session' }}
            y={{ min: 0, max: caoNhat * 1.1, ticks: caoNhat > 60 ? [0, 25, 50, 75, 100] : [0, 10, 20, 30, 40], fmt: (v) => `${num(v)}%` }} />
        </figure>
      </div>
    </div>
  );
}

const TRUC = Array.from({ length: 39 }, (_, i) => i + 2);
// Neither drift branch is a profit or a loss, so no green or red: the top one is a rising price, the bottom one a falling price.
const QUAT = [{ id: 'len', name: 'rising price', tone: 'dash', troi: TROI }, { id: 'yen', name: 'flat price', tone: 'white', troi: 0 }, { id: 'xuong', name: 'falling price', tone: 'dash', troi: -TROI }];
function ChonNhip({ play, keep, unlock, unlocked, read }) {
  const ngay = play?.ngay ?? [];
  const [n, setN] = useState(ngay.at(-1) ?? 20);
  const [yen, len, xuong] = [chiaDeu(n, 0), chiaDeu(n, TROI), chiaDeu(n, -TROI)];
  const tim = ngay.some(datHan);
  const thu = (v) => { if (!ngay.includes(v)) keep({ ngay: [...ngay, v].slice(-60) }); if (datHan(v)) unlock(); };
  const daThu = ngay.includes(n);
  return (
    <div class="board">
      <div class="board-head"><h3>How many sessions should you spread it over?</h3><span>Simulated prices, a steady 2.5 million shares a session</span></div>
      <p class="lead-in">When you buy more slowly you push the price less, but it also has more time to move on its own. Your boss sets two limits on the extra cost: 5 billion VND if the price stays flat, and 10 billion if it climbs 0.3% every session. Drag the slider and let go to test a number.</p>
      <div class="controls"><Slider label="Sessions" value={n} min={2} max={40} step={1} fmt={(v) => `${num(v)} sessions`} onInput={setN} onChange={thu} /></div>
      <div class="stats">
        <Stat label="Flat price" value={ty(yen)} tone={tone(yen)} note={yen <= HAN.yen ? 'within the 5 billion limit' : 'over the 5 billion limit'} />
        <Stat label="Rising price" value={ty(len)} tone={tone(len)} note={len <= HAN.len ? 'within the 10 billion limit' : 'over the 10 billion limit'} />
        <Stat label="Falling price" value={ty(xuong)} tone={tone(xuong)} note={xuong < 0 ? 'cheaper than the start' : 'still costs extra'} />
        <Stat label="Shares a session" value={num(CAN / n)} note={`${pct(CAN / n / 2.5e6)} of the volume`} />
      </div>
      <figure class="solo">
        <figcaption>Extra cost compared with the starting price, in billion VND, by number of sessions. Solid line: the price stays flat. Upper dotted line: it climbs 0.3% a session. Lower dotted line: it falls 0.3% a session. The yellow line is zero.</figcaption>
        <LineChart height={280} label={tim ? 'The three lines spread further and further apart: the more sessions you use, the more the result depends on where the price goes.' : `Numbers tested so far: ${ngay.length}`}
          series={tim ? QUAT.map((s) => ({ ...s, points: TRUC.map((d) => [d, chiaDeu(d, s.troi) / 1e9]), end: false })) : []}
          tipX={(v) => <em>Spread over {num(v)} sessions</em>}
          dots={[...new Set([...ngay, n])].flatMap((d) => QUAT.map((s, i) => ({ x: d + i * 1e-6, y: chiaDeu(d, s.troi) / 1e9, tone: s.tone, big: d === n })))}
          x={{ min: 0, max: 41, ticks: [0, 10, 20, 30, 40], fmt: (v) => num(v), label: 'Number of sessions' }}
          y={{ min: -22, max: 30, ticks: [-20, -10, 0, 10, 20, 30], fmt: (v) => num(v), tip: (v) => `${signed(v, 1)} billion` }} refs={[0]} />
      </figure>
      <div class="controls">
        {!tim && <p class="hint">{!daThu ? 'Let go of the slider at a new number to test it.' : yen > HAN.yen ? `${n} sessions is too fast. Even with a flat price you pay over 5 billion extra.` : `${n} sessions is too slow. If the price rises, you go over 10 billion.`} {ngay.length > 0 && `Numbers tested so far: ${ngay.length}.`}</p>}
        {tim && <p class="hint">{ngay.filter(datHan).at(-1)} sessions works. Anything from 7 to 10 sessions stays within both limits. Stretch it to 40 and you could end up 20 billion cheaper or 27 billion more expensive, depending on where the price goes.</p>}
        {unlocked && tim && <button type="button" class="btn led solid" onClick={read}>See why</button>}
      </div>
      {tim && <TableView head={['Sessions', 'Falling price', 'Flat', 'Rising']} rows={[2, 5, 7, 10, 20, 30, 40].map((d) => [num(d), ty(chiaDeu(d, -TROI)), ty(chiaDeu(d, 0)), ty(chiaDeu(d, TROI))])} title="See the numbers by session count" />}
    </div>
  );
}

function ThucThi(p) {
  const luot = p.play?.luot ?? [];
  const du = ['pov', 'twap'].every((c) => luot.some((x) => cuoi(x) === c));
  return (
    <>
      <div class="lead">
        <h2>Work the order your way</h2>
        <p>Your boss has two questions: when will it be done, and how much extra will it cost? Run the method you picked and find out. <Term k="pov">POV</Term> means buying 10% of the volume, and <Term k="twap">TWAP</Term> means an even 250,000 shares a session. Something may come up along the way, and if it does you can switch methods once.</p>
      </div>
      <MuaLenh {...p} />
      {du && (
        <>
          <div class="lead" style={{ marginTop: '34px' }}><h2>So is slower always cheaper?</h2></div>
          <ChonNhip {...p} />
        </>
      )}
      <p class="fine">The extra cost comes from a simple model made for this lesson. The book gives no formula.{p.unlocked && ' In each session you pay a premium of 2% times the square root of your volume divided by everyone else’s, and a small part of that push carries over to the next session. A drift of 0.3% a session isn’t unusual. For a stock that typically moves 2% a session, the price ends up more than about 6% away from where it started roughly half the time after 20 sessions.'}</p>
      {!p.unlocked && <p class="fine">{du ? 'Find a number of sessions that meets both limits to open the explanation.' : 'Run both POV 10% and TWAP to reach the next part.'}</p>}
    </>
  );
}

export default function Lesson08() {
  return (
    <LessonShell id={8}
      intro={
        <div class="prose">
          <p>A fund asks your desk to buy 5,000,000 <Term k="cophieu">shares</Term> of one company. At today’s price of 80,000 VND, that is 400 billion VND. What to buy and how much is already decided. Your job is to place the orders.</p>
          <p>The catch is that only 2,500,000 of these shares <Term k="khoplenh">change hands</Term> in a normal <Term k="phien">trading session</Term>. Your order is as big as two full days of trading by everyone in the market.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'How will you buy them?',
        options: [
          { id: 'gap', text: 'Buy fast: take everything on offer and finish in two sessions' },
          { id: 'pov', text: 'Buy 10% of the volume each session, about 20 sessions' },
          { id: 'twap', text: 'Buy exactly 250,000 shares each session, done in 20' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <ThucThi {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 'gap' && 'Rushing gets it done on time, but in the simulation it cost an extra 8.4 billion VND, about twice what the other methods cost. '}
            {g === 'pov' && 'Your method kept every order small next to the market, and paid for it with time: 35 sessions instead of 20. '}
            {g === 'twap' && 'Your method kept its 20-session deadline, and paid for it with a higher price once liquidity dropped. '}
            On paper, POV 10% and TWAP look identical here: 20 sessions of 250,000 shares. They only split apart when <Term k="thanhkhoan">liquidity</Term> changes.
          </p>
          <p>Whether an order is large depends on liquidity. One million shares is 2% of a normal day for a stock that trades 50 million, and 50% for one that trades 2 million (<Page n="24" />). When a big order shows up, other traders suspect you know something, so they revise their prices (<Page n="25" />). The move caused by your own order is called <Term k="tacdonggia">market impact</Term>.</p>
          <p><Term k="pov">POV</Term> can’t promise a finish date. If liquidity halves from the first day, 20 sessions become 40 (<Page n="26" />). <Term k="twap">TWAP</Term> splits the order evenly over time, and <Term k="vwap">VWAP</Term> splits it by how much usually trades at each time of day. Both follow a schedule with a known end (<Page n="26–27" />).</p>
          <p>Buying slowly means less impact, but the result then depends on where the price goes. For a large fund, the book ranks good execution alongside finding good stocks and managing risk (<Page n="25" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <GhiBan k="cachDat"><p>With small orders, these choices make little difference. In step 8, once real money is involved, your choice will show up in your desk’s <Term k="truotgia">slippage</Term>.</p></GhiBan>
          <HienNay k="lo-chan" />
        </>
      }
    />
  );
}
