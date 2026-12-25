import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { Bars, NhatKy } from '../../ui/hinh.jsx';
import { ChayBuoc } from '../../ban/ban.jsx';
import { OMa } from '../../py/o-ma.jsx';
import { chayPython } from '../../py/may.js';
import { num, signed } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { CHO, DO, KIEM, LOI_GIAI, LUAT, MAU, NHIEU_LENH, NHIP, SO_LENH, cham, chiCham, docDo, giaThat, lenhCua } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b33.css';

const DOAN = { ca: 'all 100 times', bay: 'about 70 times', bon: 'about 40 times', it: 'fewer than 10 times' };
const NHAC = { ca: 'you guessed all of them', bay: 'you guessed about 70 in 100', bon: 'you guessed about 40 in 100', it: 'you guessed fewer than 10 in 100' };
const LAI = { vang: (b) => signed(b * CHO.vang.buoc, 0), dong: (b) => signed(b * CHO.dong.buoc, 2) }, DON_VI = { vang: 'VND', dong: 'points' };
const X = giaThat('vang', -CHO.vang.duoi);

function MotLenh({ o }) {
  const gia = o.gia.map((p) => giaThat('vang', p)), tran = Math.ceil(Math.max(...gia) / 200) * 200;
  return (
    <figure class="solo">
      <figcaption>Price after each data update. The yellow line is your order price, {num(X)} VND.</figcaption>
      <LineChart height={190} label={`The price falls to a low of ${num(Math.min(...gia))} VND, then rises and ends at ${num(gia[NHIP - 1])} VND.`}
        series={[{ id: 'gia', name: 'price', tone: 'white', points: [[0, CHO.vang.goc], ...gia.map((v, i) => [i + 1, v])] }]} tipX={(v) => <em>Update {num(v)}</em>}
        x={{ min: 0, max: NHIP, ticks: [0, 20, 40], fmt: (v) => num(v), label: 'Data update' }}
        y={{ min: 24_800, max: tran, ticks: Array.from({ length: (tran - 24_800) / 200 + 1 }, (_, i) => 24_800 + i * 200), fmt: (v) => num(v), tip: (v) => `${num(v)} VND` }} refs={[X]} />
    </figure>
  );
}

function BangLuat({ k, cua }) {
  const ds = lenhCua(k), c = cham(ds, LUAT.cham), t = cham(ds, LUAT.that), dv = LAI[k];
  const dong = [{ id: 'cham', o: ['Touch rule', num(c.khop), num(c.ma), num(c.sot), dv(c.lai)] }];
  if (cua) dong.push({ id: 'ban', o: ['Your function', num(cua[0]), num(cua[1]), num(cua[2]), dv(cua[3])] });
  dong.push({ id: 'that', o: ['Real fills', num(t.khop), '', '', dv(t.lai)] });
  return <div class="b33-bang"><NhatKy label={`Fill rules compared on ${num(SO_LENH)} orders, ${CHO[k].ten.toLowerCase()}`} cot={['Rule', 'Fills', 'Phantom', 'Missed', `Profit per fill (${DON_VI[k]})`]} dong={dong} /></div>;
}

function KhopLenh({ guess, play, keep, unlock, unlocked, read }) {
  const p = { lenh: 0, mo: false, dem: false, chang: 1, cho: 'vang', ...play };
  const ds = useMemo(() => lenhCua('vang'), []), chi = useMemo(() => chiCham(ds), [ds]), o = chi[p.lenh];
  const mua = chi.filter((x) => x.that).length, c = cham(ds, LUAT.cham), t = cham(ds, LUAT.that);
  const [dangDo, setDangDo] = useState(false), moDan = useTien(p.mo, 900);
  const dau = useRef(null), kq = useRef(null), ma = useRef(play?.ma ?? MAU);
  const toi = (ref) => setTimeout(() => { ref.current?.focus({ preventScroll: true }); ref.current?.scrollIntoView({ block: 'start' }); }, 0);

  // Once every test passes, run that same function on both markets, 1,000 orders each.
  const xong = async () => {
    setDangDo(true);
    let r = null;
    try { r = docDo((await chayPython({ code: ma.current + DO() })).in); } catch { /* if Python breaks, still open the explanation */ }
    setDangDo(false);
    keep({ dat: true, cua: r ?? undefined });
    unlock();
    toi(kq);
  };

  if (p.chang === 1) return (
    <>
      <div class="lead" ref={dau} tabIndex={-1}>
        {p.dem ? <>
          <h2>Count all {num(SO_LENH)} orders</h2>
          <p>It’s the same order to buy at {num(X)} VND, placed {num(SO_LENH)} times on {num(SO_LENH)} different stretches of prices. The report uses the touch rule: an order counts as filled as soon as the price reaches it. If its turn never really came, that is a phantom fill.</p>
        </> : <>
          <h2>Was this order really filled?</h2>
          <p>Here are four orders where the price dropped to exactly {num(X)} VND and turned back up. Your backtest report says “bought” for all four. Open the <Term k="solenh">order book</Term> at that moment and see whether that’s true.</p>
        </>}
      </div>
      <div class="board">
        <div class="board-head"><h3>Buy at {num(X)} VND</h3><span>A thinly traded stock, simulated data</span></div>
        {!p.dem ? (
          <>
            <div class="controls"><Segments label="Show" value={p.lenh} onChange={(v) => keep({ lenh: v })} options={[0, 1, 2, 3].map((v) => ({ v, ten: `Order ${v + 1}` }))} /></div>
            <MotLenh o={o} />
            {p.mo ? (
              <>
                <figure class="solo">
                  <figcaption>At exactly {num(X)} VND, in lots of 100 shares</figcaption>
                  <Bars label="Queue and traded volume" fmt={(v) => num(v)} tien={moDan} max={CHO.vang.cho} rows={[{ id: 'truoc', ten: 'Waiting ahead of you', v: o.truoc }, { id: 'khop', ten: 'Traded at this price', v: o.taiX }]} />
                </figure>
                <p class="verdict" aria-live="polite"><b>{o.that ? 'Your turn came, so this fill is real.' : `Your turn never came. When the price turned back up, ${num(o.truoc - o.taiX)} lots were still ahead of you.`}</b> Your report says you bought and are now {o.cuoi > 0 ? `up ${num(o.cuoi * CHO.vang.buoc)} VND a share` : o.cuoi < 0 ? `down ${num(-o.cuoi * CHO.vang.buoc)} VND a share` : 'breaking even'}.</p>
                <button type="button" class="btn led solid" onClick={() => { keep({ dem: true }); toi(dau); }}>Count all {num(SO_LENH)} orders</button>
              </>
            ) : <button type="button" class="btn led solid" onClick={() => keep({ mo: true })}>Open the order book</button>}
          </>
        ) : (
          <>
            <div class="stats b33-ba">
              <Stat label="Price only touched" value={`${num(chi.length)} orders`} note={`out of ${num(SO_LENH)} placed`} />
              <Stat label="Really bought" value={`${num(mua)} of them`} note={NHAC[guess]} />
              <Stat label="Phantom fills in the report" value={`${num(c.ma)} orders`} note={`average profit ${num(Math.round(c.laiMa * CHO.vang.buoc))} VND a share`} />
            </div>
            <BangLuat k="vang" />
            <p class="verdict"><b>The phantom fills are the best-looking trades.</b> When the price touches {num(X)} and turns back up, you don’t get the stock. When it keeps falling, you do, and more than half of those trades are losing money. So the report shows an average of {LAI.vang(c.lai)} VND a share, while the real fills average {LAI.vang(t.lai)} VND. Over 60,000 orders the two figures are about 0 and {signed(NHIEU_LENH.that, 0)}.</p>
            <button type="button" class="btn led solid" onClick={() => { keep({ chang: 2 }); toi(dau); }}>Fix the fill function</button>
          </>
        )}
      </div>
      {!unlocked && <p class="fine">The explanation opens once you’ve fixed the fill function.</p>}
      <p class="fine">Profit is the price at update {NHIP} minus the order price, before fees. Simulated prices move at random with no trend. {!p.dem && 'These are simply the first four orders where this happened. Nobody picked them.'} {p.dem && `The simulation assumes 0 to ${num(CHO.vang.cho)} lots ahead of you and 1 to ${CHO.vang.kl} lots per trade.`}</p>
    </>
  );

  const xem = p.cua?.[p.cho];
  return (
    <>
      <div class="lead" ref={dau} tabIndex={-1}>
        <h2>Fix the fill function</h2>
        <p>Right now <code class="b33-ten">fill</code> uses the touch rule, and it only handles buy orders. Press Run to see which tests it fails, then rewrite it to follow three rules:</p>
        <ul class="b33-luat">
          <li>A buy order is filled only when the price goes below the order price. A sell order needs the price to go above it.</li>
          <li>Prices from before the order was placed, or from that same second, don’t count.</li>
          <li>The volume of the <Term k="tick">tick</Term> is the most you can fill.</li>
        </ul>
      </div>
      <OMa khoa="b33-khop" tieuDe="The fill function" mau={MAU} kiem={KIEM} daLuu={play?.ma} luu={(m) => { ma.current = m; keep({ ma: m.slice(0, 8000) }); }} daDat={play?.dat} daTruot={play?.truot} onTruot={(n) => keep({ truot: n })} onDat={xong} loiGiai={LOI_GIAI} cao={16}
        goiY={[
          'At exactly your order price you are still in the queue, and your turn may not come. Once the price is lower than that, everyone waiting at your price has been filled.',
          <>Check the time first: if <code>tick["time"] &lt;= order["placed_at"]</code>, return 0 right away.</>,
          'For a sell order the comparison flips. The market price has to be higher than the order price.',
          <>For a <Term k="khopmotphan">partial fill</Term>, take the smaller of <code>order["remaining"]</code> and <code>tick["volume"]</code>.</>,
        ]} />
      {dangDo && <p class="fine" role="status">Running your function on {num(2 * SO_LENH)} orders…</p>}
      {p.dat && (
        <div class="board" ref={kq} tabIndex={-1}>
          <div class="board-head"><h3>Your function on two markets</h3><span>Simulated, {num(SO_LENH)} buy orders on each</span></div>
          <div class="controls"><Segments label="Market" value={p.cho} onChange={(v) => keep({ cho: v })} options={['vang', 'dong'].map((v) => ({ v, ten: CHO[v].ten }))} /></div>
          <BangLuat k={p.cho} cua={xem} />
          {xem ? (
            <p class="verdict" aria-live="polite">{p.cho === 'vang'
              ? <><b>Phantom fills went from {num(c.ma)} to {num(xem[1])}, at the cost of {num(xem[2])} missed {xem[2] === 1 ? 'fill' : 'fills'}.</b> In a quiet stock every data update is a single trade, so almost nothing stays hidden.</>
              : <><b>{xem[1] === 0 ? 'The phantom fills are gone' : `You still have ${num(xem[1])} phantom ${xem[1] === 1 ? 'fill' : 'fills'}`}, but you missed {num(xem[2])} real {xem[2] === 1 ? 'fill' : 'fills'}.</b> Here {CHO.dong.an} trades happen between two updates. Sometimes the price drops to your order, fills it and climbs back before the data records it. In this market the touch rule lands closer to the truth, because its phantom fills and missed fills cancel out. Your rule makes results look slightly worse than they are, so at least the report won’t make you overconfident.</>}</p>
          ) : <p class="hint">No result yet. Your function raised an error or took too long on the 2,000 orders of 1 contract each. Fix it, then press Run to measure again.</p>}
          <button type="button" class="btn led solid" onClick={read}>See why</button>
        </div>
      )}
      {!unlocked && <p class="fine">The explanation opens when all seven tests pass. If you’re stuck, use the hints. After three failed runs you can also open the solution.</p>}
    </>
  );
}

const MO_DAU = {
  ca: 'You guessed all 100 times, which is exactly the rule your report uses.',
  bay: 'You guessed about 70 times, far more than you would really get.',
  bon: 'You guessed about 40 times, still far more than you would really get.',
  it: 'You were right: fewer than 10 times.',
};

export default function Lesson33() {
  return (
    <LessonShell id={33}
      intro={
        <div class="prose">
          <p>To <Term k="kiemthu">backtest</Term> an algorithm, you need a <Term k="ctckgialap">simulated broker</Term> that fills its orders. The algorithm in this lesson places a <Term k="lenhlo">limit order</Term>: buy a thinly traded stock at exactly 24,900 VND while the price is 25,000. Other people are already waiting to buy at 24,900. On average they add up to about 1,000 <Term k="logiaodich">lots</Term>, and a typical trade is only around 10 lots.</p>
          <p>In the data the price drops to exactly 24,900 VND, then turns back up. The broker’s fill function reports that you bought the stock.</p>
        </div>
      }
      slip={{
        title: 'If this happened 100 times, how often would you really get the stock?',
        options: [
          { id: 'ca', text: 'All 100 times. The price came down to my order' },
          { id: 'bay', text: 'About 70 times' },
          { id: 'bon', text: 'About 40 times' },
          { id: 'it', text: 'Fewer than 10 times' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <KhopLenh {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]} In the simulation the price only touched your order 161 times, and you got the stock once. At the same price, the earliest order is filled first. With just 50 lots ahead of you on average, you’d get about {NHIEU_LENH.choNgan} in 100.</p>
          <p>The book’s example fills a limit order to buy at X once the market price is less than or equal to X (<Page n="111" />). That is the touch rule. The Vietnamese edition says less than X, like your function now. The strict rule misses some <Term k="khopkhongthay">unobservable fills</Term>, which help algorithms using limit orders and hurt those using <Term k="lenhthitruong">market orders</Term> (<Page n="112" />).</p>
          <p>A backtesting module has three parts: a simulated broker, the algorithm’s code and a report (<Page n="110" />). The broker also rejects orders the account can’t pay for. To go live, you swap in a real broker and keep the algorithm’s code. Share one module so that every algorithm is judged the same way (<Page n="111" />).</p>
          <p>Every report needs the <Term k="duongvon">equity curve</Term>, <Term k="mdd">maximum drawdown</Term>, <Term k="sharpe">Sharpe ratio</Term>, longest losing streak and full transaction history (<Page n="110–111" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Now for your own algorithm, the one you’re taking through the nine steps. Run it through the backtest step with the costs you chose in lesson 32. If you haven’t chosen any yet, do it below.</p>
          <ChayBuoc n={4} />
        </>
      }
    />
  );
}
