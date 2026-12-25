import { useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { Bars } from '../../ui/hinh.jsx';
import { num, pct, signed, signedPct } from '../../core/format.js';
import { giua, useTien, useTron } from '../../core/nhip.js';
import { FPT, NGAY, NGAY_HIEN } from '../b14/gia-fpt.js';
import { BieuDoNen } from '../b14/nen.jsx';
import { BUOC, CA, CAO_NHAT, CUOI, DEN_DINH, DINH_GIA, laiCa, LUAT, luatHoiQuy, MUA, MUC, MUC_MUA, muaGiu, namTram, PHI, SAU, SO_LAN, THAP_LAI, THAT, trungBinhCa, VON_CA, XEM } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b15.css';

const mau = (x) => (x > 0.0005 ? 'up' : x < -0.0005 ? 'down' : 'tc');
const mauT = (x) => (x > 0.05 ? 'up' : x < -0.05 ? 'down' : 'tc');
const tr = (x) => `${signed(x, 1)} million`;
const TRUC = { y: { min: 72000, max: 102000, ticks: [75000, 80000, 85000, 90000, 95000, 100000] }, vach: [{ t: 3, ten: '1 Mar' }, { t: 26, ten: '1 Apr' }, { t: 46, ten: '4 May' }] };
const mucHien = (ban) => [{ ten: 'mua', v: MUC_MUA, kieu: 'cham' }, { ten: 'gia', v: DINH_GIA, kieu: 'tc' }, ...(ban <= 102000 && ban !== DINH_GIA ? [{ ten: 'ban', v: ban, kieu: 'trang' }] : [])];
const chuMuc = (ban) => `The dotted line is your buying price, 75,000. ${ban === DINH_GIA ? 'The yellow line is 85,000, both your estimate of the value and your selling price.' : 'The yellow line is your estimate of the value, 85,000. The white line is your selling price.'}`;

// Scroll back to the top of the board when the result appears above the button just pressed.
const veDau = (ref) => setTimeout(() => { const y = ref.current?.getBoundingClientRect().top; if (y < 0) ref.current.scrollIntoView({ block: 'start' }); }, 0);

function Ca1({ guess, play, keep }) {
  const goc = useRef(null), dat = Number(guess) * 1000, buoc = play.buoc ?? 0, den = [0, DEN_DINH, CUOI][buoc];
  const k = luatHoiQuy(dat), l = k.lenh[0], daBan = !l.treo && l.t1 <= den;
  const somRet = (FPT[DEN_DINH + 1][0] / MUC_MUA) * (1 - PHI) - 1, ket = play.som ? somRet : k.ret;
  const dau = [{ t: 0, v: MUC_MUA, mua: true }, ...(daBan ? [{ t: l.t1, v: l.ban, mua: false }] : play.som ? [{ t: DEN_DINH + 1, v: FPT[DEN_DINH + 1][0], mua: false }] : [])];
  const treo = FPT[den][3] / MUC_MUA - 1;
  const denVe = Math.round(useTron(den, buoc, 900)); // nến hiện dần, còn chữ đổi ngay
  const di = (patch) => { keep(patch); veDau(goc); };
  return (
    <section class="board" ref={goc}>
      <div class="board-head"><h3>Part 1: your sell order</h3><span>FPT, up to {NGAY_HIEN[den]} 2022</span></div>
      <p class="lead-in">
        {buoc === 0 && <>On 24 February itself the price touched 75,000, and you bought. Your sell order is a <Term k="lenhlo">limit order</Term> waiting at <b>{num(dat)} VND</b>, just as you chose.</>}
        {buoc === 1 && (daBan
          ? <><b>Your order at {num(dat)} filled on {NGAY_HIEN[l.t1]}</b>{l.ban > dat ? `, at the opening price of ${num(l.ban)}` : ''}. Today is 14 April. The price has just been as high as {num(CAO_NHAT)}, and you’re holding cash.</>
          : <><b>Your order at {num(dat)} hasn’t filled.</b> Today is 14 April. The price got as high as {num(CAO_NHAT)} and closed at {num(FPT[den][3])}. On paper you’re up {pct(treo, 1)}.</>)}
        {buoc === 2 && <><b>{daBan || play.som ? `You made ${pct(ket, 1)} after fees.` : `Your order at ${num(dat)} never filled. You still hold the shares, and at the last price that comes to ${signedPct(ket, 1)}.`}</b> {daBan || play.som ? `After that, the lowest the price went was ${num(THAP_LAI)}, on 10 May. That was ${num(THAP_LAI - MUC_MUA)} VND above your buying price, so you never got to buy again. Prices read off the chart can be off by up to 100 VND, so in real life that order might have filled.` : `Nearly half of the ${pct(FPT[DEN_DINH][3] / MUC_MUA - 1, 1)} you were up on 14 April is gone.`}</>}
      </p>
      <BieuDoNen nen={FPT} ngay={NGAY} den={denVe} {...TRUC} muc={mucHien(dat)} dau={dau.filter((d) => d.t <= denVe)} che="not shown yet" label={`FPT candlestick chart up to ${NGAY_HIEN[den]}, buying price 75,000, selling price ${num(dat)}`} />
      <p class="fine">{chuMuc(dat)}</p>
      <div class="actions">
        {buoc === 0 && <button type="button" class="btn led solid" onClick={() => di({ buoc: 1 })}>Go on to 14 April</button>}
        {buoc === 1 && (daBan
          ? <button type="button" class="btn led solid" onClick={() => di({ buoc: 2 })}>Show the rest, to 25 May</button>
          : <><button type="button" class="btn led solid" onClick={() => di({ buoc: 2, som: false })}>Keep the {num(dat)} order</button><button type="button" class="btn led" onClick={() => di({ buoc: 2, som: true })}>Stop waiting, sell at the next open</button></>)}
      </div>
      {buoc === 2 && <ThuMucBan dat={dat} play={play} keep={keep} />}
    </section>
  );
}

function ThuMucBan({ dat, play, keep }) {
  const [v, setV] = useState(play.ban ?? dat), r = luatHoiQuy(v), l = r.lenh[r.lenh.length - 1], daKeo = play.ban !== undefined;
  const sach = luatHoiQuy(100000).ret;
  return (
    <div class="verdict b14-loi">
      <p><b>Now you’ve seen every price. Move the slider to find the most profitable selling price.</b></p>
      <div class="controls"><Slider label="Sell at" min={MUC[0]} max={MUC[MUC.length - 1]} step={BUOC} value={v} onInput={setV} onChange={(x) => keep({ ban: x })} fmt={(x) => `${num(x)} VND`} /></div>
      <p>Selling at {num(v)}: <b class={mau(r.ret)}>{signedPct(r.ret, 1)}</b> after fees. {l.treo ? 'The order never fills, so you hold to the end.' : `${r.lenh.length === 1 ? 'Filled' : `${r.lenh.length} round trips, the last one filled`} on ${NGAY_HIEN[l.t1]} at ${num(l.ban)}.`}</p>
      {daKeo && (
        <>
          <figure class="solo">
            <figcaption>Return after fees at each selling price. The dot is the price you’ve chosen.</figcaption>
            <LineChart height={210} label="The return climbs with the selling price up to 95,500, then drops straight down" series={[{ id: 'r', name: 'return', tone: 'white', end: false, points: MUC.map((m) => [m / 1000, luatHoiQuy(m).ret * 100]) }]}
              dots={[{ x: v / 1000, y: r.ret * 100, tone: mau(r.ret), big: true }]} tipX={(x) => <em>Sell at {num(x * 1000)}</em>}
              x={{ min: 77, max: 105, ticks: [80, 85, 90, 95, 100, 105], fmt: num, label: 'Thousand VND' }} y={{ min: 0, max: 30, ticks: [0, 10, 20, 30], fmt: (x) => `${num(x)}%`, tip: (x) => `${signed(x, 1)}%` }} />
          </figure>
          <p>The best price is 95,500, which makes {signedPct(luatHoiQuy(95500).ret, 1)}. Ask for just 500 VND more and the order never fills, which leaves you with {signedPct(luatHoiQuy(96000).ret, 1)}. The most profitable price sits right next to the point where the result collapses, and you only find out where that point is once it’s all over.</p>
          <TableView title="See the book’s table: three estimates, three actions" head={['You think FPT is worth', 'The book suggests', 'Result after 62 days']}
            rows={[['65,000', 'No investment', '0%'], ['85,000', 'Buy at 75,000, take profit at 100,000', signedPct(sach, 1)], ['115,000', 'Buy and hold', signedPct(muaGiu, 1)]]} />
        </>
      )}
    </div>
  );
}

const TEN = { them: 'Buy 50 million more', giu: 'Hold', cat: 'Cut the loss' };
const NEU = { them: 'bought 50 million more', giu: 'held', cat: 'cut the loss' };
function Ca2({ chon = [], keep }) {
  const goc = useRef(null), [xem, setXem] = useState(chon.length ? chon.length - 1 : 0), i = Math.min(xem, chon.length), c = CA[i], da = chon[i];
  const p = useTien(chon.length, 900);
  const nay = c.gia[XEM], sau = c.gia[XEM + SAU], lai = da && laiCa(c, da);
  const tong = (a, b, f) => CA.slice(a, b).reduce((s, x, j) => s + laiCa(x, f ? f(x) : chon[a + j]), 0);
  const het = chon.length === CA.length;
  const pts = (a, b) => c.gia.slice(a, b + 1).map((v, j) => [a + j - XEM, v / 1000]);
  const di = (j) => { setXem(j); veDau(goc); };
  return (
    <section class="board" ref={goc}>
      <div class="board-head"><h3>Part 2: a bargain, or a company in trouble?</h3><span>Company {i + 1} of {CA.length}, simulated prices</span></div>
      <p class="lead-in">You estimate this company’s <Term k="giatrinoitai">intrinsic value</Term> at 85,000 VND (the yellow line), and you bought {VON_CA} million VND of its stock at 76,500. Now the price has dropped to {num(nay)}. There are two possibilities. Either the price has strayed for a while and will come back, or the real value has fallen 30% and you don’t know it yet. {i === 0 && !da && 'You’ll see six companies, some of each kind.'}</p>
      <p class={`b15-tin ${c.tin ? '' : 'trong'}`}>{c.tin ? <><b>You also read the news:</b> {c.tin}</> : 'This time you only have the price chart.'}</p>
      <LineChart height={230} den={da && p < 1 ? giua(0, SAU, p) : undefined} label={da ? `After ${SAU} days the price is ${num(sau)}` : `The price is now ${num(nay)}`}
        series={[{ id: 'a', name: 'price', tone: 'white', points: pts(0, XEM), end: !da }, ...(da ? [{ id: 'b', name: 'afterward', tone: sau > nay ? 'up' : 'down', points: pts(XEM, XEM + SAU) }] : [])]}
        x={{ min: -XEM, max: SAU, ticks: [-60, -30, 0, 30, 60], fmt: (v) => (v === 0 ? 'today' : signed(v)), label: 'Day' }} y={{ min: 50, max: 102, ticks: [55, 70, 85, 100], fmt: num, tip: (v) => `${num(v, 1)} thousand` }} refs={[THAT / 1000]} tipX={(v) => <em>Day {signed(v)}</em>} />
      {!da ? (
        <div class="btn-row">{Object.entries(TEN).map(([k, t]) => <button key={k} type="button" class="btn led" onClick={() => { keep({ chon: [...chon, k] }); setXem(i); }}>{t}</button>)}</div>
      ) : (
        <div class="verdict b14-loi">
          <p><b>{c.hong ? 'This company really is in trouble. It’s now worth only 59,500.' : 'This company is fine. It’s still worth 85,000.'}</b> You chose to {TEN[da].toLowerCase()}, and the result is <b class={mauT(lai)}>{tr(lai)}</b>. {Object.keys(TEN).filter((k) => k !== da).map((k, j) => `${j ? 'and if you’d' : 'If you’d'} ${NEU[k]}, it would have been ${tr(laiCa(c, k))}`).join(', ')}.</p>
          {!het && <div class="actions"><button type="button" class="btn led solid" onClick={() => di(chon.length)}>Next company</button></div>}
        </div>
      )}
      {het && (
        <>
          <table class="quote b15-bang">
            <thead><tr><th scope="col" /><th scope="col">You</th><th scope="col">Always buy more</th><th scope="col">Always cut</th></tr></thead>
            <tbody>{[['Chart only', 0, 3], ['With the news', 3, 6]].map(([t, a, b]) => (
              <tr key={t}><th scope="row">{t}</th>{[tong(a, b), tong(a, b, () => 'them'), tong(a, b, () => 'cat')].map((v, j) => <td key={j} class={mauT(v)}>{signed(v, 1)}</td>)}</tr>
            ))}</tbody>
          </table>
          <p class="fine">Total profit or loss on the three companies in each group, in million VND, before fees.</p>
          <p>The chart does tell you something, but not much. If all you look at is how far the price fell over the last 15 days, the best you can do is get 69% of 1,000 simulated companies right, and flipping a coin already gets you 50%. To do better, you have to find out how the business is doing. In real life, the news is rarely as clear as it is here.</p>
          <TableView title="See the three choices on 500 companies of each kind" head={['Average, million VND', ...Object.values(TEN)]}
            rows={['Company is fine', 'Company in trouble'].map((ten, k) => [ten, ...Object.keys(TEN).map((x) => signed(trungBinhCa()[k][x], 1))])} />
        </>
      )}
    </section>
  );
}

const DOAN = [{ v: 'nhieu', ten: 'Much smaller' }, { v: 'it', ten: 'A bit smaller' }, { v: 'khong', ten: 'No smaller' }];
function Ca3({ doan, keep, unlock, read }) {
  const [d, setD] = useState(doan), p = useTien(doan, 900);
  const hang = (hong) => LUAT.map((l) => { const x = namTram(l.id, hong); return { id: l.id, ten: l.ten, note: `${num(x.lenh, 1)} trades`, v: Math.abs(x.ret) * 100, tone: mau(x.ret) }; });
  const a = namTram('khong', true), b = namTram('lai', true), c = namTram('nghi', true), dau = (ds, s) => (v) => `${s}${num(v, 1)}%`;
  return (
    <section class="board">
      <div class="board-head"><h3>Part 3: the algorithm doesn’t read the news</h3><span>{SO_LAN} runs, 250 days each</span></div>
      <p class="lead-in">The algorithm only sees prices. Its rule is to buy when the price falls to 76,500 and sell when it rises to 85,000. Partway through, the company gets into trouble and the algorithm has no idea, so on average it loses {pct(-a.ret, 1)}. Now you add a <Term k="catlo">stop-loss</Term> to the rule: <b>cut the loss at 10%, and buy again when the price looks cheap.</b></p>
      <Segments label="What happens to the average loss?" value={doan ?? d} options={DOAN} onChange={setD} disabled={!!doan} />
      {!doan ? <div class="actions"><button type="button" class="btn led solid" disabled={!d} onClick={() => { keep({ doan: d }); unlock(); }}>Run it {SO_LAN} times</button></div> : (
        <div class="verdict b14-loi">
          <p><b>It’s no smaller. The average loss is {pct(-b.ret, 1)}, worse than before. {doan === 'khong' ? 'You guessed right.' : `You guessed ${DOAN.find((x) => x.v === doan).ten.toLowerCase()}.`}</b> After cutting the loss, the algorithm compares the price with the old 85,000, decides it’s still cheap, buys again and has to cut again. One big loss turns into {num(b.lo, 1)} smaller ones on average.</p>
          <div class="two">
            <figure><figcaption>When the company gets into trouble</figcaption><Bars label="Average loss when the company gets into trouble" tien={p} rows={hang(true)} fmt={dau(0, '−')} max={20} /></figure>
            <figure><figcaption>When the company is fine</figcaption><Bars label="Average gain when the company is fine" tien={p} rows={hang(false)} fmt={dau(0, '+')} max={20} /></figure>
          </div>
          <p>If it cuts once and then stops trading, the loss is down to {pct(-c.ret, 1)}, and it gives up very little when the company is fine. Stopping here means the algorithm waits until you’ve estimated the intrinsic value again.</p>
          <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
        </div>
      )}
    </section>
  );
}

function Choi({ guess, play = {}, keep, unlock, read }) {
  const chon = play.chon ?? [], xong1 = play.buoc === 2;
  return (
    <div class="b14-ca">
      <Ca1 guess={guess} play={play} keep={keep} />
      {xong1 ? <Ca2 chon={chon} keep={keep} /> : <p class="fine">Part 2 opens once you’ve shown the whole chart.</p>}
      {chon.length === CA.length && <Ca3 doan={play.doan} keep={keep} unlock={unlock} read={read} />}
      <p class="fine">The FPT prices were read off Figure 04 in the book (<Page n="46" />), so they can be off by about 100 VND. This is not advice to buy or sell FPT. Parts 2 and 3 are simulated{play.doan !== undefined && ' and built so that the price always drifts back toward the real value. Nothing guarantees that in a real market'}.{chon.length === CA.length && ' The six companies in part 2 are simply the first three runs of each kind. Nobody hand-picked them.'}</p>
    </div>
  );
}

export default function Bai15() {
  return (
    <LessonShell id={15}
      intro={
        <div class="prose">
          <p>It’s FPT stock in 2022 again, but this time you’re not following the momentum. You’ve studied the business yourself and put its <Term k="giatrinoitai">intrinsic value</Term> at 85,000 VND per share.</p>
          <p>On 24 February the price drops to 75,000, which is cheaper than your estimate, so you buy. Now you have to leave a sell order in place, because you won’t be sitting there watching the price.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Where do you put your sell order?',
        options: [
          { id: '85', text: '85,000, exactly what I think it’s worth' },
          { id: '95', text: '95,000, because prices tend to overshoot' },
          { id: '100', text: '100,000, as the book’s table suggests' },
        ],
        say: (g) => `sell at ${g},000 VND`,
      }}
      sim={(p) => <Choi {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === '85' && 'You sold at 85,670 and then watched the price climb to 95,560. '}
            {g === '95' && 'Your order at 95,000 filled, and after that the price only rose another 560 VND. '}
            {g === '100' && <>The 100,000 in the book’s table (<Page n="47" />) was never reached in the book’s own Figure 04. </>}
            The three selling prices gave very different results, all from one idea: a price that strays too far comes back.
          </p>
          <p>That is <Term k="hoiquy">mean reversion</Term>. A large company hardly changes within a week or even a month, but its stock price never sits still. So investors who use this strategy buy when the price is far below the intrinsic value and sell when it’s far above (<Page n="46" />).</p>
          <p>The hard part is estimating that value. On the same chart, someone who says 65,000 stays out, and someone who says 115,000 buys and holds (<Page n="47" />). Your estimate can be wrong, so you only buy when the price is well below it. That gap is a <Term k="bienantoan">margin of safety</Term>, which the book doesn’t mention.</p>
          <p>The value also changes with the economy, government policy and competitors. When it drops, a falling price just looks cheaper to the rule, so someone has to redo the estimate. The book’s biggest worry is that you could study for years and still have no reliable way to value a company (<Page n="48" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>If your desk runs mean reversion, the algorithm will work out the normal level by averaging past prices, instead of using a figure like 85,000. Keep two more rules in mind: how big a loss has to be before you cut it, and when you’re allowed to buy again afterward.</p>
          <p>In lesson 40, a faster desk moves in while your algorithm is trading real money, and you have to notice when your edge is gone.</p>
        </>
      }
    />
  );
}
