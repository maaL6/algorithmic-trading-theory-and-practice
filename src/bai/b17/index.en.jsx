import { useMemo, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { money, num, signed } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { chayPhien, DICH, DIEM_DONG, GIUA, HAT, KHONG_CHAN, motVong, MUC, PHI, PHIEU, PHUT, SO_PHIEN, trungBinh } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b17.css';

const diem = (d) => `${num(d, 1)} points`;
const mau = (x) => (x > 0.05 ? 'up' : x < -0.05 ? 'down' : 'tc');
const tien = (x) => { const t = money(Math.round(x * DIEM_DONG / 1000) * 1000); return x > 0.005 ? `+${t}` : t; };
const TEN_TRAN = { [KHONG_CHAN]: 'No limit', 10: '10 contracts', 3: '3 contracts' };
const lan = (n) => `${num(n)} ${n === 1 ? 'time' : 'times'}`;
const hopDong = (n) => `${num(n)} ${Math.round(n) === 1 ? 'contract' : 'contracts'}`;

// Tick marks for the y axis, for any range of numbers.
function vach(lo, hi) {
  const rong = Math.max(hi - lo, 4), buoc = [1, 2, 5, 10, 20, 50, 100, 200, 500].find((s) => rong / s <= 5.5) ?? 1000;
  const a = Math.floor((lo - rong * 0.04) / buoc) * buoc, b = Math.ceil((hi + rong * 0.04) / buoc) * buoc, ticks = [];
  for (let t = a; t <= b + 1e-9; t += buoc) ticks.push(t);
  return { min: a, max: b, ticks };
}

// p: phiên đã chạy được bao nhiêu phần, 1 là chạy xong.
function HaiBieuDo({ x, chu, p }) {
  const den = p === 1 ? undefined : p * PHUT;
  const cong = x.dau.ho.map((h, i) => h + x.dau.treo[i]);
  const mt = [...x.dau.ho, ...x.dau.treo, ...cong];
  const diemCua = (a) => a.map((v, i) => [i, v]);
  const truc = { min: 0, max: PHUT, ticks: [0, 60, 120, 180, 240], fmt: (v) => num(v), label: 'Minutes into the session' };
  return (
    <div class="two">
      <figure>
        <figcaption>Money made, in points. The solid white line is what the spread brought in, after fees. The dashed line is the gain or loss on the contracts you were holding. The colored line is the two added together, and the yellow line is break-even.</figcaption>
        <LineChart height={250} label={`${chu}. The spread brought in ${signed(x.ho, 1)} points, the contracts held made ${signed(x.treo, 1)} points, total ${signed(x.tong, 1)} points.`}
          series={[{ id: 'c', name: 'total', tone: mau(x.tong), points: diemCua(cong) }, { id: 'h', name: 'spread', tone: 'white', points: diemCua(x.dau.ho) }, { id: 't', name: 'contracts held', tone: 'dash', points: diemCua(x.dau.treo) }]} den={den}
          tipX={(v) => <em>Minute {num(v)}</em>} x={truc} y={{ ...vach(Math.min(...mt), Math.max(...mt)), fmt: (v) => num(v), tip: (v) => `${signed(v, 1)}` }} refs={[0]} />
      </figure>
      <figure>
        <figcaption>Contracts you were holding. Above the yellow line you were <Term k="vithemua">long</Term>, below it you were <Term k="vitheban">short</Term>.</figcaption>
        <LineChart height={250} label={`Contracts held over time, ${num(x.omMax)} at most and ${num(x.om)} at the end of the session.`}
          series={[{ id: 'o', name: 'contracts', tone: 'white', points: diemCua(x.dau.om) }]} den={den}
          tipX={(v) => <em>Minute {num(v)}</em>} x={truc} y={{ ...vach(Math.min(...x.dau.om), Math.max(...x.dau.om)), fmt: (v) => num(v), tip: (v) => num(v) }} refs={[0]} />
      </figure>
    </div>
  );
}

function BanChao({ guess, play, keep, unlock, unlocked, read }) {
  const d0 = PHIEU[guess], b0 = Math.round(d0 * 10);
  const em = play?.em ?? [b0], giu = play?.giu ?? null, chieu = play?.chieu ?? [];
  const [b, setB] = useState(giu ?? em[em.length - 1]);
  const d = b / 10, daChay = em.includes(b);
  const x = useMemo(() => chayPhien('em', d, KHONG_CHAN, HAT.em, true), [d]);
  const tb = daChay ? trungBinh('em', d, KHONG_CHAN) : null;
  const tot = em.reduce((a, c) => (trungBinh('em', c / 10, KHONG_CHAN).tong > trungBinh('em', a / 10, KHONG_CHAN).tong ? c : a));
  const con = Math.max(0, 3 - em.length), datDich = trungBinh('em', tot / 10, KHONG_CHAN).tong >= DICH;
  const tbPhieu = trungBinh('em', d0, KHONG_CHAN), p = useTien(em.length, 900);

  return (
    <>
      <div class="lead">
        <h2>A day as a market maker</h2>
        <p>Your algorithm always keeps two orders in the market, one to buy below the mid price and one to sell above it, for 1 contract each. It starts out at the distance you guessed.</p>
        <p>The desk wants an average of at least {DICH} points per quiet session. Try at least three distances, then settle on one.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Part 1: find the most profitable distance</h3><span>Prices and traders are simulated</span></div>
        <div class="controls"><Slider label="Distance from the mid price" min={0.1} max={2} step={0.1} value={d} fmt={diem} disabled={giu !== null} onInput={(v) => setB(Math.round(v * 10))} /></div>
        <div class="table-scroll">
          <table class="quote b17-gia">
            <caption class="sr">Your two prices at {diem(d)} from the mid price</caption>
            <thead><tr><th scope="col">You buy at</th><th scope="col">Mid price</th><th scope="col">You sell at</th><th scope="col">Round trip, after fees</th></tr></thead>
            <tbody><tr><td>{num(GIUA - d, 1)}</td><td class="tc">{num(GIUA, 1)}</td><td>{num(GIUA + d, 1)}</td><td class={mau(motVong(d))}>{signed(motVong(d), 2)}</td></tr></tbody>
          </table>
        </div>
        {giu === null && <div class="actions">
          <button type="button" class={`btn led ${daChay ? '' : 'solid'}`} disabled={daChay} onClick={() => keep({ em: [...em, b] })}>{daChay ? `You’ve run ${diem(d)}` : `Run a quiet session at ${diem(d)}`}</button>
          <span class="hint">{!daChay ? 'These are the prices at the open. As the mid price moves, the algorithm moves both orders with it to keep this distance.' : con > 0 ? `Move the slider to another distance. You have at least ${con} more to try.` : datDich ? 'You’ve met the target. Settle on a distance below, or keep trying.' : `Your best distance so far makes ${signed(trungBinh('em', tot / 10, KHONG_CHAN).tong, 1)} points. Try another one.`}</span>
        </div>}
        {daChay && <>
          <div class="stats">
            <Stat label="Orders filled this session" value={num(x.khop)} note={`${num(x.mua)} buys, ${num(x.ban)} sells`} />
            <Stat label="Profit or loss this session" value={`${signed(x.tong, 1)} points`} tone={mau(x.tong)} note={tien(x.tong)} />
            <Stat label={`Average of ${SO_PHIEN} quiet sessions`} value={`${signed(tb.tong, 1)} points`} tone={mau(tb.tong)} note={`${tien(tb.tong)} per session`} />
            <Stat label="Losing sessions" value={`${num(tb.lo)}/${SO_PHIEN}`} note="at this distance" />
          </div>
          <HaiBieuDo x={x} p={p} chu={`Quiet session, orders ${diem(d)} from the mid price`} />
        </>}
        <NhatKy label="Distances you’ve run in a quiet session" cot={['Distance', 'Fills per session', 'Round trip, after fees', `Average of ${SO_PHIEN} sessions`]}
          dong={[...em].sort((a, c) => a - c).map((c) => { const t = trungBinh('em', c / 10, KHONG_CHAN); return { id: c, tone: mau(t.tong), o: [`${diem(c / 10)}${c === b0 ? ' (your guess)' : ''}`, num(t.khop, t.khop < 10 ? 1 : 0), `${signed(motVong(c / 10), 2)} points`, `${signed(t.tong, 1)} points`] }; })} />
        <div class="verdict">
          <p>You guessed <b>{diem(d0)}</b>. At that distance you get {num(tbPhieu.khop, tbPhieu.khop < 10 ? 1 : 0)} fills per session on average and {tbPhieu.tong >= 0 ? 'make' : 'lose'} <b class={mau(tbPhieu.tong)}>{num(Math.abs(tbPhieu.tong), 1)} points</b>.{' '}
            {guess === 'sat' && 'It gets the most fills of the four choices, and it’s the only one that loses money, because each round trip earns 0.2 points and pays 0.43 in fees.'}
            {guess === 'vua' && 'That’s a profit, but more than two thirds of the spread goes to fees.'}
            {guess === 'xa' && 'It gets far fewer fills than 0.1 points and still makes money, because each round trip keeps 0.77 points after fees.'}
            {guess === 'ratxa' && 'Each round trip earns a lot, but in most sessions nobody trades with you at all.'}
          </p>
          {giu === null && con === 0 && datDich && <div class="actions"><button type="button" class="btn led solid" onClick={() => { setB(tot); keep({ giu: tot }); }}>Settle on {diem(tot / 10)} and go to the next day</button></div>}
        </div>
      </div>
      {giu !== null && <PhienChieu d={giu / 10} chieu={chieu} keep={keep} unlock={unlock} unlocked={unlocked} read={read} />}
      <p class="fine">How many people trade and how much the price moves are assumptions made for this lesson, not market measurements. The 0.43-point fee is based on 2026 fee schedules. The session on the charts was picked because its result is fairly close to the average of all {SO_PHIEN}. A single session can come out very differently, so go by the average.</p>
    </>
  );
}

function PhienChieu({ d, chieu, keep, unlock, unlocked, read }) {
  const [tran, setTran] = useState(chieu[chieu.length - 1] ?? KHONG_CHAN);
  const da = chieu.includes(tran), chuTran = tran === KHONG_CHAN ? 'no limit' : `limit of ${tran} contracts`;
  const x = useMemo(() => chayPhien('chieu', d, tran, HAT.chieu, true), [d, tran]);
  const tb = da ? trungBinh('chieu', d, tran) : null;
  const chay = () => { const next = [...chieu, tran]; keep({ chieu: next }); if (next.length >= 2) unlock(); };
  const an = trungBinh('em', d, KHONG_CHAN).tong, p = useTien(chieu.length, 900);
  return (
    <div class="board b17-viec">
      <div class="board-head"><h3>Part 2: a one-sided session</h3><span>Prices and traders are simulated</span></div>
      <p class="lead-in">There’s good news the next morning. For every four buyers there is only one seller, and the mid price creeps up all session. Your algorithm still keeps orders on both sides, {diem(d)} from the mid price. Before the market opens, you can set one rule: how many contracts it may hold in either direction.</p>
      <div class="controls"><Segments label="Most contracts it may hold" value={tran} options={[KHONG_CHAN, 10, 3].map((v) => ({ v, ten: TEN_TRAN[v] }))} onChange={setTran} /></div>
      <div class="actions">
        <button type="button" class={`btn led ${da ? '' : 'solid'}`} disabled={da} onClick={chay}>{da ? 'You’ve run this limit' : `Run the one-sided session, ${chuTran}`}</button>
        {da && chieu.length < 2 && <span class="hint">Pick another limit and run the very same session again.</span>}
      </div>
      {da && <>
        <div class="stats">
          <Stat label="You sold" value={lan(x.ban)} note={`and bought ${lan(x.mua)}`} />
          <Stat label="Held at the end" value={hopDong(Math.abs(x.om))} note={x.om < 0 ? 'all short' : 'all long'} />
          <Stat label="Profit or loss this session" value={`${signed(x.tong, 0)} points`} tone={mau(x.tong)} note={tien(x.tong)} />
          <Stat label={`Average of ${SO_PHIEN} sessions like this`} value={`${signed(tb.tong, 0)} points`} tone={mau(tb.tong)} note={`${num(tb.lo)} of ${SO_PHIEN} lost money`} />
        </div>
        <HaiBieuDo x={x} p={p} chu={`One-sided session, ${chuTran}`} />
        <p>The mid price went from {num(GIUA)} to {num(GIUA + x.gia, 1)}. The spread still brought in {signed(x.ho, 1)} points, but the contracts you were holding were on the wrong side of that move and lost {num(Math.abs(x.treo), 0)} points.</p>
      </>}
      {chieu.length > 0 && <NhatKy label="Limits you’ve run in the one-sided session" cot={['Limit', 'Held at the end', `Average of ${SO_PHIEN} sessions`, 'Wipes out']}
        dong={[KHONG_CHAN, 10, 3].filter((t) => chieu.includes(t)).map((t) => { const m = trungBinh('chieu', d, t); return { id: t, tone: mau(m.tong), o: [TEN_TRAN[t], hopDong(m.om), `${signed(m.tong, 0)} points`, an > 0.05 ? `${num(Math.abs(m.tong) / an, 0)} quiet sessions` : 'can’t be made up'] }; })} />}
      {unlocked && <div class="verdict">
        <p><b>A limit doesn’t make this session profitable, but it decides how much you lose.</b> Every time someone buys from you, you’re short one more contract, and then the price goes up again.</p>
        <MoiMuc d={d} />
        <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
      </div>}
    </div>
  );
}

function MoiMuc({ d }) {
  const kq = useMemo(() => Object.fromEntries(['em', 'dong'].map((l) => [l, MUC.map((m) => [m, trungBinh(l, m, KHONG_CHAN).tong])])), []);
  return (
    <figure class="solo">
      <figcaption>Average profit per session at each distance from the mid price. The solid line is a quiet session, the dashed line is a volatile session with no trend. The yellow line is break-even.</figcaption>
      <LineChart height={250} label="Average profit by distance from the mid price. Quiet sessions do best at around 0.5 points, volatile sessions at around 1 to 1.5 points. At 0.1 points both lose money."
        series={[{ id: 'em', name: 'quiet', tone: 'white', points: kq.em, end: false }, { id: 'dong', name: 'volatile', tone: 'dash', points: kq.dong, end: false }]}
        marks={[{ x: d, label: `your choice, ${num(d, 1)}` }]} tipX={(v) => <em>{diem(v)} away</em>}
        x={{ min: 0.1, max: 2, ticks: [0.1, 0.5, 1, 1.5, 2], fmt: (v) => num(v, 1), label: 'Distance from the mid price (points)' }}
        y={{ min: -40, max: 80, ticks: [-40, 0, 40, 80], fmt: (v) => num(v), tip: (v) => `${signed(v, 1)} points` }} refs={[0]} />
      <p class="hint">Quiet sessions do best at around 0.5 points. On volatile days you have to move farther out, to around 1 to 1.5 points, and a session like that earns a lot more.</p>
      <TableView head={['Distance', 'Quiet session', 'Volatile session']} rows={MUC.map((m, i) => [diem(m), `${signed(kq.em[i][1], 1)}`, `${signed(kq.dong[i][1], 1)}`])} />
    </figure>
  );
}

const PHIEU_CHU = { sat: '0.1 points, the closest', vua: '0.3 points', xa: '0.6 points', ratxa: '2 points, the farthest' };
export default function Bai17() {
  return (
    <LessonShell id={17}
      intro={
        <div class="prose">
          <p>Your desk is trying out <Term k="taolap">market making</Term> on VN30 <Term k="hopdongtuonglai">futures</Term>. The price is around {num(GIUA)} points, and each <Term k="diem">point</Term> is worth 100,000 VND.</p>
          <p>You keep a buy order waiting below the <Term k="giagiua">mid price</Term> and a sell order waiting above it. Sellers in a hurry sell to you, and buyers in a hurry buy from you. When both orders fill, you earn the whole gap between your two prices, called the <Term k="chenhlechmuaban">spread</Term>, and pay {num(PHI, 2)} points in fees for the <Term k="vonggiaodich">round trip</Term>.</p>
          <p>Today the market is quiet. The session lasts 240 minutes.</p>
        </div>
      }
      slip={{
        title: 'How far from the mid price should each order be to make the most over the session?',
        options: [
          { id: 'sat', text: '0.1 points: the closest, so it fills all the time for a small profit' },
          { id: 'vua', text: '0.3 points: still plenty of fills, and more profit on each one' },
          { id: 'xa', text: '0.6 points: far fewer fills' },
          { id: 'ratxa', text: '2 points: it rarely fills, but each round trip brings in 4 points' },
        ],
        say: (g) => PHIEU_CHU[g],
      }}
      sim={(p) => <BanChao {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => {
        const t = trungBinh('em', PHIEU[g], KHONG_CHAN);
        return (
          <>
            <p>At {diem(PHIEU[g])} from the mid price, each round trip {motVong(PHIEU[g]) >= 0 ? 'makes' : 'loses'} {num(Math.abs(motVong(PHIEU[g])), 2)} points after fees, and a quiet session {t.tong >= 0 ? 'makes' : 'loses'} {num(Math.abs(t.tong), 1)} points on average. {g === 'xa' ? 'You picked the best range.' : g === 'sat' ? 'The more fills you get, the more often you pay the fee.' : 'The best range is around 0.5 to 0.6 points.'}</p>
            <p>Market making only pays when the spread is bigger than your costs. In Vietnam that’s rare at the best bid and ask, except on very volatile days. If you place your orders farther out, you get fewer fills but a better chance of success (<Page n="52–53" />).</p>
            <p>It also assumes that both sides get filled. In a one-sided session most of your fills are on the same side, so you hold more and more contracts while the price moves against you (<Page n="52" />). The limit from part 2 isn’t in the book.</p>
            <p>Don’t confuse market makers with <Term k="doilai">stock manipulators</Term>. Market makers keep real orders on both sides. Manipulators fake the trading and feed the rumors (<Page n="52" />).</p>
            <p>With stocks you need some on hand to sell, because shares you buy take time to arrive. Derivatives are easier, since you can buy and sell them the same day. Both need a fast, stable, automatic order system (<Page n="53" />).</p>
          </>
        );
      }}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>If you ever write a market-making bot, you’ll need three numbers: the distance from the mid price, the most contracts it may hold, and the fee for a round trip. Backtests often assume that a waiting order always gets filled, and all the profit in this strategy depends on that one assumption.</p>
          <HienNay k="tong-phi-phai-sinh-mot-vong" />
          <HienNay k="ban-trong-ngay" />
        </>
      }
    />
  );
}
