import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { Bars, NhatKy } from '../../ui/hinh.jsx';
import { useWidth } from '../../core/app.jsx';
import { GhiBan, useBan } from '../../ban/ban.jsx';
import { money, num, signed } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { BAN_TOI, congTy, NGAY, phong, PHI, SO_BAN, soLai, thuePhi, tong } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b50.css';

const MOI = { thu: [], vn: 0, gioi: 0, vong: 1, V: 100, cao: 100 };
const tone = (x) => (x > 0 ? 'up' : x < 0 ? 'down' : 'tc');
const TEN_VN = { '-0.2': 'down 20%', 0: 'sideways', 0.3: 'up 30%' };
const trieu = (x) => `${signed(x / 1e6, Math.abs(x) < 1e8 ? 1 : 0)} million VND`;
const CAN_THU = 4;

function CotBan({ l, p }) {
  const [ref, w] = useWidth();
  const ds = l.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]);
  const lo = Math.min(-60e6, ds[0][0]), hi = Math.max(20e6, ds[ds.length - 1][0]), W = Math.max(w, 240), H = 190, L = 46;
  const y = (v) => 8 + ((hi - v) / (hi - lo)) * (H - 16), b = (W - L) / SO_BAN;
  const buoc = hi - lo > 130e6 ? 50e6 : 20e6, vach = [];
  for (let t = Math.ceil(lo / buoc) * buoc; t <= hi; t += buoc) vach.push(t);
  return (
    <figure class="solo">
      <figcaption>Profit or loss of all {SO_BAN} desks for the year, in million VND, from the biggest loss to the biggest gain. The white bar is your desk and the yellow line is break-even.</figcaption>
      <div ref={ref}>
        {w > 0 && <svg width={W} height={H} role="img" aria-label={`${soLai(l)} of ${SO_BAN} desks made money. Best desk ${trieu(ds[SO_BAN - 1][0])}, worst desk ${trieu(ds[0][0])}`}>
          {vach.map((t) => <g key={t}><line class="grid" x1={L} x2={W} y1={y(t)} y2={y(t)} /><text class="tick" x={L - 8} y={y(t) + 4} text-anchor="end">{signed(t / 1e6)}</text></g>)}
          {ds.map(([v, i], k) => <rect key={k} class={i === BAN_TOI ? 'b50-toi' : `b50-cot ${v > 0 ? 'b50-lai' : ''}`} x={L + k * b} width={Math.max(1, b - 1)} y={y(Math.max(v, 0) * p)} height={Math.max(1, Math.abs(y(v) - y(0)) * p)} />)}
          <line class="ref" x1={L} x2={W} y1={y(0)} y2={y(0)} />
        </svg>}
      </div>
    </figure>
  );
}

const LOI_PHIEU = {
  khong: 'You guessed exactly zero. Before fees that’s right, because whatever one side makes, the other side loses. But then every desk has to pay its fees.',
  am: 'You guessed right: the total is negative, by exactly what the room paid in taxes and fees.',
  duong: 'You guessed it would be positive if VN30 went up. In this first year it went sideways, so make it rise below and look again.',
  gioi: 'You guessed it depends on how many desks are skilled. This first year had none, so try adding some below.',
};
// Once the learner has changed the very thing they believed in, answer the guess with what they just saw.
const loiPhieu = (g, thu) => (g === 'duong' && thu.some((k) => k.startsWith('0.3')) ? 'You guessed it would be positive if VN30 went up. You’ve tried a 30% rise, and it didn’t improve the total at all.'
  : g === 'gioi' && thu.some((k) => !k.includes('/0/')) ? 'You guessed it depends on how many desks are skilled. Adding them changes who wins, but the total stays the same.' : LOI_PHIEU[g]);

function PhongVN30({ guess, p, keep }) {
  const l = useMemo(() => phong(p), [p.vn, p.gioi, p.vong]);
  const T = tong(l), da = p.thu.length > 0, con = Math.max(0, CAN_THU - p.thu.length), moc = useTien(da && `${p.vn}/${p.gioi}/${p.vong}`, 900);
  const doi = (them) => { const q = { ...p, ...them }, k = `${q.vn}/${q.gioi}/${q.vong}`; keep({ ...q, thu: q.thu.includes(k) ? q.thu : [...q.thu, k] }); };
  return (
    <div class="board">
      <div class="board-head"><h3>Room 1: {SO_BAN} desks trading the VN30 contract with each other</h3><span>Simulation, {NGAY} trading days</span></div>
      {!da ? <><p class="lead-in">Whenever one desk buys, exactly one other desk is selling to it. For now, no desk is any better than the rest.</p><button type="button" class="btn led solid" onClick={() => doi({})}>Let the room trade for a year</button></> : <>
        <div class="stats">
          <Stat label={`All ${SO_BAN} desks combined`} value={money(T)} tone={tone(T)} />
          <Stat label="Taxes and fees the room paid" value={money(thuePhi(p.vong))} note={`${num(PHI)} VND per round trip`} />
          <Stat label="Desks that made money" value={`${soLai(l)} of ${SO_BAN}`} note={`best desk ${trieu(Math.max(...l))}`} />
          <Stat label="Your desk" value={trieu(l[BAN_TOI])} tone={tone(l[BAN_TOI])} />
        </div>
        <CotBan l={l} p={moc} />
        <p class="hint">{loiPhieu(guess, p.thu)}</p>
        <div class="chon-nhanh">
          <p><b>Now try to make the whole room add up to a positive number.</b> You can change three things.</p>
          <div class="b50-nut actions">
            <Segments label="VN30 over the year" value={p.vn} onChange={(vn) => doi({ vn })} options={[{ v: -0.2, ten: 'Down 20%' }, { v: 0, ten: 'Sideways' }, { v: 0.3, ten: 'Up 30%' }]} />
            <Segments label="Skilled desks" value={p.gioi} onChange={(gioi) => doi({ gioi })} options={[0, 10, 30]} />
            <Segments label="Round trips per day" value={p.vong} onChange={(vong) => doi({ vong })} options={[1, 2, 5]} />
          </div>
        </div>
        {p.thu.length > 1 && <NhatKy label="What you have tried" cot={['VN30', 'Skilled desks', 'Round trips', 'Made money', 'Room total']} dong={p.thu.slice(-5).reverse().map((k) => {
          const [vn, gioi, vong] = k.split('/').map(Number), m = phong({ vn, gioi, vong });
          return { id: k, o: [TEN_VN[vn], num(gioi), num(vong), num(soLai(m)), <span class="down">{money(tong(m))}</span>] };
        })} />}
        {!p.chiu && (con > 0 ? <p class="hint">Try {con} more {con === 1 ? 'setting' : 'settings'} before you make up your mind.</p> : <button type="button" class="btn led solid" onClick={() => keep({ ...p, chiu: true })}>I give up, nothing makes the total positive</button>)}
        {p.chiu && <p class="verdict"><b>Nothing does.</b> When VN30 rises, the longs make exactly what the shorts lose. When you add skilled desks, money flows to them from the ordinary ones. Trading more often only means the room pays more in taxes and fees. And yet, whatever you change, there is always some desk with a profit to brag about.</p>}
      </>}
    </div>
  );
}

function PhongCongTy({ p, keep, unlock, unlocked, read }) {
  const c = congTy(p.V), r = useRef(null);
  const keo = (V) => { const x = congTy(V); keep({ ...p, V, cao: Math.max(p.cao, V), ...(x.H >= 0 ? { hoa: true } : {}) }); };
  const chot = () => { keep({ ...p, xong: true }); unlock(); setTimeout(() => r.current?.focus({ preventScroll: true }), 0); };
  const hang = (id, ten, v, note) => ({ id, ten, v, note, tone: tone(v) });
  return (
    <div class="board b50-dau">
      <div class="board-head"><h3>Room 2: seven people and one company</h3><span>The book’s example, <Page n="189–190" /></span></div>
      <p class="lead-in">Five people, A, B, C, D and E, put in 20 billion VND each to start a company. Three days later A wants out quickly and lets G have his share for 18 billion. A few days after that, G sells it on to H for 23 billion. The company hasn’t earned anything extra yet, so it is still worth 100 billion.</p>
      <div class="controls"><Slider label="Two years later, the company is worth" min={60} max={200} step={5} value={p.V} fmt={(v) => `${num(v)} billion VND`} onInput={keo} /></div>
      <Bars label="Profit or loss of each person, billion VND" max={20} fmt={(v) => <span class="b50-so">{signed(v)} billion</span>} rows={[hang('A', 'A', c.A, 'sold'), hang('B', 'B, C, D, E', c.giu, 'each'), hang('G', 'G', c.G, 'sold'), hang('H', 'H', c.H, 'still holding')]} />
      <div class="stats"><Stat label="All seven combined" value={`${signed(c.tong)} billion VND`} tone={tone(c.tong)} /><Stat label="Growth in the company’s value" value={`${signed(c.tong)} billion VND`} note="compared with the 100 billion put in" /></div>
      <ul class="b50-viec">
        <li><span aria-hidden="true">{p.hoa ? '✓' : '1'}</span><span>{p.hoa ? 'H breaks even when the company is worth 115 billion, because a fifth of 115 is 23.' : 'Drag the slider until H is no longer losing money.'}</span></li>
        {p.hoa && <li><span aria-hidden="true">{p.xong ? '✕' : '2'}</span><span>{p.xong ? 'However big the company gets, A is still down 2 billion.' : 'Keep dragging and see if you can save A.'}</span></li>}
      </ul>
      {p.hoa && !p.xong && (p.cao >= 150 ? <button type="button" class="btn led solid" onClick={chot}>I give up, A can’t be saved</button> : <p class="hint">Make the company bigger. Go to 150 billion or more and see if A is any better off.</p>)}
      {p.xong && <div class="verdict" tabIndex={-1} ref={r}>
        <p><b>In this room the total can be positive, because the company itself creates value.</b> Every billion the company gains is a billion for the group. But A took his 18 billion and left early, so none of that growth is his.</p>
        <p class="hint">Drag it back to 100 billion and room 2 works just like room 1 before fees: G is up 5 billion, and A and H share that 5 billion loss.</p>
        {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>}
      </div>}
    </div>
  );
}

function HaiPhong({ guess, play, keep, unlock, unlocked, read }) {
  const p = { ...MOI, ...play };
  return (
    <>
      <div class="lead"><h2>Two rooms to try</h2><p>In each room, your job is to find a way to make everyone’s profits and losses add up to a positive number.</p></div>
      <PhongVN30 {...{ guess, p, keep }} />
      {p.chiu && <PhongCongTy {...{ p, keep, unlock, unlocked, read }} />}
      <p class="fine">{p.chiu && <>Room 2 leaves out taxes and fees, as the book does. The book counts six investors (<Page n="190" />), but its table has seven. It also says the company’s value “increased 150%”, although going from 100 to 150 billion is a 50% increase. Both are in the <a href="#/dinh-chinh">errata</a>. </>}The results in room 1 are simulated. The price moves about 8 points during each round trip, taxes and fees are at late-2026 rates, and a skilled desk picks the right side 57% of the time against an ordinary one. What you lose to <Term k="truotgia">slippage</Term> goes to the person on the other side, so it stays in the room. Only taxes and fees leave it.</p>
    </>
  );
}

function CauHoiCu() {
  const { desk } = useBan();
  return (
    <GhiBan k="aiTra">
      <p>{desk.aiTra ? 'You answered this in lesson 25. Read it again, and change it if you see things differently now.' : 'This question is from lesson 25, and now is the time to answer it.'} Your desk trades contracts priced in points, so it sits in room 1. That means “because the market goes up” isn’t an answer.</p>
    </GhiBan>
  );
}

const SAY = { khong: 'exactly zero', am: 'negative, by exactly the taxes and fees', duong: 'positive if VN30 goes up', gioi: 'depends on how many desks are skilled' };
export default function Lesson50() {
  return (
    <LessonShell id={50}
      intro={
        <div class="prose">
          <p>A trading room has 100 desks. Each one trades a single VN30 <Term k="hopdongtuonglai">futures contract</Term>, opening a <Term k="vithe">position</Term> in the morning and closing it in the afternoon, and they only ever trade with each other. At the end of the year, one desk is bragging about a profit of more than 16 million VND.</p>
          <p>You have 100 million VND and you’re thinking of asking for a seat. Before you hand over the money, you ask the accountant what all 100 desks add up to.</p>
        </div>
      }
      slip={{
        title: 'Add up the year’s profits and losses of all 100 desks. What do you get?',
        options: [
          { id: 'khong', text: 'Exactly zero, because one person’s gain is another’s loss' },
          { id: 'gioi', text: 'It depends on how many desks in the room are skilled' },
          { id: 'duong', text: 'A positive number, as long as VN30 went up that year' },
          { id: 'am', text: 'A negative number, exactly equal to the taxes and fees' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <HaiPhong {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{{
            khong: 'You guessed zero, and before fees that’s right.', am: 'You guessed right.',
            duong: 'Even a 30% rise in VN30 doesn’t help, because the longs make exactly what the shorts lose.', gioi: 'Skilled desks only take money from ordinary ones. They don’t create any.',
          }[g]} In its first year the room lost {money(thuePhi(1))}, exactly what it paid in taxes and fees. The book calls trading VN30 futures a <Term k="tongbang0">zero-sum game</Term> before taxes and fees, and a negative-sum game once you count them (<Page n="191" />).</p>
          <p>Buying a stock and selling it a few days later works the same way (<Page n="191" />). But hold it for two years while the company grows from 100 to 150 billion VND, and the group is 50 billion better off (<Page n="190" />). The book says that in a game like this “everyone wins” (<Page n="191" />), yet in its own table A is still down 2 billion. See the <a href="#/dinh-chinh">errata</a>.</p>
          <p>Which room you’re in depends on your strategy, whether you use an algorithm or not (<Page n="191–192" />). <Term k="luotsong">Scalping</Term> and day trading belong in room 1, and without a clear <Term k="alpha">alpha</Term> they lose money in the long run (<Page n="191" />). Long-term investing, execution algorithms and <Term k="taolap">market making</Term> don’t belong there. <Term k="chenhlechgia">Arbitrage</Term> and <Term k="trunglap">market-neutral</Term> strategies help bring prices closer to true value, which narrows the gap between winners and losers (<Page n="192" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={<><CauHoiCu /><HienNay k="tong-phi-phai-sinh-mot-vong" /></>}
    />
  );
}
