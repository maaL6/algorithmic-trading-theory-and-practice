import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { num, pct, signed, signedPct } from '../../core/format.js';
import { useTron } from '../../core/nhip.js';
import { FPT, NGAY, NGAY_HIEN } from './gia-fpt.js';
import { BieuDoNen } from './nen.jsx';
import { choiTay, CUOI, da, DUNG, luat, MUOI_NAM, NGUONG, NS, PHI, phongThu, SO_LAN, THEO, VE } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';

const mau = (x) => (x > 0.0005 ? 'up' : x < -0.0005 ? 'down' : 'tc');
const TRUC = { y: { min: 72000, max: 97000, ticks: [75000, 80000, 85000, 90000, 95000] }, vach: [{ t: 3, ten: '1 Mar' }, { t: 26, ten: '1 Apr' }, { t: 46, ten: '4 May' }] };
const dauLenh = (lenh) => lenh.flatMap((l) => [{ t: l.t0, v: l.mua, mua: true }, ...(l.treo ? [] : [{ t: l.t1, v: l.ban, mua: false }])]);
const NenFPT = (p) => <BieuDoNen nen={FPT} ngay={NGAY} {...TRUC} label={`FPT candlestick chart up to ${NGAY_HIEN[p.den ?? CUOI]}, closing at ${num(FPT[p.den ?? CUOI][3])} VND`} {...p} />;
const PHIEU = { mua: 'buy the next day', khong: 'stay out', cho: 'wait for 76,000 before buying' };

// Part 1: trade by hand, one day at a time.
function ChoiTay({ guess, play, keep }) {
  const den = play.den ?? DUNG, moc = play.moc ?? [], k = choiTay(moc, den), het = den === CUOI;
  const cuoi = k.lenh[k.lenh.length - 1], choVe = k.giu && den + 1 - cuoi.t0 < VE;
  const [lan, setLan] = useState(0), denVe = Math.round(useTron(den, lan, 900)); // mở nhiều phiên một lúc thì nến hiện dần
  const di = (n) => { if (n > 1) setLan(lan + 1); keep({ den: Math.min(CUOI, den + n) }); };
  const khop = () => keep({ moc: [...moc, den + 1], den: den + 1 });
  const treo = k.giu ? cuoi.ban / cuoi.mua - 1 : 0;
  return (
    <section class="board">
      <div class="board-head"><h3>Part 1: you do the trading</h3><span>FPT, {NGAY_HIEN[den]} 2022, {CUOI - den} {CUOI - den === 1 ? 'day' : 'days'} left</span></div>
      <p class="lead-in">The chart above stops at 28 March, and you chose to {PHIEU[guess]}. Now go through the days one at a time and trade as you go. Orders fill at the next day’s opening price. Shares you buy don’t reach your account until the afternoon of the second day after you buy them. Here you can only sell at the open, so the earliest you can sell is the morning of the third day. Every <Term k="vonggiaodich">round trip</Term> costs {pct(PHI, 2)} in taxes and fees.</p>
      <NenFPT den={denVe} dau={dauLenh(k.lenh).filter((d) => d.t <= denVe)} che="not shown yet" />
      <div class="stats">
        <Stat label="Your 100 million VND" value={`${num(100 * (1 + k.ret), 1)} million`} tone={mau(k.ret)} note={k.giu ? 'including the shares you hold' : 'all in cash'} />
        <Stat label="Holding" value={k.giu ? 'FPT' : 'Cash'} note={k.giu ? `bought at ${num(cuoi.mua)}` : moc.length ? `${moc.length / 2} ${moc.length === 2 ? 'round trip' : 'round trips'} done` : 'nothing bought yet'} />
        <Stat label="Change since you bought" value={k.giu ? signedPct(treo, 1) : 'none'} tone={k.giu ? mau(treo) : ''} note="before fees" />
        <Stat label="10-day momentum" value={signedPct(da(den, 10), 1)} tone={mau(da(den, 10))} note="compared with the close 10 days earlier" />
      </div>
      {!het ? (
        <div class="controls">
          <div class="btn-row">
            <button type="button" class="btn led solid" disabled={choVe || den + 1 >= CUOI} onClick={khop}>{k.giu ? 'Sell at the next open' : 'Buy at the next open'}</button>
            <button type="button" class="btn led" onClick={() => di(1)}>Show 1 day</button>
            <button type="button" class="btn led" onClick={() => di(5)}>Show 5 days</button>
          </div>
          {choVe && <p class="hint">Your shares haven’t reached your account yet. Show {VE - (den + 1 - cuoi.t0)} more {VE - (den + 1 - cuoi.t0) === 1 ? 'day' : 'days'} and you can sell.</p>}
        </div>
      ) : (
        <div class="verdict b14-loi">
          <p><b>{moc.length ? `You ${k.ret >= 0 ? 'made' : 'lost'} ${pct(Math.abs(k.ret), 1)} after fees.` : 'You stayed out the whole time, so you made nothing and lost nothing.'}</b> From 28 March the price kept climbing until it closed at 93,840 on 14 April. Then it gave all of that back, down to 75,870 on 16 May. Anyone who thought it had further to go was right for twelve trading days. Anyone afraid of buying the top was right after that.</p>
          <p>If you’d bought at the open on 29 March and held to the end, the result would be {signedPct(choiTay([23], CUOI).ret, 1)}. The hard part is selling, and when you made your choice you hadn’t decided when you would sell. In part 2, a rule written in advance decides both.</p>
        </div>
      )}
    </section>
  );
}

// Part 2: hand it to an algorithm, then change one number.
const DEP_NHAT = Math.max(...NS.flatMap((n) => NGUONG.map((g) => luat(n, g).ret)));
const DOAN2 = [{ v: 'nhu-cu', ten: 'About the same' }, { v: 'hon', ten: 'A bigger gain' }, { v: 'lo', ten: 'A loss' }];
function MayChay({ play, keep }) {
  const [n, setN] = useState(play.n ?? 10), [ng, setNg] = useState(play.nguong ?? 0.05), [d, setD] = useState();
  const doan = play.doan, k = luat(doan ? n : 10, doan ? ng : 0.05), cu = luat(10, 0.05).ret, moi = luat(20, 0.05).ret;
  return (
    <section class="board">
      <div class="board-head"><h3>Part 2: let an algorithm do it</h3><span>The same 62 days of FPT</span></div>
      <p class="lead-in">Here is the rule. When the price is above the price N days earlier by more than a threshold, buy. When it drops below the price N days earlier, sell. With N = 10 and a 5% threshold, the algorithm buys on 29 March, sells on 22 April and makes {pct(cu, 1)} after fees.</p>
      {!doan ? (
        <>
          <NenFPT dau={dauLenh(k.lenh)} />
          <Segments label="What happens if you only change N from 10 to 20?" value={d} options={DOAN2} onChange={setD} />
          <div class="actions"><button type="button" class="btn led solid" disabled={!d} onClick={() => { keep({ doan: d, n: 20 }); setN(20); }}>Change N to 20</button></div>
        </>
      ) : (
        <>
          <div class="b14-hai">
            <Segments label="N, how many days to look back" value={n} options={NS} onChange={(v) => { setN(v); keep({ n: v }); }} />
            <Segments label="Threshold for buying" value={ng} options={NGUONG.map((v) => ({ v, ten: pct(v) }))} onChange={(v) => { setNg(v); keep({ nguong: v }); }} />
          </div>
          <NenFPT dau={dauLenh(k.lenh)} />
          <p>N = {n}, threshold {pct(ng)}: {k.lenh.length} {k.lenh.length === 1 ? 'round trip' : 'round trips'}, <b class={mau(k.ret)}>{signedPct(k.ret, 1)}</b> after fees.{' '}
            {k.lenh.map((l) => `Bought ${NGAY_HIEN[l.t0]} at ${num(l.mua)}, ${l.treo ? 'still held at the end' : `sold ${NGAY_HIEN[l.t1]} at ${num(l.ban)}`}.`).join(' ')}</p>
          <div class="verdict">
            <p><b>N = 20 {moi < 0 ? 'loses' : 'makes'} {pct(Math.abs(moi), 1)}. {doan === 'lo' ? 'You guessed right.' : `You guessed ${doan === 'hon' ? 'a bigger gain' : 'about the same'}.`}</b> It’s the same idea on the same stock, and changing one number turned a gain into a loss. Here are all 12 combinations:</p>
          </div>
          <table class="quote b14-o">
            <thead><tr><th scope="col">N</th>{NGUONG.map((g) => <th key={g} scope="col" class={g === ng ? 'dang' : ''}>{pct(g)} threshold</th>)}</tr></thead>
            <tbody>{NS.map((x) => <tr key={x}><th scope="row" class={x === n ? 'dang' : ''}>{x} days</th>{NGUONG.map((g) => { const r = luat(x, g).ret; return <td key={g} class={`${mau(r)} ${x === n && g === ng ? 'dang' : ''}`}>{signedPct(r, 1)}</td>; })}</tr>)}</tbody>
          </table>
          <p class="hint">Each combination made only 1 to 3 round trips, far too few to prove anything. If you picked the {signedPct(DEP_NHAT, 1)} one because it looks best, all you’d have found is the numbers that happen to suit this stretch of prices. That is <Term k="quakhop">overfitting</Term>, and lessons 34 and 35 come back to it.</p>
        </>
      )}
    </section>
  );
}

// Part 3: a market you build yourself, with as much momentum as you like.
const chuTheo = (v) => (v === 0 ? '0%' : `${signed(v, 2)}%`);
function PhongThu({ play, keep, unlock, read }) {
  const [v, setV] = useState(play.theo ?? 0), r = phongThu(v), thay = play.thay;
  const cuoi = r.von[MUOI_NAM], points = useMemo(() => r.von.filter((_, i) => i % 25 === 0).map((x, i) => [i / 10, x * 100]), [v]);
  const thu = (x) => { const k = Math.round(x * 100) / 100; setV(k); };
  const tha = (x) => { const k = Math.round(x * 100) / 100, co = phongThu(k).tb > 0; keep({ theo: k, ...(co ? { thay: true } : {}) }); if (co) unlock(); };
  return (
    <section class="board">
      <div class="board-head"><h3>Part 3: build your own market</h3><span>Simulated prices, 10 years, {SO_LAN} runs</span></div>
      <p class="lead-in">One good-looking chart proves nothing, so now you build a market yourself and decide whether it has momentum. The slider answers this question: if the price rises 1% today, how much more does it rise tomorrow, on average? The rule still looks back 10 days, but without a threshold, to keep things simple. <b>Move the slider until the rule starts making money.</b></p>
      <div class="controls"><Slider label="If today is up 1%, tomorrow averages" min={THEO[0]} max={THEO[THEO.length - 1]} step={0.05} value={v} onInput={thu} onChange={tha} fmt={chuTheo} /></div>
      <div class="stats">
        <Stat label="Return per year" value={signedPct(r.tb, 1)} tone={mau(r.tb)} note={`average of ${SO_LAN} runs`} />
        <Stat label="Runs that made money" value={`${r.lai}/${SO_LAN}`} />
        <Stat label="Round trips" value={`${num(r.vong)} a year`} />
        <Stat label="Taxes and fees alone" value={`−${pct(r.vong * PHI, 1)}`} tone="down" note="a year" />
      </div>
      <figure class="solo">
        <figcaption>Capital in the run closest to the average, starting from 100. The yellow line is the starting capital.</figcaption>
        <LineChart height={220} label={`After 10 years, 100 has become ${num(cuoi * 100)}`} series={[{ id: 'v', name: 'capital', tone: cuoi > 1 ? 'up' : 'down', points }]} tipX={(x) => <em>Year {num(x, 1)}</em>}
          x={{ min: 0, max: 10, ticks: [0, 2, 4, 6, 8, 10], fmt: num, label: 'Year' }} y={{ min: 10, max: 210, log: true, ticks: [12, 25, 50, 100, 200], fmt: num, tip: num }} refs={[100]} />
      </figure>
      {thay ? (
        <div class="verdict">
          <p><b>The rule doesn’t make money until around 0.15%.</b> At 0%, today’s price tells you nothing about tomorrow, and the rule loses {pct(Math.abs(phongThu(0).tb), 1)} a year, mostly to taxes and fees. On the negative side, prices tend to turn back, and that is where the rule loses the most.</p>
          <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
        </div>
      ) : <p class="hint">Move the slider and let go to record the level you tried.</p>}
      <TableView title="See the result at each level" head={['Tomorrow averages', 'Return per year', 'Runs that made money']} rows={(thay ? THEO : [v]).map((x) => [chuTheo(x), signedPct(phongThu(x).tb, 1), `${phongThu(x).lai}/${SO_LAN}`])} />
    </section>
  );
}

function Choi({ guess, play = {}, keep, unlock, read }) {
  const ca1 = play.den === CUOI;
  return (
    <div class="b14-ca">
      <ChoiTay guess={guess} play={play} keep={keep} />
      {ca1 ? <MayChay play={play} keep={keep} /> : <p class="fine">Part 2 opens once you’ve shown the whole chart.</p>}
      {ca1 && play.doan && <PhongThu play={play} keep={keep} unlock={unlock} read={read} />}
      <p class="fine">The FPT prices were read off Figure 04 in the book (<Page n="46" />), so they can be off by about 100 VND. They are <Term k="giadieuchinh">adjusted prices</Term>, lower than what the price board showed at the time. All orders are simulated, and part 3 lets you trade right at the close. None of this is advice to buy or sell FPT.</p>
    </div>
  );
}

export default function Bai14() {
  return (
    <LessonShell id={14}
      intro={
        <div class="prose">
          <p>It’s 28 March 2022. You have 100 million VND in cash and you’re watching FPT stock. For a month the price has hovered around 76,000 VND. Today it closed at 79,680 VND, 6.4% higher than ten trading days ago. Below is the <Term k="nen">candlestick chart</Term> up to the end of today, with one candle per trading day.</p>
          <div class="board b14-dau-bai"><NenFPT den={DUNG} che="not shown yet" cao={220} /></div>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'What do you do the next day?',
        options: [
          { id: 'mua', text: 'Buy right away, because the rise has just started' },
          { id: 'khong', text: 'Stay out, because after a rise like this you may be buying the top' },
          { id: 'cho', text: 'Wait for it to fall back to 76,000, then buy' },
        ],
        say: (g) => PHIEU[g],
      }}
      sim={(p) => <Choi {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 'mua' && 'You went with the rise, and the price climbed another 18% in twelve trading days. '}
            {g === 'khong' && 'You were afraid of buying the top, so you missed the 18% it gained over the next twelve trading days. '}
            {g === 'cho' && 'The price did come back to 76,000, but not until 10 May, after closing as high as 93,840. '}
            <Term k="quantinh">Price momentum</Term> means buying something because it’s going up. You pay a high price and count on selling at an even higher one (<Page n="44" />).
          </p>
          <p>A price goes up when demand is greater than supply (<Page n="43" />). But why would a rising price keep rising? The book gives two reasons (<Page n="44" />). First, investors often overreact to news. Second, the news doesn’t reach everyone at the same time. Early investors buy first, and slower ones buy later at a higher price, which keeps the trend going.</p>
          <p>Nothing guarantees that a trend will last, though. A new uptrend can be cut short by the next piece of bad news (<Page n="45" />). Part 3 also showed something the book doesn’t mention: momentum can be real and still too weak to cover the fees.</p>
          <p>The book compares a rising price to a coin thrown into the air (<Page n="43" />). It’s a good picture, except that a coin starts slowing down the moment it leaves your hand. The book says it speeds up for the first few seconds (<a href="#/dinh-chinh">errata</a>).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>If your desk runs price momentum, N and the buying threshold from part 2 are the two <Term k="thamso">parameters</Term> you’ll adjust in lesson 34. Keep that table of 12 results in mind when you get there.</p>
          <HienNay k="ban-khong" gon />
          <HienNay k="tong-phi-co-phieu-mot-vong" />
        </>
      }
    />
  );
}
