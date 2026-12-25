import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { ChayBuoc, GhiBan } from '../../ban/ban.jsx';
import { HIEN_NAY } from '../../data/hien-nay.js';
import { num, pct, signed } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { CHUONG, DOI, DONG_TAY, HO_SO, NGUONG_KHOP, PHUT, SEED, SO_BAN, TUAN, chayMay, daChay, deLai, doXau, keu, lanDau, loiGuiDoi, rutLai, suCo, sutTuDinh, thongKe, tong } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b40.css';

const le = (x) => (Math.abs(x) < 0.05 ? 0 : 1);
const trieu = (x) => `${num(x, le(x))} million`;
const doi = (x) => `${signed(x, le(x))} million`;
const tone = (x) => (x > 0.049 ? 'up' : x < -0.049 ? 'down' : 'tc');
const TEN = { tuan: 'A losing week', dung: `Drawdown of ${HO_SO.dung} million`, khop: `Two-week fill rate below ${pct(NGUONG_KHOP)}`, quy: 'A loss after 12 weeks' };
const MOI = { t: 0, nghi: [], qua: [], soi: 0, tat: null, xem: [] };
const MAY = chayMay(SEED, 'khop');
const LUOT = Object.fromEntries(CHUONG.map((c) => [c, lanDau(c, MAY)]));

const SU_CO = {
  dong: 'Call the broker and close the position now',
  khoi: `Restart the system, which takes ${PHUT.khoi} minutes, then close`,
  cho: `Wait ${PHUT.cho} minutes for the data to come back`,
};
function KetSuCo({ chon }) {
  const x = suCo(chon);
  return (
    <p class="hint b40-ghi"><b class={tone(x)}>Week 1, the data froze: {doi(x)}.</b> {chon === 'dong'
      ? `You paid ${trieu(DONG_TAY)} to stop guessing. Waiting ${PHUT.cho} minutes breaks even on average, but 1 time in 10 it costs more than ${trieu(doXau(PHUT.cho))}.`
      : <>All that time you held a position without seeing the price, and this time it fell. On average, {chon === 'cho' ? 'waiting breaks even' : `this only costs ${trieu(DONG_TAY)}`}, but 1 time in 10 you lose more than {trieu(doXau(PHUT[chon]) + (chon === 'khoi' ? DONG_TAY : 0))}. If you close right away, it is {trieu(DONG_TAY)} every time.</>}</p>
  );
}
function KetLoi({ chon, tuan, l }) {
  const x = loiGuiDoi(chon, l);
  return (
    <p class="hint b40-ghi"><b class={tone(x)}>Week {tuan}, orders sent twice: {doi(x)}.</b> {chon === 'sua'
      ? `You stopped for two of the five days to fix it, so you only got three fifths of the week’s result.${l > 0 ? ' It was a winning week, so that feels like money thrown away.' : ''}`
      : `The algorithm traded twice the size, and nobody had decided that.${l > 0 ? ' This week you got lucky.' : ''}`} Normally, 1 week in 10 loses more than about 1.5 million. With every order doubled, that becomes about 3 million.</p>
  );
}

function VanHanh({ guess, play, keep, unlock, unlocked, read }) {
  const p = { ...MOI, ...play }, { t, nghi, tat } = p;
  const ket = useRef(null), bang = useRef(null);
  const so = daChay(MAY, t, nghi);
  const xong = tat !== null || t >= TUAN, chayDan = useTien(xong, 900);
  // The double-order bug hits the first week the algorithm runs from week 3 on.
  const tuanLoi = p.loi ? MAY.find((x) => x.t >= 3 && !nghi.includes(x.t)).t : null;
  const loiTien = p.loi && t >= tuanLoi ? loiGuiDoi(p.loi, MAY[tuanLoi - 1].l) : 0;
  const cong = tong(so) + (p.suCo ? suCo(p.suCo) : 0) + loiTien;
  const cuoi = so[so.length - 1];
  const dangKeu = !xong && cuoi?.t === t && keu(guess, so) && !p.qua.includes(t);
  const den = (ref) => setTimeout(() => { ref.current?.focus({ preventScroll: true }); ref.current?.scrollIntoView({ block: 'nearest' }); }, 0);

  const chay = () => { keep({ ...p, t: t + 1 }); if (t + 1 === TUAN && guess !== 'quy') den(ket); };
  const tatMay = () => {
    if (t >= DOI) { keep({ ...p, tat: t }); den(ket); } else keep({ ...p, soi: t, nghi: [...nghi, t + 1], t: t + 1, qua: [...p.qua, t] });
  };
  const nap = (kieu) => {
    const xem = [...new Set([...p.xem, kieu])];
    keep({ ...p, kieu, xem });
    if (xem.includes('khop') && xem.includes('thang')) unlock();
  };

  const dong = [];
  for (let i = t; i >= 1; i--) {
    const x = MAY[i - 1];
    dong.push(nghi.includes(i) ? { id: i, tone: 'mo', o: [i, 'stopped', '', '', ''] }
      : { id: i, o: [i, num(x.s), `${num(x.k)} (${pct(x.k / x.s)})`, <span class={tone(x.l)}>{signed(x.l, 2)}</span>, signed(tong(so.filter((y) => y.t <= i)), 2)] });
  }

  return (
    <>
      <div class="lead">
        <h2>Twelve weeks of real trading</h2>
        <p>Run the algorithm one week at a time, look at the results and deal with whatever comes up. If you think it is broken, you can stop it and look for the cause. If nothing turns out to be wrong, that costs you a week without trading.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Real trading account</h3><span>Simulated, {t} of {TUAN} weeks done</span></div>
        <div class="stats">
          <Stat label="Account profit or loss" value={doi(cong)} tone={tone(cong)} note="VND, incidents included" />
          <Stat label="Current drawdown" value={trieu(sutTuDinh(so))} note={`stop threshold: ${HO_SO.dung} million`} />
          <Stat label="Filled last week" value={cuoi ? `${cuoi.k}/${cuoi.s}` : 'none yet'} note={`${pct(HO_SO.khop)} in the backtest`} />
          <Stat label="Your alert" value={guess === 'quy' ? 'None' : dangKeu ? 'Going off' : 'Quiet'} note={guess === 'quy' ? 'you check profit after 12 weeks' : TEN[guess].toLowerCase()} />
        </div>
        {!xong && (
          <div class="chon-nhanh b40-viec" ref={bang} aria-live="polite">
            {p.soi > 0 && p.soi === t - 1 && <p>You stopped the algorithm for all of week {t} to check it. The data, the orders and the connection were all fine, so there was no need to stop.</p>}
            {!p.suCo ? <>
              <p><b>Tuesday of week 1, 10:12.</b> The price on your screen has stopped moving. The algorithm is long 10 contracts, in the kind of trade it usually closes in under a minute, and now it can’t send the closing order.</p>
              <div class="actions">{Object.entries(SU_CO).map(([k, chu]) => <button key={k} type="button" class="btn led" onClick={() => keep({ ...p, suCo: k })}>{chu}</button>)}</div>
            </> : dangKeu ? <>
              <p><b>Your alert goes off after week {t}.</b> {{ tuan: `This week lost ${trieu(-cuoi.l)}.`, khop: 'Over the last two weeks, the fill rate was far below the backtest.', dung: 'Drawdown has reached the threshold.', quy: '' }[guess]} The account is {cong >= 0 ? 'up' : 'down'} {trieu(Math.abs(cong))}.</p>
              <div class="actions"><button type="button" class="btn led solid" onClick={tatMay}>Stop the algorithm and find out why</button><button type="button" class="btn led" onClick={() => keep({ ...p, qua: [...p.qua, t] })}>Ignore the alert and carry on</button></div>
            </> : t >= 2 && !p.loi ? <>
              <p>{nghi.includes(t) ? <><b>Start of week {t + 1}.</b> The algorithm is running again, and the log shows that every order is being sent twice</> : <><b>Before week {t + 1}.</b> The log shows that since yesterday every order has been sent twice</>}: it buys 20 contracts instead of 10. Those extra contracts are making money.</p>
              <div class="actions"><button type="button" class="btn led" onClick={() => keep({ ...p, loi: 'sua' })}>Stop for two days to fix it</button><button type="button" class="btn led" onClick={() => keep({ ...p, loi: 'ke' })}>Leave it until the end of the week, since it’s making money</button></div>
            </> : <>
              <div class="actions"><button type="button" class="btn led solid" onClick={chay}>Run week {t + 1}</button>{t > 0 && <button type="button" class="btn led" onClick={tatMay}>Stop the algorithm and find out why</button>}</div>
            </>}
          </div>
        )}
        {xong && <Ket {...{ p, cong, guess, so }} r={ket} />}
        {t > 0 && <NhatKy label="Week by week, latest first" cot={['Week', 'Signals', 'Filled', 'Result', 'Total']} dong={dong} />}
        {t > 0 && <p class="hint">The last two columns are in million VND. They cover the algorithm’s own trades, without the incidents.</p>}
        {p.loi && t >= tuanLoi && <KetLoi chon={p.loi} tuan={tuanLoi} l={MAY[tuanLoi - 1].l} />}
        {p.suCo && <KetSuCo chon={p.suCo} />}
      </div>
      {xong && (
        <>
          <BonChuong guess={guess} den={chayDan === 1 ? undefined : chayDan * TUAN} />
          <div class="board b40-ke">
            <div class="board-head"><h3>The same four methods on {num(SO_BAN)} other desks</h3><span>Simulated, shown per 1,000 desks</span></div>
            {!p.kieu ? <><p class="lead-in">The 12 weeks you just ran were picked because they show clearly what each alert does. One run doesn’t tell you much, so look at many desks.</p><button type="button" class="btn led solid" onClick={() => nap('khop')}>Run {num(SO_BAN)} desks</button></>
              : <>
                <div class="controls"><Segments label="What goes wrong from week 5 on?" value={p.kieu} onChange={nap} options={[{ v: 'khop', ten: 'Fewer fills' }, { v: 'thang', ten: 'Fewer wins' }, { v: 'khong', ten: 'Nothing' }]} /></div>
                <BangChuong kieu={p.kieu} guess={guess} />
                {!unlocked && <p class="hint">Now pick “Fewer wins” to see which alert misses it.</p>}
                {unlocked && <button type="button" class="btn led solid" onClick={read}>See why</button>}
              </>}
          </div>
        </>
      )}
      {!xong && <p class="fine">Profits, signals and incidents are all simulated. After 12 weeks, or once you find what is broken, you look at {num(SO_BAN)} other desks, and then comes the explanation.</p>}
    </>
  );
}

function Ket({ p, cong, guess, so, r }) {
  const het = tong(MAY), con = tong(so), lan = LUOT[guess];
  return (
    <div class="verdict b40-ket" tabIndex={-1} ref={r}>
      <p><b>{p.tat ? `You stopped the algorithm after week ${p.tat} and found the cause: the market changed in week ${DOI}.` : `The 12 weeks are over. The market changed in week ${DOI}, and the algorithm kept running.`}</b> A faster desk now gets in ahead of you. Only about 4 in 10 of your orders still fill, and mostly just before the price turns against you.</p>
      <p>{p.tat ? 'When you stopped' : 'By now'}, the algorithm on its own {p.tat ? 'was' : 'is'} {con >= 0 ? 'up' : 'down'} {trieu(Math.abs(con))}. With the two incidents, that makes {doi(cong)}. {p.tat && p.tat < TUAN ? `Had it run to the end, ${p.tat === TUAN - 1 ? 'week 12 alone' : `weeks ${p.tat + 1} to 12`} would have lost another ${trieu(tong(MAY.slice(0, p.tat)) - het)}.` : 'Total profit peaked right around the time the market changed, so nothing in it looked unusual back then.'}</p>
      <p>{guess === 'quy' ? (p.tat && p.tat < TUAN ? `You set no alert. If you had waited 12 weeks to check the profit, the algorithm would have been broken for ${lan - DOI} weeks by then.` : `You set no alert and waited 12 weeks to check the profit. By then the algorithm had been broken for ${lan - DOI} weeks.`)
        : <>You picked the alert for “{TEN[guess].toLowerCase()}.” It {lan === null ? 'never went off in these 12 weeks.' : lan < DOI ? `first went off in week ${lan}, when nothing was broken yet.` : `first went off in week ${lan}, ${lan - DOI === 1 ? 'one week' : `${lan - DOI} weeks`} after things started to break.`}</>}</p>
    </div>
  );
}

function BonChuong({ guess, den }) {
  const cum = [[0, 0]], khop = MAY.map((x) => [x.t, (x.k / x.s) * 100]);
  let c = 0;
  for (const x of MAY) { c += x.l; cum.push([x.t, c]); }
  const xs = { min: 0, max: TUAN, ticks: [0, 4, 8, 12], fmt: (v) => num(v), label: 'Week' };
  return (
    <div class="board b40-ke">
      <div class="board-head"><h3>If the algorithm had run all 12 weeks without a break</h3><span>The same 12 weeks you just ran</span></div>
      <div class="two">
        <figure>
          <figcaption>Total profit, million VND. The yellow line is break-even.</figcaption>
          <LineChart den={den} height={220} label={`Total profit peaks at ${num(cum[DOI][1], 1)} million in week ${DOI} and is down to ${num(c, 1)} million by week 12.`} series={[{ id: 'l', name: 'million VND', tone: 'white', points: cum }]}
            marks={[{ x: DOI - 1, label: 'starts to break' }]} tipX={(v) => <em>End of week {v}</em>} x={xs} y={{ min: -3, max: 10, ticks: [0, 3, 6, 9], fmt: (v) => num(v), tip: (v) => signed(v, 1) }} refs={[0]} />
        </figure>
        <figure>
          <figcaption>Weekly fill rate. The yellow line is the 60% from the backtest.</figcaption>
          <LineChart den={den} height={220} label={`Weekly fill rate: ${khop.map(([a, b]) => `week ${a} ${num(b)}%`).join(', ')}.`} series={[{ id: 'k', name: 'fill rate', tone: 'white', points: khop }]}
            marks={[{ x: DOI - 0.5, label: 'starts to break' }]} tipX={(v) => <em>Week {v}</em>} x={xs} y={{ min: 0, max: 105, ticks: [0, 30, 60, 90], fmt: (v) => `${num(v)}%` }} refs={[60]} />
        </figure>
      </div>
      <NhatKy label="When each alert first went off" cot={['Alert', 'First time', 'Profit by then']} dong={CHUONG.map((k) => {
        const n = LUOT[k], x = n === null ? tong(MAY) : tong(MAY.slice(0, n));
        return { id: k, o: [`${TEN[k]}${k === guess ? ' (yours)' : ''}`, n === null ? 'never' : n < DOI ? `week ${n}, false alarm` : `week ${n}`, n === null ? '' : <span class={tone(x)}>{doi(x)}</span>] };
      })} />
    </div>
  );
}

function BangChuong({ kieu, guess }) {
  const tk = useMemo(() => thongKe(kieu), [kieu]);
  const CHU = {
    khop: `The fill-rate alert catches the problem on ${num(tk.khop.dung)} desks out of 1,000, usually in week ${tk.khop.tuan}. The drawdown alert only catches it on ${num(tk.dung.dung)}. After 12 weeks, ${num(tk.quy.im)} desks are still in profit with a broken algorithm, so anyone who only checks profit at the end of the quarter would let it run on.`,
    thang: `This time orders still fill as usual, so the fill-rate alert sees almost nothing: on ${num(tk.khop.im)} desks out of 1,000 it never goes off. The drawdown alert goes off on ${num(tk.dung.dung)}. It is late, but it doesn’t need to know why the algorithm broke.`,
    khong: `The algorithm is healthy for all 12 weeks, and yet the “losing week” alert goes off on ${num(tk.tuan.nham)} desks out of 1,000. With that many false alarms, you soon stop paying attention to it.`,
  };
  return (
    <>
      <NhatKy label="The four methods per 1,000 desks" cot={kieu === 'khong' ? ['Alert', 'False alarm', 'Never'] : ['Alert', 'False alarm', 'Correct', 'Usually in', 'Never']}
        dong={CHUONG.map((k) => ({ id: k, o: [`${TEN[k]}${k === guess ? ' (yours)' : ''}`, num(tk[k].nham), ...(kieu === 'khong' ? [] : [num(tk[k].dung), `week ${tk[k].tuan}`]), num(tk[k].im)] }))} />
      <p class="hint">{kieu === 'khong' ? 'Only the first alert on each desk counts.' : `Only the first alert on each desk counts. Before week ${DOI} it is a false alarm, because nothing is broken yet.`}</p>
      <p class="verdict" aria-live="polite">{CHU[kieu]}</p>
    </>
  );
}

const LUAT = [['du-thao-api', 'API connections'], ['luat-chung-khoan-2026', 'Securities Law'], ['quy-dinh-thuat-toan', 'Algorithmic trading']];
function LuatMoi() {
  const s = HIEN_NAY[LUAT[0][0]];
  return (
    <section class="b40-luat">
      <h3>The law is changing right now</h3>
      <dl class="age">
        <div><dt>In the book</dt><dd>{s.sach} (<Page n={s.trang} />).</dd></div>
        {LUAT.map(([k, ten]) => { const d = HIEN_NAY[k]; return <div key={k}><dt>{ten}</dt><dd>{d.nay} Source: <a href={d.url} target="_blank" rel="noreferrer">{d.nguon}</a>, checked on {d.xem}.</dd></div>; })}
      </dl>
      <p class="fine">Before you trade for real, read your broker’s API terms as well. The limits they set can be tighter than the law.</p>
    </section>
  );
}

const XEN = Array.from({ length: 12 }, (_, i) => (i % 2 ? -0.2 : 0.2)), DEU = Array(12).fill(0.03);

export default function Lesson40() {
  return (
    <LessonShell id={40}
      intro={
        <div class="prose">
          <p>On Monday morning the <Term k="thuattoan">algorithm</Term> in this lesson starts trading with real money. It uses <Term k="lenhlo">limit orders</Term> for 10 <Term k="hopdongtuonglai">contracts</Term> each, so every <Term k="diem">point</Term> the price moves makes or costs you 1 million VND.</p>
          <p>In the backtest it had 20 <Term k="tinhieu">signals</Term> a week, a 60% <Term k="tylekhop">fill rate</Term>, an average profit of 1 million VND a week, and a <Term k="mdd">drawdown</Term> that reached 6 million. For the next twelve weeks you only look at the results at the end of each week. Apart from that, you get exactly one automatic alert.</p>
        </div>
      }
      slip={{
        title: 'If the algorithm slowly breaks, what gives you the earliest warning without many false alarms?',
        options: [
          { id: 'tuan', text: 'An alert after any losing week' },
          { id: 'dung', text: 'An alert when drawdown reaches 9 million, one and a half times the worst in the backtest' },
          { id: 'khop', text: 'An alert when the fill rate over two weeks falls below 42%' },
          { id: 'quy', text: 'No alert needed. After 12 weeks the profit will tell me' },
        ],
        say: (g) => ({ tuan: 'an alert after a losing week', dung: 'an alert at a 9 million drawdown', khop: 'an alert when the fill rate is below 42%', quy: 'checking profit after 12 weeks' })[g],
      }}
      sim={(p) => <VanHanh {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{{
            tuan: 'Your alert went off as early as week 2, when nothing was broken.',
            dung: `Your alert stayed quiet for all 12 weeks: drawdown got to ${trieu(sutTuDinh(MAY))}, short of ${HO_SO.dung}.`,
            khop: `Your alert went off in week 6, while the account was still up ${trieu(tong(MAY.slice(0, 6)))}.`,
            quy: `By the end of the quarter, a profit of ${trieu(tong(MAY.slice(0, DOI)))} had become a loss of ${trieu(-tong(MAY))}.`,
          }[g]} Weekly profit depends a lot on luck, and even a healthy algorithm loses in about 3 weeks out of 10. The fill rate is steadier and moves first. The book lists it, along with signals per week, as a <Term k="chibaosom">leading indicator</Term> for limit order strategies (<Page n="145" />).</p>
          <p>To spot a deviation you have to write down what you expect first: annual profit, <Term k="mdd">MDD</Term>, <Term k="sharpe">Sharpe ratio</Term> and average <Term k="truotgia">slippage</Term> (<Page n="144–145" />). Leading indicators only catch certain problems. A <Term k="nguongdung">stop threshold</Term>, usually a multiple of MDD, is late, but it also stops the failures you never thought of.</p>
          <p>Watch most closely in the first three months. <Term k="giamsat">Online monitoring</Term> matters at the start, because sometimes the system can’t close a position and you have to do it by hand. In the authors’ experience, technical failures cluster in the first month, then drop by 90% (<Page n="145" />).</p>
          <p>Three things usually lead to fine-tuning: the market or the law changes, the original hypothesis no longer holds, or real trading teaches you something new (<Page n="146" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <LuatMoi />
          <GhiBan k="cachDungLai">
            <p>This choice can greatly affect long-term performance (<Page n="146" />). Try it with twelve months that alternate between a 20% gain and a 20% loss. If you withdraw every gain and top the account back up after every loss, you end the year even. If you leave everything in, you end it down {pct(-deLai(XEN), 1)}. But if every month makes 3%, withdrawing gives you {pct(rutLai(DEU))} and leaving it in gives you {pct(deLai(DEU), 1)}.</p>
          </GhiBan>
          <p>Now back to the algorithm on your own desk, for the last step. The equity curve below always assumes that profits stay in, whichever you chose.</p>
          <ChayBuoc n={9} />
        </>
      }
    />
  );
}
