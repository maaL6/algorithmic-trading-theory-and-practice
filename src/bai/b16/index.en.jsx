import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { Bars } from '../../ui/hinh.jsx';
import { num, pct, signed, signedPct } from '../../core/format.js';
import { useTron } from '../../core/nhip.js';
import { BieuDoNen } from '../b14/nen.jsx';
import { NGAY, NGAY_HIEN, NSC } from './gia-nsc.js';
import { CHO_TOI, CUOI, DINH, HO_SO, hoa, kyVong, laiMotLan, laiNSC, nenMua, PHI, SACH, SO_LAN, TIN, trungBinh, tyLeLai, vanMay, VON } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b16.css';

const mau = (x) => (x > 0.0005 ? 'up' : x < -0.0005 ? 'down' : 'tc');
const mauT = (x) => (x > 0.05 ? 'up' : x < -0.05 ? 'down' : 'tc');
const tr = (x) => `${signed(x, 1)} million`;
const { O, D } = SACH, TIN_70 = 0.7, GIA_70 = D + TIN_70 * (O - D);
const veDau = (ref) => setTimeout(() => { const y = ref.current?.getBoundingClientRect().top; if (y < 0) ref.current.scrollIntoView({ block: 'start' }); }, 0);

// Gain and loss of one deal, drawn on the same scale.
const DuocMat = ({ o, m, d, max }) => (
  <Bars label="Gain and loss per share" max={max} fmt={(v) => `${signed(v)} VND`}
    rows={[{ id: 'd', ten: 'Success', note: `price ${num(o)}, ${signedPct(o / m - 1)}`, v: o - m, tone: 'up' }, { id: 'm', ten: 'Failure', note: `price ${num(d)}, ${signedPct(d / m - 1)}`, v: d - m, tone: 'down' }]} />
);

function Ca1({ guess, tra, keep }) {
  const [m, setM] = useState(tra ?? 45000), da = tra !== undefined, lech = (tra ?? 0) - GIA_70, can = Math.round(hoa(45000) * 100);
  return (
    <section class="board">
      <div class="board-head"><h3>Part 1: the “free” 5,000 VND</h3><span>Offer price 50,000, price before the news 20,000</span></div>
      <p class="lead-in">Buy at 45,000 and you gain 5,000 if the deal goes through. If it doesn’t, the price drops to 20,000 and you lose 25,000. One failure wipes out the gains from five successes, so to break even you have to be right 5 times out of 6. <b>The deal has to be {pct(hoa(45000))} likely to succeed{guess === can ? ', exactly what you guessed' : `. You guessed ${guess}%`}.</b></p>
      <p class="lead-in">Now work it out the other way around. Say you’ve read everything there is and you believe the deal has a 70% chance. <b>What’s the highest price you’d pay?</b></p>
      <div class="controls"><Slider label="Price you pay" min={21000} max={49000} step={500} value={m} onInput={setM} fmt={(v) => `${num(v)} VND`} /></div>
      <DuocMat o={O} m={m} d={D} max={30000} />
      {!da ? <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ tra: m })}>I’d pay up to {num(m)}</button></div> : (
        <div class="verdict b14-loi">
          <p><b>If you believe 70%, the most you should pay is {num(GIA_70)} VND.</b> {lech === 0 ? 'That’s exactly the price you chose.' : lech > 0 ? `You chose ${num(tra)}. At that price the deal has to be ${pct(hoa(tra))} likely to succeed just for you to break even. Keep buying deals like that and you lose ${pct(-kyVong({ O, D, M: tra, p: TIN_70 }), 1)} on average each time.` : `You chose ${num(tra)}, which is below that. If you kept buying deals at that price, you’d make ${pct(kyVong({ O, D, M: tra, p: TIN_70 }), 1)} on average each time, provided someone is willing to sell to you that cheaply.`}</p>
          <p>At {num(m)} VND, break-even is a chance of success of <b>{pct(hoa(m), 1)}</b>. Keep moving the slider to see other prices. The example in the book buys at 35,000 (<Page n="50" />), where {pct(hoa(35000))} is enough. Figure 05 only shows the deal going through.</p>
        </div>
      )}
    </section>
  );
}

function Ca2({ play, keep }) {
  const goc = useRef(null), chon = play.chon ?? [], i = chon.length, h = HO_SO[i], het = i === HO_SO.length, lan = play.lan ?? 1;
  const chot = (c) => { keep({ chon: [...chon, c] }); veDau(goc); };
  if (!het) return (
    <section class="board" ref={goc}>
      <div class="board-head"><h3>Part 2: buy or skip six deals</h3><span>{h.ten} of {HO_SO.length}, made-up companies</span></div>
      <p class="lead-in">Each deal is a company that someone has offered to buy. If you buy the stock, you put {VON} million VND into it. The chance of success is your own estimate after reading up on the deal.</p>
      <p class="lead">{h.ke}</p>
      <div class="stats">
        <Stat label="Offer price" value={num(h.O)} />
        <Stat label="Price now" value={num(h.M)} />
        <Stat label="Price if it fails" value={num(h.D)} />
        <Stat label="Chance of success" value={pct(h.p)} note="your estimate" />
      </div>
      <DuocMat o={h.O} m={h.M} d={h.D} max={Math.max(h.O - h.M, h.M - h.D)} />
      <div class="btn-row"><button type="button" class="btn led" onClick={() => chot('mua')}>Buy</button><button type="button" class="btn led" onClick={() => chot('bo')}>Skip</button></div>
    </section>
  );
  return <KetCa2 goc={goc} chon={chon} lan={lan} keep={keep} />;
}

function KetCa2({ goc, chon, lan, keep }) {
  const v = vanMay(lan), ban = chon.map((c) => c === 'mua'), nen = HO_SO.map(nenMua), dung = ban.filter((b, i) => b === nen[i]).length;
  const motLan = HO_SO.reduce((a, h, i) => a + (ban[i] ? laiMotLan(h, v[i]) : 0), 0);
  const hang = [{ id: 'ban', ten: dung < 6 ? 'You' : 'You (break-even rule)', mua: ban }, { id: 'het', ten: 'Buy all six', mua: HO_SO.map(() => true) }, ...(dung < 6 ? [{ id: 'nen', ten: 'Break-even rule', mua: nen }] : [])];
  const tyLe = useMemo(() => hang.map((x) => tyLeLai(x.mua)), [chon.join()]);
  return (
    <section class="board" ref={goc}>
      <div class="board-head"><h3>Part 2: buy or skip six deals</h3><span>Simulated results, seed {lan}</span></div>
      <p class="lead-in"><b>You made the right call on {dung} of the 6 deals.</b> In this run you {Math.abs(motLan) < 0.05 ? 'came out even' : `${motLan > 0 ? 'made' : 'lost'} ${num(Math.abs(motLan), 1)} million VND`}. Those are two different things. The right call is to buy only when the chance of success is above the break-even level. What you make in a single run also depends on luck.</p>
      <div class="table-scroll" tabIndex={0} role="region" aria-label="Results of the six deals">
        <table class="quote b16-bang">
          <thead><tr><th scope="col">Deal</th><th scope="col">Estimate</th><th scope="col">Break-even</th><th scope="col">Right call</th><th scope="col">You</th><th scope="col">This run</th></tr></thead>
          <tbody>{HO_SO.map((h, i) => (
            <tr key={h.ten}><th scope="row">{i + 1}</th><td>{pct(h.p)}</td><td>{pct(hoa(h.M, h.O, h.D))}</td><td>{nen[i] ? 'buy' : 'skip'}</td><td>{ban[i] ? 'buy' : 'skip'} {ban[i] === nen[i] ? '✓' : '✕'}</td>
              <td>{v[i] ? 'success' : 'failed'}{ban[i] && <b class={mauT(laiMotLan(h, v[i]))}> {signed(laiMotLan(h, v[i]), 1)}</b>}</td></tr>
          ))}</tbody>
        </table>
      </div>
      <div class="actions"><button type="button" class="btn led" onClick={() => keep({ lan: (lan % SO_LAN) + 1 })}>Run it again with another seed</button></div>
      <p>Deal 4 has a 95% chance and you should still skip it, because at that price you need {pct(hoa(39500, 40000, 25000))} to break even. Deal 2 will probably fail and is still worth buying, because you stand to gain 24,000 and lose only 6,000.</p>
      <div class="two">
        <figure><figcaption>Average profit from one run through all six deals, in VND</figcaption><Bars label="Average profit" fmt={tr} rows={hang.map((x, k) => ({ id: x.id, ten: x.ten, note: `${pct(tyLe[k])} of runs made money`, v: trungBinh(x.mua), tone: mauT(trungBinh(x.mua)) }))} /></figure>
        <figure><figcaption>The same, if all your estimates were 10 percentage points too high</figcaption><Bars label="Average profit when the estimates are too high" fmt={tr} rows={hang.map((x) => ({ id: x.id, ten: x.ten, v: trungBinh(x.mua, 0.1), tone: mauT(trungBinh(x.mua, 0.1)) }))} /></figure>
      </div>
      <p class="hint">These results already include {pct(PHI, 2)} in taxes and fees per <Term k="vonggiaodich">round trip</Term>. The share of runs that made money is counted over {num(SO_LAN)} runs. The second chart shows how far the profit falls when you misjudge the event’s impact. The book calls that the most common cause of losses (<Page n="51" />).</p>
    </section>
  );
}

// full month names for running text; charts and tables keep the short form
const ngayDai = (t) => NGAY_HIEN[t].replace('Feb', 'February').replace('Mar', 'March').replace('Apr', 'April');
const TRUC = { y: { min: 76000, max: 100000, ticks: [80000, 85000, 90000, 95000, 100000] }, vach: [8, 31, 51].map((t) => ({ t, ten: NGAY_HIEN[t] })) };
const ketQua = (r) => `${r >= 0 ? 'made' : 'lost'} ${pct(Math.abs(r), 1)}`;
function Ca3({ play, keep, unlock, read }) {
  const goc = useRef(null), den = play.den ?? TIN, ngay = play.ngay, xong = ngay !== undefined, mua = Number.isInteger(ngay);
  const denVe = Math.round(useTron(xong ? CUOI : den, xong, 900)); // chốt xong thì các phiên còn lại hiện dần
  const chot = (x) => { keep({ ngay: x }); unlock(); veDau(goc); };
  const gia = NSC[den][3], da = gia / NSC[TIN - 1][3] - 1;
  return (
    <section class="board" ref={goc}>
      <div class="board-head"><h3>Part 3: news of a war</h3><span>NSC, {NGAY_HIEN[xong ? CUOI : den]} 2022</span></div>
      {!xong ? (
        <p class="lead-in">On 24 February 2022, war broke out between Russia and Ukraine. Both countries export a lot of wheat, so you’re looking at NSC, a Vietnamese company that sells crop seeds. {den === TIN ? 'Today is 24 February.' : `Today is ${ngayDai(den)}, and the price is ${da >= 0 ? 'up' : 'down'} ${pct(Math.abs(da), 1)} since before the news.`} <b>Do you buy now, or wait and see whether the news really lifts the price?</b></p>
      ) : (
        <p class="lead-in"><b>{mua ? `You bought on ${ngayDai(ngay)} at ${num(NSC[ngay][3])}. By 16 May you had ${ketQua(laiNSC(ngay))} after fees.` : 'You didn’t buy, so you made nothing and lost nothing.'}</b> {ngay !== TIN && `Buying on the day of the news would have ${ketQua(laiNSC(TIN))}. `}{ngay === 12 ? <>You bought just after the price had risen almost to the <Term k="biendo">daily limit</Term> two days in a row.</> : <>If you had waited until 7 March, when the price had risen almost to the <Term k="biendo">daily limit</Term> two days in a row, you would have {ketQua(laiNSC(12))}.</>}</p>
      )}
      <BieuDoNen nen={NSC} ngay={NGAY} den={denVe} {...TRUC} che="not shown yet" dau={mua ? [{ t: ngay, v: NSC[ngay][2], mua: true }] : []} label={`NSC candlestick chart, closing at ${num(xong ? NSC[CUOI][3] : gia)} VND`} />
      {!xong ? (
        <div class="btn-row b16-nut">
          <button type="button" class="btn led solid" onClick={() => chot(den)}>Buy at {num(gia)}</button>
          <button type="button" class="btn led" disabled={den >= CHO_TOI} onClick={() => keep({ den: den + 1 })}>{den >= CHO_TOI ? 'You can’t wait any longer' : 'Wait one more day'}</button>
          <button type="button" class="btn led" onClick={() => chot('khong')}>Don’t buy this stock</button>
        </div>
      ) : (
        <>
          <figure class="solo">
            <figcaption>Gain or loss by 16 May if you buy at each day’s close, after fees. The yellow line is break-even.</figcaption>
            <LineChart height={210} label={`Buying on 24 February ${ketQua(laiNSC(TIN))}, on 4 March ${ketQua(laiNSC(11))}, on 7 March ${ketQua(laiNSC(12))}`}
              series={[{ id: 'l', name: 'gain or loss', tone: 'white', end: false, points: Array.from({ length: CHO_TOI - TIN + 1 }, (_, j) => [TIN + j, laiNSC(TIN + j) * 100]) }]} dots={mua ? [{ x: ngay, y: laiNSC(ngay) * 100, tone: mau(laiNSC(ngay)), big: true }] : []}
              tipX={(x) => <em>Bought on {NGAY_HIEN[Math.round(x)]}</em>} x={{ min: TIN, max: CHO_TOI, ticks: [5, 12, 17, 22, 30], fmt: (t) => NGAY_HIEN[t], label: 'Day you buy' }} y={{ min: -10, max: 12, ticks: [-10, -5, 0, 5, 10], fmt: (x) => `${num(x)}%`, tip: (x) => `${signed(x, 1)}%` }} refs={[0]} />
          </figure>
          <div class="verdict b14-loi">
            <p>If you bought on any day from 4 March to the end of the month and held until 16 May, where the book’s chart ends, you lost money. Anyone who sold at {num(NSC[DINH][3])} on {ngayDai(DINH)} still made a profit. But no matter when you sold, buying before those two big days was better than buying after them.</p>
            <p>This is only one stock, over one stretch of time. The book says NSC rose while the market as a whole was falling, and that this “may have partially reflected” the war (<Page n="50" />). It doesn’t claim more than that.</p>
            <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
          </div>
          <TableView title="See the results by day" head={['Day you buy', 'Closing price', 'Gain or loss by 16 May']} rows={[5, 6, 7, 8, 9, 10, 11, 12, 13].map((t) => [NGAY_HIEN[t], num(NSC[t][3]), signedPct(laiNSC(t), 1)])} />
        </>
      )}
    </section>
  );
}

function Choi({ guess, play = {}, keep, unlock, read }) {
  return (
    <div class="b14-ca">
      <Ca1 guess={guess} tra={play.tra} keep={keep} />
      {play.tra !== undefined && <Ca2 play={play} keep={keep} />}
      {play.chon?.length === HO_SO.length && <Ca3 play={play} keep={keep} unlock={unlock} read={read} />}
      <p class="fine">The deals in parts 1 and 2 are made up for practice. The NSC prices were read off Figure 06 in the book (<Page n="51" />), so they can be off by about 60 VND. None of this is advice to buy or sell NSC.</p>
    </div>
  );
}

export default function Bai16() {
  return (
    <LessonShell id={16}
      intro={
        <div class="prose">
          <p>Three weeks ago, Company A announced that it would buy all of Company B for 50,000 VND a share. Company B was trading at 20,000 at the time. You’ve only just seen the news, and the stock is already at 45,000.</p>
          <p>Someone in your group chat writes: “Buy it. Once the <Term k="sapnhap">deal</Term> closes, that’s 5,000 a share, free money.” But if the deal falls through, the stock goes back to 20,000.</p>
        </div>
      }
      slip={{
        title: 'If you buy at 45,000, how likely does the deal have to be for you to break even?',
        initial: 50,
        render: ({ value, onChange, disabled }) => <Slider id="phieu-chac" label="Chance of success" min={0} max={100} value={value} onInput={onChange} disabled={disabled} fmt={(v) => `${v}%`} />,
        say: (g) => `${g}% chance of success`,
      }}
      sim={(p) => <Choi {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 83 ? 'You guessed 83%, which is exactly right. ' : Math.abs(g - 83) <= 4 ? `You guessed ${g}%, very close to the real figure of 83%. ` : `You guessed ${g}%. The real figure is ${g < 83 ? 'higher' : 'lower'}: 83%. `}
            From 20,000 to 50,000 is 30,000 VND, and the price has already covered 25,000 of that. 25 divided by 30 is 83%, which is also the chance of success the market is pricing in. This calculation isn’t in the book.
          </p>
          <p>An <Term k="sukien">event-driven</Term> strategy looks for stocks that are mispriced around a major event, such as a merger, a bankruptcy, a share buyback, or an extraordinary <Term k="cotuc">dividend</Term> (<Page n="49" />). You only make money if you judge the event better than everyone else does.</p>
          <p>So the most common way to lose is to misjudge the event’s impact (<Page n="51" />). A rarer but bigger danger is a powerful third party stepping in, such as a government that changes its policy or imposes an embargo. Shareholders or the securities commission can also block a deal. Or it gets approved, but the paperwork takes so long that the price has dropped again by the time you can sell.</p>
          <p>The more people know the news, the less is left for you. Buying NSC on 24 February made 9.9% by 16 May. Buying seven trading days later lost 7.8%.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>You can work out the break-even level of any trade with a <Term k="chotloi">take-profit</Term> and a <Term k="catlo">stop-loss</Term> in the same way: add up what you can gain and what you can lose, then divide what you can lose by that total. The result is called the <Term k="hoavon">break-even win rate</Term>, and you’ll see it again in lesson 18.</p>
          <HienNay k="bien-do-hose" />
        </>
      }
    />
  );
}
