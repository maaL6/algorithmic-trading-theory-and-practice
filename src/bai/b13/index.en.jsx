import { useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { Bars } from '../../ui/hinh.jsx';
import { num, pct, signed, signedPct } from '../../core/format.js';
import { BETA, chanBan, chanMua, haiNam, HD, SEED, soCan, SO_LAN, THANG, thangXau, tienCoc, tong } from './mo-phong.js';
import Canh from './canh.jsx';
import { useTien } from '../../core/nhip.js';
import ND from './noi-dung.js';
import './b13.css';

const tr = (x) => `${signed(x)} million`;
const mau = (x) => (x > 0.5 ? 'up' : x < -0.5 ? 'down' : 'tc');
const pc = (x) => signedPct(x, Number.isInteger(Math.round(x * 1000) / 10) ? 0 : 1);
const DOAN = { mat40: 'a loss of 40 million', hoa: 'roughly breaking even', lai10: 'a gain of 10 million', lai50: 'a gain of 50 million' };

// Profit and loss of each leg and of the whole position, by market move.
function HaiChan({ r, hon, beta, n, rieng }) {
  const x = [-15, 15], duong = (f) => x.map((v) => [v, f(v / 100)]);
  const t = tong(r, hon, beta, n);
  return (
    <figure class="solo">
      <figcaption>Profit or loss at each market move, in million VND. The white line is {rieng ? 'the long leg (the stock basket) and the dotted gray line is the short leg (the futures)' : 'the basket with no short leg'}. The colored line is the total. The yellow line is break-even.</figcaption>
      <LineChart height={240} label={`Total ${tr(t)} with the market at ${pc(r)}. At −15% it is ${tr(tong(-0.15, hon, beta, n))}, at +15% it is ${tr(tong(0.15, hon, beta, n))}.`}
        series={[{ id: 't', name: 'total', tone: t > 0 ? 'up' : 'down', points: Array.from({ length: 31 }, (_, i) => [i - 15, tong((i - 15) / 100, hon, beta, n)]), end: false },
          { id: 'm', name: rieng ? 'long leg' : 'basket only', tone: 'white', points: duong((v) => chanMua(v, hon, beta)), end: false },
          ...(rieng ? [{ id: 'b', name: 'short leg', tone: 'dash', points: duong((v) => chanBan(v, n)), end: false }] : [])]}
        tipX={(v) => <em>Market {signed(v)}%</em>} dots={[{ x: r * 100, y: t, tone: mau(t), big: true }]}
        x={{ min: -15, max: 15, ticks: [-15, 0, 15], fmt: (v) => `${signed(v)}%`, label: 'Market' }}
        y={{ min: -120, max: 120, ticks: [-100, -50, 0, 50, 100], fmt: (v) => num(v), tip: tr }} refs={[0]} />
    </figure>
  );
}

function Ca1({ guess, xong, keep }) {
  const [r, setR] = useState(-0.1), [hon, setHon] = useState(0.02);
  const m = chanMua(r, hon), b = chanBan(r, HD), t = m + b;
  const thu = (f, set) => (v) => { set(v / 100); if (f(v / 100) < -0.5 && !xong) keep({ lo: true }); };
  return (
    <section class="board">
      <div class="board-head"><h3>Part 1: 500 million in stocks, {HD} contracts short</h3><span>Before taxes and fees</span></div>
      <p class="lead-in">In the situation above, the basket loses {num(-chanMua(-0.1, 0.02))} million and the futures make {num(chanBan(-0.1, HD))} million, so <b>in total you make {num(tong(-0.1, 0.02, 1, HD))} million.</b> Your guess was {DOAN[guess]}. Traders call the stocks you bought the long <Term k="chanlenh">leg</Term>, and the futures you sold the short leg.</p>
      <p class="lead-in"><b>Your job is to move the two sliders until the total is a loss.</b> Try the market slider first.</p>
      <div class="controls">
        <Slider label="Whole market (VN30)" min={-15} max={15} value={Math.round(r * 100)} onInput={thu((v) => tong(v, hon, 1, HD), setR)} fmt={(v) => `${signed(v)}%`} />
        <Slider label="Basket compared with the market" min={-5} max={5} value={Math.round(hon * 100)} onInput={thu((v) => tong(r, v, 1, HD), setHon)} fmt={(v) => `${signed(v)} pts`} />
      </div>
      <div class="stats">
        <Stat label="Your basket" value={pc(r + hon)} tone={mau((r + hon) * 100)} note={`market ${pc(r)}`} />
        <Stat label="Long leg" value={tr(m)} tone={mau(m)} note="500 million in stocks" />
        <Stat label="Short leg" value={tr(b)} tone={mau(b)} note={`${HD} VN30 contracts`} />
        <Stat label="Total" value={tr(t)} tone={mau(t)} />
      </div>
      <HaiChan r={r} hon={hon} beta={1} n={HD} rieng />
      {xong ? <p class="verdict"><b>Only the second slider could make you lose.</b> Move the market up or down 15% and the total stays where it is. But when the basket does 2 percentage points worse than the market, you lose 10 million, whether the market is rising or falling. The short leg means you no longer have to predict the market. Picking the right stocks is still up to you.</p>
        : <p class="hint">Part 2 opens once the total is a loss.</p>}
      <TableView title="See the two scenarios from the book" head={['', 'Market +10%, basket +12%', 'Market −10%, basket −8%']}
        rows={[['Long leg: buy the basket', tr(chanMua(0.1, 0.02)), tr(chanMua(-0.1, 0.02))], [`Short leg: sell ${HD} contracts`, tr(chanBan(0.1, HD)), tr(chanBan(-0.1, HD))], ['Total', tr(tong(0.1, 0.02, 1, HD)), tr(tong(-0.1, 0.02, 1, HD))]]} />
    </section>
  );
}

function Ca2({ chot, keep }) {
  const [n, setN] = useState(chot ?? HD);
  const a = tong(-0.1, 0.02, BETA, n), b = tong(0.1, 0.02, BETA, n), can = soCan(BETA), xong = chot !== undefined;
  const co = haiNam(SEED, chot ?? 0), khong = haiNam(SEED, 0), p = useTien(chot, 900);
  return (
    <section class="board">
      <div class="board-head"><h3>Part 2: a basket that moves more than the market</h3><span>Beta {num(BETA, 1)}, still 2 points ahead</span></div>
      <p class="lead-in">You go back over past prices and find that these five stocks together have a <Term k="beta">beta</Term> of {num(BETA, 1)}. When the market falls 10%, that alone takes the basket down 13%, and your stock picking adds back 2 points. With just {HD} contracts sold, your result rises and falls with the market again. <b>How many contracts would make the colored line flat?</b></p>
      <div class="controls"><Slider label="Contracts to sell" min={0} max={10} value={n} onInput={setN} disabled={xong} fmt={(v) => `${v} ${v === 1 ? 'contract' : 'contracts'}`} /></div>
      <div class="stats b13-ba">
        <Stat label="Market −10%" value={tr(a)} tone={mau(a)} />
        <Stat label="Market +10%" value={tr(b)} tone={mau(b)} />
        <Stat label="Gap between the two" value={`${num(Math.abs(a - b))} million`} note="the smaller, the more market-neutral" />
      </div>
      <HaiChan r={-0.1} hon={0.02} beta={BETA} n={n} />
      {!xong ? <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ n })}>Lock in {n} {n === 1 ? 'contract' : 'contracts'} and run {THANG} months</button></div> : (
        <div class="verdict">
          <p><b>{chot === 6 || chot === 7 ? `Selling ${chot} contracts is as close as you can get.` : `With ${chot} ${chot === 1 ? 'contract' : 'contracts'} sold, the two scenarios are still ${num(Math.abs(a - b))} million apart.`}</b> One contract is worth 100 million, so a perfect balance would take {num(BETA, 1)} × 500 ÷ 100 = {num(can, 1)} contracts, and you can’t sell half a contract. Selling 6 or 7 leaves a gap of 10 million either way, just in opposite directions.</p>
          <figure class="solo">
            <figcaption>Running total over {THANG} simulated months, in million VND. The colored line has {chot} {chot === 1 ? 'contract' : 'contracts'} sold. The dotted gray line is the same basket with no short leg.</figcaption>
            <LineChart height={220} label={`After ${THANG} months, ${tr(co.cong[THANG])} with the short leg, ${tr(khong.cong[THANG])} without it`} tipX={(v) => <em>After {v} {v === 1 ? 'month' : 'months'}</em>}
              series={[{ id: 'c', name: 'with short leg', tone: co.cong[THANG] > 0 ? 'up' : 'down', points: co.cong.map((v, i) => [i, v]) }, { id: 'k', name: 'basket only', tone: 'dash', points: khong.cong.map((v, i) => [i, v]) }]} den={p === 1 ? undefined : p * THANG}
              x={{ min: 0, max: THANG, ticks: [0, 6, 12, 18, 24], fmt: num, label: 'Month' }} y={{ min: -180, max: 220, ticks: [-150, 0, 150], fmt: (v) => num(v), tip: tr }} refs={[0]} />
          </figure>
          <figure class="solo">
            <figcaption>Worst month out of {THANG}, averaged over {SO_LAN} runs, in VND</figcaption>
            <Bars label="Worst month by number of contracts" fmt={(v) => tr(-v)} rows={[...new Set([0, chot, 6])].sort((x, y) => x - y).map((k) => ({ id: k, ten: k ? `${k} ${k === 1 ? 'contract' : 'contracts'} sold` : 'No short leg', note: k === chot ? 'your pick' : undefined, v: -thangXau(k), tone: 'down' }))} />
          </figure>
          <p class="hint">{chot === 0 ? 'You sold no contracts, so the two lines are the same. ' : ''}In this run, the basket on its own ends the {THANG} months up {num(khong.cong[THANG])} million, because the market happened to rise. The short leg isn’t there to make you more money. It takes out the ups and downs you couldn’t have predicted.</p>
        </div>
      )}
    </section>
  );
}

const NOP = [{ v: 0, ten: '0 VND' }, { v: 10, ten: '10 million' }, { v: 50, ten: '50 million' }, { v: 60, ten: '60 million' }];
function Ca3({ nop, keep, unlock, read }) {
  const [g, setG] = useState(nop), xong = nop !== undefined, c = tienCoc(0.1);
  const cho = useRef(null);
  return (
    <section class="board">
      <div class="board-head"><h3>Part 3: a phone call while you’re winning</h3><span>Back to beta 1 and {HD} contracts</span></div>
      <p class="lead-in">This time it goes the other way. After three weeks the market is up 10% and your basket is up 12%, so on paper you’re 10 million ahead. When you sold the contracts, you put up 100 million of <Term k="kyquy">margin</Term>, which was 20% of their value. This afternoon your broker calls about the futures account. <b>How much more do they want you to pay in?</b></p>
      <Segments label="How much more you have to pay in" value={xong ? nop : g} options={NOP} onChange={setG} disabled={xong} />
      {!xong ? <div class="actions"><button type="button" class="btn led solid" disabled={g === undefined} onClick={() => { keep({ nop: g }); unlock(); setTimeout(() => cho.current?.focus({ preventScroll: true }), 0); }}>Pick up the phone</button></div> : (
        <div class="verdict b13-loi" tabIndex={-1} ref={cho}>
          <p><b>They want another {num(c.nop)} million.</b> {nop === 60 ? 'You got it right.' : `You guessed ${NOP.find((o) => o.v === nop).ten}.`} The short leg has lost 50 million, so only {num(c.con)} million of your margin is left. The contract is now at 1,100 points, so the margin you’re required to hold has gone up too, to {num(c.can)} million. The 60 million you’ve made is in stocks you haven’t sold, and it doesn’t move to the futures account by itself.</p>
          <p>This is a <Term k="callmargin">margin call</Term>. If you don’t have 60 million in cash ready, the broker will close some of your contracts for you, and you stop being market-neutral just when the market is moving fast.</p>
          <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
        </div>
      )}
    </section>
  );
}

function Choi({ guess, play = {}, keep, unlock, read }) {
  const ca = play.ca ?? 1;
  const mo = (n, chu, du) => ca < n && <div class="actions"><button type="button" class="btn" disabled={!du} onClick={() => keep({ ca: n })}>{chu}</button></div>;
  return (
    <>
      <Ca1 guess={guess} xong={!!play.lo} keep={keep} />
      <div class="b13-moc">{mo(2, 'Go to part 2: a basket that moves more', play.lo)}</div>
      {ca >= 2 && <><Ca2 chot={play.n} keep={keep} /><div class="b13-moc">{mo(3, 'Go to part 3: the phone call', play.n !== undefined)}</div></>}
      {ca >= 3 && <Ca3 nop={play.nop} keep={keep} unlock={unlock} read={read} />}
      <p class="fine">{play.nop === undefined ? 'The prices and the monthly results are simulated.' : 'The prices, the monthly results and the phone call are simulated. We added the beta and margin parts to the book’s example. In real life, futures profits and losses are settled every day, so the broker would call sooner, and probably more than once.'}</p>
    </>
  );
}

export default function Bai13() {
  return (
    <LessonShell id={13}
      intro={
        <div class="prose">
          <p>You think the five stocks you’ve picked will do better than most, but you’re worried that a falling market will drag them down anyway. So you do two things at once. You put 500 million VND into a basket of those five stocks, and you sell 5 <Term k="vn30">VN30</Term> <Term k="hopdongtuonglai">futures</Term> contracts at 1,000 points, where each point is worth 100,000 VND. Having sold the futures, you make money on them when the price falls.</p>
          <p>Three weeks later, the VN30 is down 10%. Your basket is down 8%.</p>
        </div>
      }
      slip={{
        title: 'How much have you made or lost in total?',
        options: [
          { id: 'mat40', text: 'Lost 40 million' },
          { id: 'hoa', text: 'Roughly broke even' },
          { id: 'lai10', text: 'Made 10 million' },
          { id: 'lai50', text: 'Made 50 million' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <Choi {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 'lai10' && 'Yes, 10 million. '}
            {g === 'mat40' && 'You lost 40 million on the stocks alone, but the futures made 50 million. '}
            {g === 'hoa' && 'It’s close to break-even, but 10 million is left over. '}
            {g === 'lai50' && 'You made 50 million on the short leg alone, but the stocks lost 40 million. '}
            −40 + 50 = +10. Had the market risen 10% and the basket 12%, it would be 60 − 50, and that is +10 again (<Page n="41" />).
          </p>
          <p>This is a <Term k="trunglap">market-neutral</Term> strategy. The long leg and the short leg carry equal market risk, so the whole portfolio has a <Term k="beta">beta</Term> of 0 (<Page n="39" />). All that’s left is how your basket does against the index. Two points ahead makes you 10 million and two points behind costs you 10 million, in any market.</p>
          <p>The simplest form is <Term k="giaodichcap">pair trading</Term>. When two stocks that usually move together drift apart, you buy the weak one, sell the strong one and wait for the gap to close (<Page n="39" />). Statistical arbitrage does the same with computers and hundreds of stocks (<Page n="40" />).</p>
          <p>The advantage is that you can concentrate on picking good stocks instead of predicting next week’s market (<Page n="41–42" />). The book leaves out three catches: beta can change, contracts come only in whole numbers, and you need spare cash for margin calls.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>You can check your own algorithm this way. Split its profit into the part that came from the whole market going up and the part your rule earned. Lessons 43 and 47 use the same split.</p>
          <HienNay k="ky-quy-vn30" />
          <HienNay k="ban-khong" gon />
        </>
      }
    />
  );
}
