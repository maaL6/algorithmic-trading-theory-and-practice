import { useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { Bars } from '../../ui/hinh.jsx';
import { GhiBan } from '../../ban/ban.jsx';
import { useWidth } from '../../core/app.jsx';
import { num, pct, signed } from '../../core/format.js';
import { donBay, HO_SO, hon, sharpeCua, TEN, tungXu, tyLe, xep } from './mo-phong.js';
import Canh from './canh.jsx';
import { useTien } from '../../core/nhip.js';
import ND from './noi-dung.js';
import './b43.css';

const p = (x) => pct(x, 0), diem = (x) => `${signed(x * 100)} pts`;
const mau = (x) => (x > 0 ? 'up' : x < 0 ? 'down' : 'tc');
const BUOC = [{ v: 1, ten: 'Benchmark' }, { v: 2, ten: 'Risk' }, { v: 3, ten: 'Luck or skill' }];
const THUOC = [{ v: 'index', ten: 'VN-Index, +34%' }, { v: 'rf', ten: 'Risk-free, +3%' }];

// The shared table on top fills up step by step.
function BangDuyet({ guess, cham, sd, xu }) {
  const chua = <span class="b43-chua">not yet</span>;
  return (
    <div class="board">
      <div class="board-head"><h3>Funding review</h3><span>You first picked {guess}</span></div>
      <div class="table-scroll">
        <table class="quote b43-bang">
          <thead><tr><th scope="col">Proposal</th><th scope="col">Return</th><th scope="col">vs. benchmark</th><th scope="col">Sharpe</th><th scope="col">Coin flippers</th></tr></thead>
          <tbody>
            {TEN.map((k) => (
              <tr key={k} class={k === guess ? 'b43-chon' : ''}>
                <th scope="row">{k}</th>
                <td>{p(HO_SO[k].lai)}</td>
                <td class={cham ? mau(hon(k)) : ''}>{cham ? diem(hon(k)) : chua}</td>
                <td>{sd ? num(sharpeCua(k), 2) : chua}</td>
                <td>{xu ? `${num(tungXu(k))}` : chua}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p class="hint">{xu ? 'The last column: out of 1,000 people who trade by flipping a coin, how many win at least as many trades as that proposal.' : 'The 20% returns of A and B, the 34% for the VN-Index and the 3% risk-free rate come from the book’s example. The other figures are made up.'}</p>
    </div>
  );
}

const VI_SAO = {
  index: (k) => `${k} holds stocks, so when the whole market rises, it gets carried up too.`,
  rf: (k) => `${k} trades both ways and holds nothing overnight, so a market that climbs all year does nothing for it.`,
};
function Buoc1({ thuoc, cham, keep }) {
  const du = TEN.every((k) => thuoc[k]);
  return (
    <>
      <p class="lead-in">You can earn something without any algorithm at all: buy the whole <Term k="vnindex">VN-Index</Term> and leave it alone, or park the money somewhere safe and collect the <Term k="laiphiruiro">risk-free rate</Term>. Whichever one you measure an algorithm against is its <Term k="doichuan">benchmark</Term>. <b>Read how each proposal makes its money, then choose the benchmark that fits.</b></p>
      <div class="b43-the">
        {TEN.map((k) => {
          const h = HO_SO[k], dung = thuoc[k] === h.thuoc, lech = hon(k, thuoc[k]);
          return (
            <div key={k} class="b43-mot">
              <p><b>Proposal {k}, up {p(h.lai)}.</b> {h.lam}</p>
              <Segments label={`Benchmark for ${k}`} value={thuoc[k]} options={THUOC} disabled={cham} onChange={(v) => keep({ thuoc: { ...thuoc, [k]: v } })} />
              {cham && <p class="hint">{dung ? '✓ ' : `✕ Against the benchmark you chose, ${k} is ${num(Math.abs(lech) * 100)} points ${lech > 0 ? 'ahead' : 'behind'}. But `}{VI_SAO[h.thuoc](k)} {dung ? 'Against this benchmark: ' : 'Against the right benchmark: '}<b class={mau(hon(k))}>{diem(hon(k))}</b></p>}
            </div>
          );
        })}
      </div>
      {!cham ? <div class="actions"><button type="button" class="btn led solid" disabled={!du} onClick={() => keep({ cham: true })}>Compare with these benchmarks</button>{!du && <span class="hint">{TEN.filter((k) => !thuoc[k]).length} of 4 still {TEN.filter((k) => !thuoc[k]).length === 1 ? 'needs' : 'need'} a benchmark.</span>}</div>
        : (
          <div class="verdict">
            <p><b>A and B both made 20%, yet A fell short of its benchmark and B beat it.</b> Give A 1 billion VND and you end the year 200 million ahead, when simply buying the whole VN-Index would have made you 340 million. B also makes 200 million, but the safe alternative would have paid only 30 million.</p>
            <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ mo: 2 })}>Go to question 2, on risk</button></div>
          </div>
        )}
    </>
  );
}

// Each proposal is a dot: volatility across, return up. Every ray starts at 3% and joins points with the same Sharpe.
function BanDo({ L }) {
  const [ref, w] = useWidth();
  const W = Math.max(w, 260), H = 290, m = { l: 44, r: 14, t: 12, b: 42 };
  const x = (v) => m.l + (v / 0.6) * (W - m.l - m.r), y = (v) => m.t + (1 - v / 0.7) * (H - m.t - m.b);
  const b = donBay('B', L);
  const tia = [[1, 0.6], [2, 0.335], [3, 0.67 / 3]];
  return (
    <div class="chart" ref={ref}>
      {w > 0 && (
        <svg width={W} height={H} role="img" aria-label={`Return against volatility. ${TEN.map((k) => `${k}: return ${p(HO_SO[k].lai)}, volatility ${p(HO_SO[k].sd)}`).join('. ')}. B at ${num(L, 2)}x leverage: return ${p(b.lai)}, volatility ${p(b.sd)}.`}>
          {[0, 0.2, 0.4, 0.6].map((t) => <g key={t}><line class="grid" x1={m.l} x2={W - m.r} y1={y(t)} y2={y(t)} /><text class="tick" x={m.l - 7} y={y(t) + 4} text-anchor="end">{p(t)}</text><text class="tick" x={x(t)} y={H - m.b + 18} text-anchor={t ? (t === 0.6 ? 'end' : 'middle') : 'start'}>{p(t)}</text></g>)}
          <text class="axis" x={W - m.r} y={H - 5} text-anchor="end">Volatility per year</text>
          {tia.map(([s, e]) => <g key={s}><line class="b43-tia" x1={x(0)} y1={y(0.03)} x2={x(e)} y2={y(0.03 + s * e)} /><text class="mark-label b43-mo" x={s === 1 ? x(0.42) : x(e) + (s === 3 ? -10 : 0)} y={s === 1 ? y(0.45) + 24 : y(0.03 + s * e) + 14} text-anchor={s === 3 ? 'end' : 'start'}>Sharpe {s}</text></g>)}
          <line class="line dash" x1={x(HO_SO.B.sd)} y1={y(HO_SO.B.lai)} x2={x(b.sd)} y2={y(b.lai)} />
          {TEN.map((k) => <g key={k}><circle class="dot white" cx={x(HO_SO[k].sd)} cy={y(HO_SO[k].lai)} r="5.5" /><text class="mark-label b43-ten" x={x(HO_SO[k].sd) + (k === 'C' ? -11 : k === 'B' ? 15 : 10)} y={y(HO_SO[k].lai) + (k === 'C' ? -8 : 17)} text-anchor={k === 'C' ? 'end' : 'start'}>{k}</text></g>)}
          <circle class="b43-tay" cx={x(b.sd)} cy={y(b.lai)} r="11" />
        </svg>
      )}
    </div>
  );
}

function Buoc2({ d, c, keep }) {
  const [L, setL] = useState(c ? 3.35 : d ? 2 : 1);
  const b = donBay('B', L), s = tyLe(b.lai, b.sd);
  // Letting go near the target snaps to it, because each step is only a few pixels wide on a phone.
  const tha = (v) => {
    if (!d && Math.abs(v - 2) < 0.11) { setL(2); keep({ d: true }); }
    if (d && !c && Math.abs(v - 3.35) < 0.11) { setL(3.35); keep({ c: true }); }
  };
  return (
    <>
      <p class="lead-in">{!d ? <>D made 37%, almost twice as much as B. Does that make it better? Try giving B some <Term k="donbay">leverage</Term>, which means borrowing money to take bigger positions. <b>Raise the leverage until the circle reaches the dot for D.</b></>
        : !c ? <><b>The circle sits right on D, so D is simply B at 2x leverage.</b> It has no extra skill. It borrows 1 VND for every 1 VND of its own. Now <b>keep going until B makes 60%, like C.</b></>
          : <><b>At 3.35x leverage B makes 60% too, but its volatility is 27% while C’s is 55%.</b> If 60% is what you want, B gets you there with half the risk. Notice that B’s Sharpe ratio never moved while you were dragging.</>}</p>
      <div class="controls"><Slider label="Leverage on B" min={1} max={3.5} step={0.05} value={L} onInput={setL} onChange={tha} fmt={(v) => `${num(v, 2)}x`} /></div>
      <div class="stats b43-ba">
        <Stat label="B returns" value={pct(b.lai, 0)} />
        <Stat label={<Term k="dolechchuan">Volatility</Term>} value={pct(b.sd, 0)} />
        <Stat label={<Term k="sharpe">Sharpe</Term>} value={num(s, 2)} note={`(${num(b.lai * 100)} − 3) ÷ ${num(b.sd * 100)}`} />
      </div>
      <figure class="solo">
        <figcaption>Yearly return going up, volatility going across. Points on the same dotted line have the same Sharpe ratio, and a steeper line means a higher one.</figcaption>
        <BanDo L={L} />
      </figure>
      <p class="hint">This assumes you can borrow at 3%. Real loans cost more, so the more you borrow, the more your Sharpe drops.</p>
      {c && <div class="verdict">
        <p>The book rates a Sharpe below 1 as not good, 1 to 1.99 as average, 2 to 2.99 as good, and 3 or more as excellent (<Page n="159" />). A gets {num(sharpeCua('A'), 2)}, which is {xep(sharpeCua('A'))}. C gets {num(sharpeCua('C'), 2)}, which is {xep(sharpeCua('C'))}. So C has made it through the first two questions.</p>
        <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ mo: 3 })}>Go to question 3, on the number of trades</button></div>
      </div>}
    </>
  );
}

const CHOT = {
  A: 'A came in 14 points behind the VN-Index, with a Sharpe below 1. If you want to ride the market, just buy the VN-Index: 1 billion VND would have made 340 million that year, not 200 million.',
  B: 'B beat its benchmark by 17 points with low volatility, and only 9 in 1,000 coin flippers did as well. A 20% return looks modest, but if you want more you can raise the leverage. You don’t need a different proposal.',
  C: 'C may really be good, but 6 trades can’t prove it. Ask for a longer track record, or give it only a small amount you’re prepared to lose.',
  D: 'D is exactly as good as B, with twice the leverage. Fund B, set the leverage to 2x yourself, and you get the same results as D while keeping the choice in your own hands. How much leverage is right is the subject of lesson 45.',
};
function Buoc3({ guess, xu, chot, keep, unlock, read }) {
  const [doan, setDoan] = useState(xu), ket = useRef(null), pXu = useTien(xu, 900);
  return (
    <>
      <p class="lead-in">C made only 6 trades and won 4 of them. Imagine 1,000 people who know nothing about markets. They make 6 trades each and flip a coin to decide every one. <b>How many of them win 4 or more?</b></p>
      <Segments label="Your guess" value={xu ?? doan} disabled={xu !== undefined} onChange={setDoan} options={[{ v: 10, ten: 'About 10' }, { v: 100, ten: 'About 100' }, { v: 340, ten: 'About 340' }]} />
      {xu === undefined ? <div class="actions"><button type="button" class="btn led solid" disabled={doan === undefined} onClick={() => keep({ xu: doan })}>Let 1,000 people flip coins</button></div> : (
        <>
          <p><b>{num(tungXu('C'))} people.</b> {xu === 340 ? 'You guessed right.' : `You guessed about ${num(xu)}.`} Winning 4 out of 6 is a 67% win rate. That sounds impressive, but one in three coin flippers can do it.</p>
          <figure class="solo">
            <figcaption>Out of 1,000 coin flippers, how many win at least as many trades as each proposal</figcaption>
            <Bars label="Coin flippers who match or beat each proposal" max={350} tien={pXu} fmt={(v) => num(v)} rows={TEN.map((k) => ({ id: k, ten: `Proposal ${k}`, note: `${HO_SO[k].thang}/${HO_SO[k].lenh} wins`, v: tungXu(k) }))} />
          </figure>
          <div class="verdict">
            <p>That was the last of the three questions. <b>So which proposal gets the 1 billion VND?</b></p>
            <Segments label="Fund this proposal" value={chot} options={TEN} onChange={(k) => { keep({ chot: k }); unlock(); setTimeout(() => ket.current?.focus({ preventScroll: true }), 0); }} />
            {chot && <div class="b43-ket" ref={ket} tabIndex={-1}>
              <p><b>{chot === guess ? `You’re sticking with ${chot}.` : `Going by the return alone you picked ${guess}. Now you’ve switched to ${chot}.`}</b> {CHOT[chot]}</p>
              <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
            </div>}
          </div>
        </>
      )}
    </>
  );
}

function Choi({ guess, play = {}, keep, unlock, read }) {
  const mo = play.mo ?? 1, [xem, setXem] = useState(null), o = Math.min(xem ?? mo, mo);
  const dau = useRef(null);
  const ghi = (x) => { keep(x); if (x.mo) { setXem(null); setTimeout(() => { dau.current?.focus({ preventScroll: true }); dau.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }, 0); } };
  return (
    <>
      <BangDuyet guess={guess} cham={!!play.cham} sd={!!play.c} xu={play.xu !== undefined} />
      <section class="board b43-hoi" ref={dau} tabIndex={-1}>
        <div class="board-head"><h3>Question {o}: {['compared to what?', 'at how much risk?', 'luck or skill?'][o - 1]}</h3><span>{3 - mo > 0 ? `${3 - mo} more to go` : 'Last question'}</span></div>
        {mo > 1 && <Segments label="Look back" value={o} options={BUOC.slice(0, mo)} onChange={setXem} />}
        {o === 1 && <Buoc1 thuoc={play.thuoc ?? {}} cham={!!play.cham} keep={ghi} />}
        {o === 2 && <Buoc2 d={!!play.d} c={!!play.c} keep={ghi} />}
        {o === 3 && <Buoc3 guess={guess} xu={play.xu} chot={play.chot} keep={ghi} unlock={unlock} read={read} />}
      </section>
    </>
  );
}

const MO_DAU = {
  A: 'You picked A, which did worse than just buying the VN-Index and leaving it alone.',
  B: 'You picked B. Its 20% looks modest, but it passes all three questions. So does D, since it’s just B at twice the leverage.',
  C: 'You picked C, the one with the highest return and also the one most likely to be plain luck.',
  D: 'You picked D, which turns out to be B with twice the leverage.',
};
export default function Lesson43() {
  return (
    <LessonShell id={43}
      intro={
        <div class="prose">
          <p>You decide where a fund’s money goes. There is 1 billion VND left to give to one algorithm for the coming year. Four proposals have come in, and the cover of each one shows a single number: its <Term k="tysuat">return</Term> for 2021.</p>
          <p>Everything else is inside, and you haven’t opened any of them yet.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Going by the covers, which one do you lean toward?',
        options: TEN.map((k) => ({ id: k, text: `Proposal ${k}, up ${p(HO_SO[k].lai)}` })),
        say: (g) => `proposal ${g}, up ${p(HO_SO[g].lai)}`,
      }}
      sim={(x) => <Choi {...x} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]} A return means little until you ask three more questions (<Page n="158" />).</p>
          <p><b>Compared to what?</b> An algorithm that trades stocks is measured against the VN-Index. A <Term k="trunglap">market-neutral</Term> one doesn’t depend on the market, so it is measured against the risk-free rate. In 2021, the same 20% left one 14 points behind its benchmark and put the other 17 points ahead (<Page n="158–159" />).</p>
          <p><b>At how much risk?</b> Sharpe ratio = (return − risk-free rate) ÷ standard deviation (<Page n="159" />). Leverage raises the top and the bottom together and leaves the ratio unchanged. So when you optimize, aim for a higher Sharpe, not just a higher return (<Page n="160" />). The thresholds 1, 2 and 3 are for a yearly Sharpe.</p>
          <p><b>Luck or skill?</b> A big profit from a handful of trades may be nothing but luck (<Page n="160" />). The Sharpe ratio won’t warn you: C still scored above 1. You have to count the trades.</p>
          <p>The next two lessons cover how deep a loss can get and how much leverage to use (<Page n="160" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <GhiBan k="doiChuan" />
          <p>The book’s 3% risk-free rate is out of date. Take proposal B again: at 4.33% its Sharpe drops from {num(sharpeCua('B'), 2)} to {num(sharpeCua('B', 0.0433), 2)}, and at 6.8% to {num(sharpeCua('B', 0.068), 2)}. That moves it from good to average without a single trade changing.</p>
          <HienNay k="lai-suat-phi-rui-ro" />
          <HienNay k="lai-suat-tien-gui-12-thang" />
        </>
      }
    />
  );
}
