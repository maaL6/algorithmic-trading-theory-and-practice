import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { HIEN_NAY } from '../../data/hien-nay.js';
import { num, pct, signed } from '../../core/format.js';
import { CACH, DAO_DONG, MUON, NGAY, PD, PHAN, PHI, SO_NGAY, haoPhi, nhieuNgay, thuPham } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b42.css';

const trieu = (x, d = 1) => `${num(x / 1e6, Math.abs(x / 1e6 - Math.round(x / 1e6)) < 0.05 ? 0 : d)} million VND`;
const doi = (x) => (Math.abs(x) < 1 ? '0' : `${signed(x / 1e6, 1)} million`);
const TEN = { ngay: 'Buy right away', cho: 'Limit at 60,000', thieu: 'Wait 5 min, don’t chase', du: 'Wait 5 min, buy it all' };
const TP = { delay: 'Delay cost', trading: 'Transaction cost', opportunity: 'Opportunity cost', fee: 'Fees and taxes' };
const KHOA = { delay: 'hpcham', trading: 'hpgd', opportunity: 'hpcohoi' };
const CAN = 4;

function NhatKyLenh({ r, n, cach }) {
  const dong = [{ id: 'qd', o: ['9:15', { ngay: 'Decide and send the order', cho: 'Decide, place a limit order' }[cach] ?? 'Decide to buy', num(MUON), num(PD)] }];
  if (r.arrive !== PD || cach === 'thieu' || cach === 'du') dong.push({ id: 'gui', o: ['9:20', 'Send the order', num(MUON), num(r.arrive)] });
  r.fills.forEach((f, i) => dong.push({ id: `k${i}`, o: ['', cach === 'cho' ? 'Filled when the price dips below 60,000' : `Fill ${i + 1}`, num(f.qty), num(f.price)] }));
  if (r.kl < MUON) dong.push({ id: 'hut', tone: 'mo', o: ['', 'Never bought', num(MUON - r.kl), ''] });
  dong.push({ id: 'cuoi', tone: 'tc', o: ['14:45', 'Price at the end of the session', '', num(n.cuoi)] });
  return <NhatKy label="Order log" cot={['Time', 'Event', 'Shares', 'Price']} dong={dong} />;
}

const cach2 = (k, r, n) => ({
  delay: r.kl ? `${num(r.kl)} × (${num(r.arrive)} − ${num(PD)})` : 'no shares bought',
  trading: r.kl ? `${num(r.tien)} − ${num(r.kl)} × ${num(r.arrive)}` : 'no shares bought',
  opportunity: `(${num(MUON)} − ${num(r.kl)}) × (${num(n.cuoi)} − ${num(PD)})`,
  fee: `${num(r.kl)} × ${num(PHI)}`,
})[k];
const MAX = 8e6;
function BonThuPham({ r, n }) {
  return (
    <ul class="b42-tp" aria-label="The four parts of the implementation shortfall">
      {PHAN.map((k) => {
        const v = r[k], w = `${(Math.min(MAX, Math.abs(v)) / MAX) * 100}%`;
        return (
          <li key={k}>
            <span class="b42-ten">{KHOA[k] ? <Term k={KHOA[k]}>{TP[k]}</Term> : TP[k]}<small>{cach2(k, r, n)}</small></span>
            <span class="b42-thanh" aria-hidden="true"><i class={v < 0 ? 'up' : 'down'} style={{ width: w }} /></span>
            <b class={v > 0 ? 'down' : v < 0 ? 'up' : ''}>{doi(v)}</b>
          </li>
        );
      })}
    </ul>
  );
}

function MuaVIC({ guess, play, keep, unlock, unlocked, read }) {
  const p = { cach: guess, ngay: 'len', xem: [], xemTh: [], ...play };
  const n = NGAY[p.ngay], r = haoPhi(p.cach, n), kq = useRef(null), sau = useRef(null);
  const nho = `${p.cach}-${p.ngay}`, xem = p.xem.includes(nho) ? p.xem : [...p.xem, nho];
  const nghi = (k) => { keep({ nghi: k, cach: guess, ngay: 'len', xem }); setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };
  const sang = (o) => { const m = { ...p, ...o }, k = `${m.cach}-${m.ngay}`; keep({ ...o, xem: [...new Set([...xem, k])] }); };
  const du = p.xem.length >= CAN && p.xem.some((k) => k.endsWith('xuong'));
  const chay = (th) => {
    const x = [...new Set([...p.xemTh, th])]; keep({ th, xemTh: x });
    if (x.includes('khong') && x.includes('chay')) unlock();
    if (!p.th) setTimeout(() => sau.current?.focus({ preventScroll: true }), 0);
  };
  const to = thuPham(r);

  return (
    <>
      <div class="lead">
        <h2>Where did the money go?</h2>
        <p>Your order goes out the way you guessed, and the price rises that day. In theory, buying 10,000 <Term k="cophieu">shares</Term> at 60,000 and ending the session at 60,800 makes 8 million VND. The profit that shows up in your account is smaller.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>{TEN[p.cach]}</h3><span>{p.ngay === 'len' ? (p.cach === 'thieu' ? 'Exactly the book’s VIC example' : 'Prices from the book’s VIC example, simulated fills') : 'A falling day, simulated'}</span></div>
        {p.nghi && (
          <div class="controls b42-chon">
            <Segments label="How you place the order" value={p.cach} onChange={(cach) => sang({ cach })} options={CACH.map((v) => ({ v, ten: TEN[v] }))} />
            <Segments label="That day the price" value={p.ngay} onChange={(ngay) => sang({ ngay })} options={[{ v: 'len', ten: 'Rises 800 VND' }, { v: 'xuong', ten: 'Falls 800 VND' }]} />
          </div>
        )}
        <NhatKyLenh r={r} n={n} cach={p.cach} />
        {p.ngay === 'len' && <p class="hint">The last row of the book’s table is called “Close position” (<Page n="153" />), but nobody has sold anything here. It is just the price at the end of the session (see the <a href="#/dinh-chinh">errata</a>).</p>}
        {!p.nghi ? (
          <div class="chon-nhanh">
            <p><b><Term k="laigiay">Paper profit</Term> is {trieu(r.giay)}, but your account made {r.that === 0 ? 'nothing' : `only ${trieu(r.that)}`}.</b> What do you think took the biggest share?</p>
            <div class="actions">
              <button type="button" class="btn led" onClick={() => nghi('delay')}>The price moved before I ordered</button>
              <button type="button" class="btn led" onClick={() => nghi('trading')}>Fills at higher and higher prices</button>
              <button type="button" class="btn led" onClick={() => nghi('opportunity')}>Shares that were never bought</button>
              <button type="button" class="btn led" onClick={() => nghi('fee')}>Fees and taxes</button>
            </div>
          </div>
        ) : (
          <>
            <div class="stats b42-ba" tabIndex={-1} ref={kq}>
              <Stat label={<Term k="laigiay">Paper profit</Term>} value={doi(r.giay)} tone={r.giay > 0 ? 'up' : 'down'} note="every share, exactly at 60,000, no fees" />
              <Stat label="Actual profit" value={doi(r.that)} tone={r.that > 0 ? 'up' : r.that < 0 ? 'down' : ''} note={`${num(r.kl)} shares, after fees`} />
              <Stat label={<Term k="haophi">Implementation shortfall</Term>} value={doi(r.total)} tone={r.total > 0 ? 'down' : 'up'} note="paper profit minus actual profit" />
            </div>
            <BonThuPham r={r} n={n} />
            <p class="verdict" aria-live="polite">
              {nho === `${guess}-len` && <><b>{p.nghi === to ? `You guessed right: the biggest part is ${TP[to].toLowerCase()}.` : `You guessed ${TP[p.nghi].toLowerCase()}, but the biggest part is ${TP[to].toLowerCase()}.`}</b> </>}
              <LoiBan cach={p.cach} ngay={p.ngay} r={r} />
            </p>
            {!du && <p class="hint">Change how you place the order, and change the direction of the price too. After {CAN} different cases, with at least one falling day, you can move on to many days. You have seen {p.xem.length} so far.</p>}
            {du && !p.th && <button type="button" class="btn led solid" onClick={() => chay('khong')}>Run all four methods over {num(SO_NGAY)} days</button>}
          </>
        )}
      </div>
      {p.th && (
        <div class="board b42-ke">
          <div class="board-head"><h3 tabIndex={-1} ref={sau}>Implementation shortfall over {num(SO_NGAY)} days</h3><span>Simulated</span></div>
          <div class="controls"><Segments label="After a buy signal, the price usually…" value={p.th} onChange={chay} options={[{ v: 'khong', ten: 'Moves randomly' }, { v: 'nhich', ten: 'Drifts up' }, { v: 'chay', ten: 'Jumps at once' }]} /></div>
          <BangNgay th={p.th} guess={guess} />
          {unlocked ? <button type="button" class="btn led solid" onClick={read}>See why</button> : <p class="hint">Look at “Jumps at once” too, to open the explanation.</p>}
        </div>
      )}
      {!p.th && <p class="fine">On the rising day, the 9:15, 9:20 and closing prices and the size of the first four fills come from the book’s example (<Page n="153–154" />). The book buys at 9:20, so if you buy at 9:15, each fill is 100 VND cheaper than in its table. The two highest price levels and the whole falling day were added for this lesson.</p>}
    </>
  );
}

function LoiBan({ cach, ngay, r }) {
  if (ngay === 'len') return {
    ngay: <>You didn’t wait, so there is no delay cost. But to get all 10,000 shares at once, you had to buy your way up through six price levels.</>,
    cho: <>The price took off and never came back below 60,000, so your limit order didn’t get a single share. You paid no fees, and you also missed the entire 8 million profit.</>,
    thieu: <>Transaction cost, opportunity cost and fees are about the same size, and delay cost is half of that. They add up to {trieu(r.total)}, exactly the book’s figure. You refused to pay more than 60,500, which kept your fill price down but left you 2,000 shares short.</>,
    du: <>Waiting five minutes made all 10,000 shares 100 VND more expensive, and you still had to buy up through six price levels, just as if you had bought right away.</>,
  }[cach];
  return {
    ngay: <>The shortfall is exactly the same as on the rising day. Buying right away always costs this much, wherever the price goes afterwards.</>,
    cho: <>The price dipped below 60,000, so your limit order filled completely, at exactly the price you wanted. The shortfall is low, but you now hold all 10,000 shares on the day the price fell, and the account is down {trieu(-r.that)}.</>,
    thieu: <>Two parts are negative: by sending the order late you bought cheaper, and by buying less you lost less. The same method cost 5.7 million VND on the rising day and only {trieu(r.total)} today.</>,
    du: <>This time the 5-minute wait saved you {trieu(-r.delay)}. Buying up through six price levels costs the same as on the rising day.</>,
  }[cach];
}

const HI = 22e6, vt = (x) => `${Math.max(0, Math.min(100, (x / HI) * 100))}%`;
function BangNgay({ th, guess }) {
  const tk = useMemo(() => nhieuNgay(th), [th]);
  return (
    <>
      <p class="hint">The gray band covers 9 days out of 10 and the white dot is the average, in millions of VND. The further right, the more it cost. We assume the price moves by around {num(DAO_DONG)} VND a day, and that a <Term k="lenhlo">limit order</Term> fills completely once the price drops below 60,000.</p>
      <ul class="b42-dai">
        {CACH.map((k) => { const x = tk[k]; return (
          <li key={k}>
            <span>{TEN[k]}{k === guess && <small>your guess</small>}</span>
            <span class="b42-ray" role="img" aria-label={`${TEN[k]}: ${trieu(x.tb)} on average, 9 days out of 10 between ${trieu(x.thap)} and ${trieu(x.cao)}`}><i style={{ left: vt(x.thap), width: `max(3px, calc(${vt(x.cao)} - ${vt(x.thap)}))` }} /><b style={{ left: vt(x.tb) }} /></span>
            <span class="b42-so"><b>{num(x.tb / 1e6, 1)}</b><small>{x.cao - x.thap < 1 ? 'the same every day' : `${num(x.thap / 1e6, 1)} to ${num(x.cao / 1e6, 1)}`}</small></span>
          </li>
        ); })}
      </ul>
      <p class="verdict" aria-live="polite">{{
        khong: <>When the signal predicts nothing, the limit order is the cheapest. On {pct(tk.khop)} of days the price drops below 60,000 at some point, and you never have to buy at the higher levels. But a signal like that isn’t worth trading on in the first place.</>,
        nhich: <>When the price drifts up by 600 VND over the day, the limit order is still cheaper, but it’s a gamble: on the days it doesn’t fill, you miss the whole rise. Buying right away costs only about {trieu(tk.ngay.tb - tk.cho.tb)} more, and it costs the same every day.</>,
        chay: <>When the price rises 500 VND within the first five minutes, buying right away is the cheapest. Waiting five minutes and then buying it all costs twice as much, and the limit order fills on only {pct(tk.khop)} of days. The days you miss are the ones when the price climbs the most, by {num(tk.lo)} VND on average by the end of the session.</>,
      }[th]}</p>
    </>
  );
}

const PHI_MUA = HIEN_NAY['phi-moi-gioi-co-phieu'].so;

export default function Lesson42() {
  const s = haoPhi('thieu', NGAY.len), moi = s.tien * PHI_MUA;
  return (
    <LessonShell id={42}
      intro={
        <div class="prose">
          <p>At 9:15 the algorithm in this lesson tells you to buy 10,000 shares of VIC. In the book’s example the price at that moment is 60,000 VND, so the order is worth about 600 million VND. Fees and taxes come to 200 VND for every share you buy.</p>
          <p>The sellers in the <Term k="solenh">order book</Term> are lined up by price: 3,000 shares at 60,100, then 2,000 at 60,200, and so on upward. You don’t know yet where the price will end the day.</p>
        </div>
      }
      slip={{
        title: 'Compared with the 60,000 you see right now, which order costs you the least?',
        options: [
          { id: 'ngay', text: 'Buy at 9:15 and pay whatever it takes to get every share' },
          { id: 'cho', text: 'Place a limit order at exactly 60,000 and pay nothing extra' },
          { id: 'thieu', text: 'Watch for 5 minutes, then buy, but stop if the price gets too high' },
          { id: 'du', text: 'Watch for 5 minutes, then pay whatever it takes to get every share' },
        ],
        say: (g) => ({ ngay: 'buy every share right away', cho: 'limit order at 60,000', thieu: 'wait 5 minutes, don’t chase', du: 'wait 5 minutes, buy every share' })[g],
      }}
      sim={(p) => <MuaVIC {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{{
            ngay: 'On the rising day, buying right away cost 4.8 million VND, the least of the four. On the falling day it cost the most.',
            cho: 'A limit order looks free, but on the rising day it cost 8 million VND, the most of the four.',
            thieu: 'On the rising day your method cost 5.7 million VND, just like the book’s example. On the falling day it cost only 0.9 million.',
            du: 'On the rising day, waiting and then buying every share cost 5.8 million VND, 1 million more than buying right away.',
          }[g]} No method is the cheapest every day. The faster the price runs up after a buy signal, the more it costs to wait.</p>
          <p><Term k="haophi">Implementation shortfall</Term> is your paper profit minus your actual profit (<Page n="151" />). In the book’s example, the 5.7 million is 0.8 million of delay cost, 1.7 million of transaction cost, 1.6 million of opportunity cost and 1.6 million of fees and taxes (<Page n="154" />). It’s split up like this because each part needs a different fix.</p>
          <p>To cut delay cost, send the order sooner after you decide. An automated system can do it in under 60 milliseconds. For a large order in a stock with low <Term k="thanhkhoan">liquidity</Term>, slice it with <Term k="vwap">VWAP</Term> or <Term k="twap">TWAP</Term> to cut transaction cost (<Page n="155" />).</p>
          <p>The shortfall can also be negative, for example when your order is late and the price drops in the meantime (<Page n="155" />). One such day is just luck. Add up each part over many orders, and you’ll see what to fix.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Here is the book’s example again with today’s rates. The fee for buying is {pct(PHI_MUA, 2)}, and buyers pay no tax. Fees come to {trieu(moi, 2)} instead of {trieu(s.fee)}, which brings the implementation shortfall down to {trieu(s.total - s.fee + moi)}. The other three parts stay the same.</p>
          <HienNay k="phi-moi-gioi-co-phieu" />
          <HienNay k="thue-ban-co-phieu" />
        </>
      }
    />
  );
}
