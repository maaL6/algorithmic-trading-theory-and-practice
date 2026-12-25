import { useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num, signed } from '../../core/format.js';
import { chayDu, chayTuan, dat, KY_QUY, matKhiLoi, MAX, MIN, NGAY, NGAY_LOI, NGAY_NGAN, nguoi, NGUOC, SO_NGUOI, SO_TUAN, soHopDong, THANG, THUA, VONG_NGAY } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import { ConDung } from './con-dung.jsx';
import './b60.css';

const tr = (nghin, d = 1) => `${num(nghin / 1000, d)} million`;
const hd = (n) => `${num(n)} ${n === 1 ? 'contract' : 'contracts'}`;
const Tien = (p) => <Slider min={MIN} max={MAX} step={1} fmt={(v) => `${num(v)} million`} {...p} />;
const Lai = ({ v }) => <span class={v > 0 ? 'up' : 'down'}>{signed(v / 1000, 1)}</span>;

function KeNgay({ d }) {
  if (d.loi) return <>System error, {hd(d.loi.so)} opened <Lai v={-d.loi.mat} /></>;
  return <span class="b60-vong">{d.vong.map((t, i) => <Lai key={i} v={t ? THANG : THUA} />)}{d.tuChoi && <span>order rejected</span>}</span>;
}
function LoiKe({ d }) {
  const x = d.cuoi - d.dau, thang = d.vong.filter(Boolean).length, thua = d.vong.length - thang;
  if (d.loi) return (
    <p><b>Thursday, 10:12. The system never receives the fill message.</b> It thinks the order didn’t go out, so it keeps sending it until the account runs out of margin. By then it has opened {hd(d.loi.so)}. The price moves {NGUOC} points against you before you can stop the system and close the position by hand, and you lose {tr(d.loi.mat)} VND. {d.loi.so === 1 ? 'You only had the money for one contract, so the broker rejected all the repeat orders.' : `If you had deposited just enough for one contract, you would have lost only ${tr(matKhiLoi(KY_QUY))}.`}</p>
  );
  if (d.tuChoi) return <p><b>Your broker rejects the next order to open a position.</b> You have {tr(d.cuoi, 2)} VND left, {KY_QUY - d.cuoi < 1000 ? `${num((KY_QUY - d.cuoi) * 1000)} VND` : tr(KY_QUY - d.cuoi)} short of the margin. The algorithm is still running and the log keeps filling up, but your trial week ends on {NGAY[d.i]}.{d.vong.length || d.i ? '' : ' You never got to make a trade.'}</p>;
  return <p>{num(thang)} {thang === 1 ? 'win' : 'wins'} and {num(thua)} {thua === 1 ? 'loss' : 'losses'}. {x > 0 ? `You’re up ${tr(x)} VND for the day` : x < 0 ? `You’re down ${tr(-x)} VND for the day` : 'You break even for the day'}.</p>;
}

function ChonLai({ p, keep, unlock, unlocked, chay }) {
  const [t, setT] = useState(p.nap), du = chayDu(t), so = soHopDong(t * 1000), ok = dat(t);
  return (
    <div class="board">
      <div class="board-head"><h3>Find a more sensible amount</h3><span>Simulation of {num(SO_TUAN)} different weeks</span></div>
      <div class="controls"><Tien id="b60-lai" label="Deposit (VND)" value={t} onInput={setT} /></div>
      <div class="stats b60-ba">
        <Stat label="Completed all 15 trades" value={`${num(du)} ${du === 1 ? 'week' : 'weeks'}`} note={`out of ${num(SO_TUAN)}, with no system error`} />
        <Stat label="An error can open" value={hd(so)} note="until the margin runs out" />
        <Stat label={`Loss on an ${NGUOC}-point move`} value={tr(matKhiLoi(t * 1000))} tone={so ? 'down' : undefined} note="against you, fees included" />
      </div>
      <p class="hint">{ok ? 'This leaves enough cushion for the whole week, and if the system fails it can still open only one contract.' : so > 1 ? `This is enough money for ${num(so)} contracts, so a system error will open all ${num(so)}. Bring it down.` : so < 1 ? 'This isn’t enough margin for one contract.' : `With this amount, only ${num(du)} of ${num(SO_TUAN)} weeks get through all 15 trades. You need at least 950.`}</p>
      <div class="actions">
        <button type="button" class={`btn led ${ok ? '' : 'solid'}`} disabled={t === p.nap} onClick={() => chay(t)}>{t === p.nap ? `Already run with ${num(t)} million` : `Run this week again with ${num(t)} million`}</button>
        <button type="button" class={`btn led ${ok ? 'solid' : ''}`} disabled={!ok || unlocked} onClick={() => { keep({ chot: t }); unlock(); }}>{unlocked ? `Locked in ${num(p.chot ?? t)} million` : `Lock in ${num(t)} million`}</button>
      </div>
    </div>
  );
}

function CaNghin({ p, keep, read }) {
  const k = p.tuan ?? 1, d = nguoi(k);
  return (
    <div class="board">
      <div class="board-head"><h3>{num(SO_NGUOI)} people try out this algorithm</h3><span>Simulated, one contract each</span></div>
      <div class="controls"><Segments label="After" value={k} options={[{ v: 1, ten: '1 week' }, { v: 4, ten: '4 weeks' }, { v: 12, ten: '12 weeks' }]} onChange={(v) => keep({ tuan: v })} /></div>
      <div class="stats b60-ba">
        <Stat label="In profit" value={`${num(d.lai)} people`} note={`out of ${num(SO_NGUOI)}`} />
        <Stat label="Average per person" value={`${signed(d.tb / 1000, 1)} million`} tone="down" note="even though the service is free" />
        <Stat label="Average per trade" value={`${signed((THANG + THUA) * 500)} VND`} tone="down" note="exactly the fees, tax and slippage" />
      </div>
      <p class="verdict">{k === 1 ? <><b>After the first week, {num(d.lai)} people are in profit.</b> They ran the same algorithm as everyone who lost money, and they got luckier. Pick 4 weeks, then 12 weeks, to see how many are left.</> : k === 4 ? <><b>After four weeks, only {num(d.lai)} people are in profit.</b> The more trades you make, the more good and bad luck cancel out, while every trade still pays its fees.</> : <><b>After twelve weeks, nobody is in profit.</b> The average person has lost almost 18 million VND.</>}</p>
      <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
    </div>
  );
}

function ChayThu({ guess, play, keep, unlock, unlocked, read }) {
  const p = { nap: guess, ngay: 0, lan: [guess], ...play };
  const tuan = chayTuan(p.nap), da = tuan.slice(0, p.ngay), cuoi = da.at(-1), het = p.ngay >= tuan.length;
  const bang = useRef(null);
  const chay = (t) => { keep({ nap: t, ngay: 5, lan: [...p.lan, t].slice(-200) }); setTimeout(() => { bang.current?.focus({ preventScroll: true }); bang.current?.scrollIntoView({ block: 'nearest' }); }, 0); };
  const du = cuoi?.cuoi ?? p.nap * 1000;
  return (
    <>
      <div class="lead">
        <h2>One trial week</h2>
        <p>The algorithm makes {VONG_NGAY} <Term k="lenh">trades</Term> a day, one contract at a time. Its <Term k="chotloi">take-profit</Term> and <Term k="catlo">stop-loss</Term> are both 3 <Term k="diem">points</Term> away from the entry price, and a point is worth 100,000 VND. Fees, tax and <Term k="truotgia">slippage</Term> take 1 point per trade, so a win brings in just 0.2 million VND while a loss costs 0.4 million.</p>
      </div>
      <div class="board" ref={bang} tabIndex={-1}>
        <div class="board-head"><h3>You deposited {num(p.nap)} million VND</h3><span>Simulated account</span></div>
        <div class="stats b60-hai">
          <Stat label="Balance" value={tr(du, 2)} tone={soHopDong(du) ? undefined : 'down'} />
          <Stat label="Margin for 1 contract" value={tr(KY_QUY, 2)} note={`your balance covers ${num(soHopDong(du))}`} />
        </div>
        {da.length > 0 && <NhatKy label="Results for each day of the trial" cot={['Day', 'Each trade, million VND', 'Balance']} dong={da.map((d) => ({ id: d.i, o: [NGAY_NGAN[d.i], <KeNgay d={d} />, num(d.cuoi / 1000, 2)] }))} />}
        {cuoi && <div class="b60-ke" aria-live="polite">{p.nap !== guess && het && !cuoi.tuChoi ? <LoiKe d={tuan.find((d) => d.i === NGAY_LOI) ?? cuoi} /> : <LoiKe d={cuoi} />}</div>}
        {!het && <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ ngay: p.ngay + 1 })}>Run {NGAY[p.ngay]}</button></div>}
        {het && !cuoi.tuChoi && <p class="verdict"><b>The week is over and you have {tr(cuoi.cuoi)} VND left, {cuoi.cuoi < p.nap * 1000 ? `a loss of ${tr(p.nap * 1000 - cuoi.cuoi)}` : 'with no loss'}.</b> In return, you’ve seen how orders go out and get filled, and you’ve found a bug in the system.</p>}
      </div>
      {(het || p.lan.length > 1) && <ChonLai p={p} keep={keep} unlock={unlock} unlocked={unlocked} chay={chay} />}
      {unlocked && <CaNghin p={p} keep={keep} read={read} />}
      <p class="fine">Prices in this simulation have no trend, so each trade is as likely to win as to lose. We planted Thursday’s error ourselves. The margin is 17% of a contract at 1,705 points, and it stays the same all week to keep things simple.</p>
      {!unlocked && <p class="fine">The explanation opens once you lock in a sensible amount.</p>}
    </>
  );
}

const CON = [
  { ten: 'Signing up at algotrade.vn/lab', con: false, y: 'Neither the sign-up page nor the login page works anymore.' },
  { ten: 'Source code that handles each tick, pp. 241–245', con: true, y: 'It’s still in the book. Lesson 63 reuses it after fixing the bugs.' },
  { ten: 'The SMA algorithm as a way to test the system', con: true, y: 'You’ll write it yourself in lesson 61.' },
  { ten: 'Depositing just enough for one contract, p. 229', con: true, y: 'Still good advice, as long as you add a cushion.' },
  { ten: 'The steps to connect to SSI’s API, pp. 234–235', con: false, y: 'SSI has moved to a new version. See lesson 62.' },
];

const MO_DAU = (g) => {
  const n = soHopDong(g * 1000);
  if (n < 1) return `You deposited ${num(g)} million VND, which isn’t enough margin, so you couldn’t open a single trade.`;
  if (n > 1) return `You deposited ${num(g)} million VND, so when the system failed it had enough money to open ${num(n)} contracts.`;
  return dat(g) ? `You deposited ${num(g)} million VND. That’s enough of a cushion to last the week and too little for a second contract.` : `You deposited ${num(g)} million VND. With a cushion that thin, only ${num(chayDu(g))} of ${num(SO_TUAN)} weeks make it to the end.`;
};

export default function Bai60() {
  return (
    <LessonShell id={60}
      intro={
        <div class="prose">
          <p>The book invites you to try Algotrade Lab, a free service that trades for you automatically, in your own account and with real money. You can’t get into it anymore, so this lesson rebuilds it as a simulation.</p>
          <p>For 5 days, the system will run an <Term k="sma">SMA algorithm</Term> on VN30 <Term k="hopdongtuonglai">futures</Term>. To open one contract you need about 29 million VND of <Term k="kyquy">margin</Term>. The people who built the system tell you up front that this algorithm tends to lose money over the long term.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'How much money do you deposit for the trial week?',
        initial: 29,
        render: ({ value, onChange, disabled }) => <Tien id="b60-phieu" label="Deposit (VND)" value={value} onInput={onChange} disabled={disabled} />,
        say: (g) => `deposit ${num(g)} million VND`,
      }}
      sim={(p) => <ChayThu {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU(g)} The book’s advice is to deposit only enough to open one futures contract (<Page n="229" />). However badly the system fails, it can’t open more contracts than your deposit pays for. But “enough” should include a cushion. Losing the first 14 trades in a row costs 5.6 million, so about 35 million is a safe amount.</p>
          <p>The book uses SMA because it’s simple, and says openly that it tends to lose over the long term (<Page n="229" />). What you get for that loss is a look at how a system handles every <Term k="tick">tick</Term> and sends its orders. Sometimes it even has a price before you can see it in the market (<Page n="228" />). Building a system like this yourself can take up to six months (<Page n="228" />). The complete system in lesson 5 takes years.</p>
          <p>The book also asks you to put any profit or loss during the trial down to luck (<Page n="229" />). Whether you’re up or down after a week, you still can’t say anything about the algorithm.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <ConDung dong={CON} />
          <HienNay k="algotrade-lab" />
          <HienNay k="tien-mo-mot-hop-dong" />
        </>
      }
    />
  );
}
