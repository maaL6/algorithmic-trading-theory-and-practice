import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments, Slider, Switch } from '../../ui/dieu-khien.jsx';
import { useBan } from '../../ban/ban.jsx';
import { useWidth } from '../../core/app.jsx';
import { num, pct } from '../../core/format.js';
import { BA_DUONG, canLai, cham, DAI, hut, LECH, NAM, ngayMai, NGUONG, OAN_KHAC, SACH_MDD, soNam, sut, sutTien } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b44.css';

const TIEN = sutTien(DAI);
const THONG = {
  gia: { ten: 'Four prices', dv: 'thousand VND', x: (i) => ['Bought', '', '', 'Today'][i], moc: (i) => `price ${i + 1}`, y: [80, 125], ticks: [80, 90, 100, 110, 120], xt: [0, 1, 2, 3], truc: '' },
  thang: { ten: 'Eight months', dv: 'million VND', x: (i) => String(i + 1), moc: (i) => `month ${i + 1}`, y: [1050, 1700], ticks: [1100, 1200, 1300, 1400, 1500, 1600, 1700], xt: [0, 1, 2, 3, 4, 5, 6, 7], truc: 'Month' },
  dai: { ten: 'Three years', dv: 'million VND', x: (i) => num(i), moc: (i) => `day ${num(i)}`, y: [80, 320], ticks: [100, 150, 200, 250, 300], xt: [0, 250, 500, 750], truc: 'Trading day' },
};
const THU_TU = ['gia', 'thang', 'dai'];
const TAB = [{ v: 1, ten: 'Prices' }, { v: 2, ten: '8 months' }, { v: 3, ten: '3 years' }, { v: 4, ten: 'Real trading' }];

// Tap the line to put the active marker there. The two sliders below do the same job for the keyboard.
function DuongCham({ k, dinh, day, log, onCham }) {
  const [ref, w] = useWidth();
  const { v } = BA_DUONG[k], T = THONG[k], n = v.length - 1;
  const W = Math.max(w, 260), H = 270, m = { l: 50, r: 18, t: 22, b: 40 };
  const f = log ? Math.log : (z) => z;
  const x = (i) => m.l + (i / n) * (W - m.l - m.r), y = (z) => m.t + (1 - (f(z) - f(T.y[0])) / (f(T.y[1]) - f(T.y[0]))) * (H - m.t - m.b);
  const d = (a, b) => { let s = ''; for (let i = a; i <= b; i++) s += `${i > a ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v[i]).toFixed(1)}`; return s; };
  const du = day > dinh, xuong = du && v[day] < v[dinh];
  const Moc = ({ i, chu, tren }) => (
    <g><circle class="dot white" cx={x(i)} cy={y(v[i])} r="6.5" /><text class="mark-label b44-chu" x={Math.min(Math.max(x(i), m.l + 24), W - m.r - 26)} y={y(v[i]) + (tren ? -12 : 24)} text-anchor="middle">{chu} {num(v[i])}</text></g>
  );
  return (
    <div class="chart" ref={ref}>
      {w > 0 && (
        <svg width={W} height={H} role="img" class={onCham ? 'b44-cham' : ''} aria-label={`${T.ten}, ${T.dv}. ${k === 'dai' ? `From ${num(v[0])} to ${num(v[n])} over ${num(n)} trading days.` : `In order: ${v.map((z) => num(z)).join(', ')}.`}${du ? ` The peak is set at ${num(v[dinh])} and the low at ${num(v[day])}.` : ''}`}
          onClick={onCham && ((e) => { const b = e.currentTarget.getBoundingClientRect(); onCham(Math.round(Math.min(1, Math.max(0, (e.clientX - b.left - m.l) / (W - m.l - m.r))) * n)); })}>
          {xuong && <rect class="b44-vung" x={x(dinh)} y={y(v[dinh])} width={x(day) - x(dinh)} height={y(v[day]) - y(v[dinh])} />}
          {T.ticks.map((t) => <g key={t}><line class="grid" x1={m.l} x2={W - m.r} y1={y(t)} y2={y(t)} /><text class="tick" x={m.l - 8} y={y(t) + 4} text-anchor="end">{num(t)}</text></g>)}
          {T.xt.map((t) => <text key={t} class="tick" x={x(t)} y={H - m.b + 18} text-anchor={t === 0 ? 'start' : t === n ? 'end' : 'middle'}>{T.x(t)}</text>)}
          {T.truc && <text class="axis" x={W - m.r} y={H - 4} text-anchor="end">{T.truc}</text>}
          <path class="line white" d={d(0, n)} />
          {xuong && <path class="line down" d={d(dinh, day)} />}
          {n < 10 && Array.from(v, (z, i) => i !== dinh && i !== day && <circle key={i} class="dot b44-nho" cx={x(i)} cy={y(z)} r="4" />)}
          <Moc i={dinh} chu="Peak" tren /><Moc i={day} chu="Low" />
        </svg>
      )}
    </div>
  );
}

const SAI = {
  nguoc: 'The low has to come after the peak. The lowest point on the whole line may not be the one you want, because at that point your capital may not have risen yet.',
  'khong-sut': 'Your capital didn’t fall between these two points, so there is no drawdown to measure.',
  'chua-dinh': 'Before this low, your capital had been higher than where you put the peak. Measure a drawdown from the highest level reached so far.',
  'chua-day': 'Your capital went even lower before it got back above this peak. A bounce along the way doesn’t end the drawdown.',
  'cho-khac': 'The math is right, but this isn’t the biggest drawdown. Another spot on this line lost a larger percentage.',
};
const MO_DAU = {
  10: 'You chose about 10%, which compares the low with the price you paid. A drawdown is measured from the peak',
  22: 'You chose the right number',
  25: 'You chose 25%, which divides by the price you paid. A drawdown is divided by the peak',
  0: 'You chose 0% because you ended with a profit. The drawdown along the way still counts',
};
const SO_DOAN = {
  10: 'At 90 you were indeed only 10% below the 100 you paid. But at 115 you had already made 15 million VND, and that was the first thing the fall took away.',
  22: 'That’s the number you chose.',
  25: 'You chose 25%. The fall of 25 thousand is right, but you divided it by the price you paid. Divide by the peak, 115.',
  0: 'You chose 0% because you’re up 17% today. But at one point more than a fifth of your money was gone, and nobody knew then that the price would come back.',
};

function Xong({ k, guess, chi, log, setLog }) {
  const { v, dinh, day } = BA_DUONG[k], s = sut(v[dinh], v[day]), so = (x) => num(x, k === 'dai' ? 1 : 0);
  return (
    <>
      <p><b>{chi ? 'Here is the deepest fall' : 'That’s the spot'}: ({so(v[dinh])} − {so(v[day])}) ÷ {so(v[dinh])} = {pct(s, k === 'dai' ? 1 : 2)}.</b>{' '}
        {k === 'gia' && SO_DOAN[guess]}
        {k === 'thang' && 'In month 4 the account bounced to 1,350 million, but that was still below the 1,450 peak, so it all counts as one drawdown. The fall from 1,600 to 1,400 is easier to spot because it goes straight down, but it is only 12.5%.'}
        {k === 'dai' && `Your eye probably went to the fall that starts on day ${TIEN.from}: from ${num(v[TIEN.from])} down to ${num(v[TIEN.to])} million, a loss of ${num(TIEN.tien)} million. But the account was much bigger by then, so that is only ${pct(sut(v[TIEN.from], v[TIEN.to]))}.`}
      </p>
      <p>To get back to the peak, the remaining {so(v[day])} {THONG[k].dv} has to gain {pct(canLai(s), 2)}. That is always more than the percentage you lost.</p>
      {k === 'dai' && <>
        <Switch label="Redraw it so equal percentages have equal height" note="This is called a log scale. On it, the biggest drawdown is also the longest drop on the chart." checked={log} onChange={setLog} />
        <TableView title="See how much gain each loss needs" head={['Drawdown', '100 million becomes', 'Gain needed', 'At 20% a year']}
          rows={[0.1, 0.3, 0.5, 0.7, 0.9].map((x) => [pct(x), num(100 - x * 100), pct(canLai(x), 2), `${num(soNam(x), 1)} years`])} />
      </>}
    </>
  );
}

function TimSut({ k, guess, lan, xong, keep, tiep }) {
  const [dinh, setDinh] = useState(0), [day, setDay] = useState(BA_DUONG[k].v.length - 1), [cam, setCam] = useState('dinh'), [log, setLog] = useState(false), [loi, setLoi] = useState(null);
  const { v } = BA_DUONG[k], n = v.length - 1, T = THONG[k];
  const p = xong ? BA_DUONG[k].dinh : dinh, q = xong ? BA_DUONG[k].day : day;
  const hu = (i, la) => (k === 'dai' ? hut(v, i, la) : i);
  const dat = (la, i) => { setLoi(null); (la === 'dinh' ? setDinh : setDay)(i); };
  const onCham = (i) => { dat(cam, hu(i, cam === 'dinh')); setCam(cam === 'dinh' ? 'day' : 'dinh'); };
  const s = q > p ? sut(v[p], v[q]) : null;
  const chot = () => { const r = cham(k, dinh, day); if (r.ok) keep({ xong: k, cach: 'tim' }); else { setLoi(r.vi); keep({ lan: k }); } };
  return (
    <>
      <p class="lead-in">{{ gia: <>These are the four prices from the question. The percentage you lose from a peak to the low that follows it is called a <Term k="mdd">drawdown</Term>. <b>Set Peak and Low on the worst fall.</b></>,
        thang: <>Eight months of one account, redrawn from Figure 18 (<Page n="163" />). There is more than one drawdown here. <b>Find the biggest one in percent.</b></>,
        dai: <>The <Term k="duongvon">equity curve</Term> of one algorithm over three years, from 100 million to {num(DAI[750])} million VND. The data is simulated. <b>Which drawdown is the biggest in percent?</b></> }[k]}</p>
      {!xong && <Segments label="Tap the line to set" value={cam} options={[{ v: 'dinh', ten: 'Peak' }, { v: 'day', ten: 'Low' }]} onChange={setCam} />}
      <figure class="solo">
        <figcaption>{T.ten}, {T.dv}. The gray area is the drawdown you’re measuring.</figcaption>
        <DuongCham k={k} dinh={p} day={q} log={log} onCham={xong ? undefined : onCham} />
      </figure>
      {!xong && <div class="controls b44-hai">
        <Slider label="Peak" min={0} max={n} value={dinh} onInput={(i) => dat('dinh', i)} onChange={(i) => dat('dinh', hu(i, true))} fmt={(i) => T.moc(i)} />
        <Slider label="Low" min={0} max={n} value={day} onInput={(i) => dat('day', i)} onChange={(i) => dat('day', hu(i, false))} fmt={(i) => T.moc(i)} />
      </div>}
      <div class="stats b44-ba">
        <Stat label="Drawdown" value={s > 0 ? `−${pct(s, 2)}` : 'none'} tone={s > 0 ? 'down' : ''} note="from the peak" />
        <Stat label="Lost" value={s > 0 ? num(v[p] - v[q]) : '0'} note={T.dv} />
        <Stat label="To get back" value={s > 0 ? `+${pct(canLai(s), 2)}` : '0%'} note="gain needed" />
      </div>
      {!xong && <>
        <div class="actions">
          <button type="button" class="btn led solid" onClick={chot}>Lock in this spot</button>
          {lan >= 2 && <button type="button" class="btn led" onClick={() => keep({ xong: k, cach: 'chi' })}>Show me where</button>}
        </div>
        <p class="hint" aria-live="polite">{loi ? <><b>Not there yet.</b> {SAI[loi]}</> : 'The three numbers above change as you move the two markers. Try a few spots before you lock one in.'}</p>
      </>}
      {xong && <div class="verdict b44-ket" aria-live="polite">
        <Xong k={k} guess={guess} chi={xong === 'chi'} log={log} setLog={setLog} />
        {tiep && <div class="actions"><button type="button" class="btn led solid" onClick={tiep.f}>{tiep.ten}</button></div>}
      </div>}
    </>
  );
}

function NgayMai({ doan, nguong, keep, unlock, unlocked, read }) {
  const [g, setG] = useState(doan), [ng, setNg] = useState(nguong ?? 1.5);
  const kq = useMemo(() => (doan === undefined ? null : ngayMai()), [doan]);
  const o = kq?.theo[NGUONG.indexOf(ng)], mot = kq?.theo[0];
  const tha = (x) => { setNg(x); keep({ nguong: x }); unlock(); };
  return (
    <>
      <p class="lead-in">A three-year backtest shows a maximum drawdown of around 15%. Tomorrow the algorithm starts three years of trading with real money. Suppose it is <b>every bit as good as before</b>, and only the luck of each day is different. If 1,000 desks did this, <b>how many would have a deeper drawdown than in their own backtest?</b></p>
      <Segments label="Your guess" value={doan ?? g} disabled={doan !== undefined} onChange={setG} options={[{ v: 50, ten: 'About 50' }, { v: 200, ten: 'About 200' }, { v: 500, ten: 'About 500' }]} />
      {!kq ? <div class="actions"><button type="button" class="btn led solid" disabled={g === undefined} onClick={() => keep({ doan: g })}>Run 1,000 desks</button></div> : (
        <div class="verdict b44-ket">
          <p><b>{num(mot.oan)} desks, nearly half.</b> {doan === 500 ? 'You guessed right.' : `You guessed about ${doan}.`} The backtest’s maximum drawdown is like one draw from a hat, and real trading is another draw. If you stop as soon as the old figure is passed, you throw away nearly half of the healthy algorithms.</p>
          <p>So where should the <Term k="nguongdung">stop threshold</Term> go? Here are 1,000 more desks, also running for three years, but their algorithm <b>is broken</b> and loses 24% a year on average. Move the threshold and watch both groups at once.</p>
          <Slider label="Stop threshold, as a percentage of the backtest’s maximum drawdown" min={1} max={3} step={0.25} value={ng} onInput={setNg} onChange={tha} fmt={(x) => pct(x)} />
          <div class="stats b44-ba">
            <Stat label="Healthy, stopped" value={`${num(o.oan)} desks`} note="out of 1,000" />
            <Stat label="Broken, stopped" value={`${num(o.kip)} desks`} note="out of 1,000" />
            <Stat label="Broken, lost" value={`−${pct(o.lo)}`} tone="down" note="of capital, median" />
          </div>
          <p class="hint">{unlocked ? 'A tight threshold stops many healthy algorithms by mistake. A loose one lets a broken algorithm lose more money before it is stopped. No setting avoids both.' : 'Move the threshold at least once to open the explanation.'}</p>
          <TableView title="See every threshold" head={['Threshold', 'Healthy, stopped', 'Broken, stopped', 'Broken, lost']} rows={kq.theo.map((t) => [pct(t.g), num(t.oan), num(t.kip), pct(t.lo)])} />
          {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>}
        </div>
      )}
    </>
  );
}

function Choi({ guess, play = {}, keep, unlock, unlocked, read }) {
  const mo = play.mo ?? 1, [xem, setXem] = useState(null), o = Math.min(xem ?? mo, mo), dau = useRef(null);
  const ghi = (x) => {
    if (x.lan) return keep({ lan: { ...play.lan, [x.lan]: (play.lan?.[x.lan] ?? 0) + 1 } });
    if (x.xong) return keep({ xong: { ...play.xong, [x.xong]: x.cach } });
    keep(x);
  };
  const sang = (n) => { keep({ mo: n }); setXem(null); setTimeout(() => { dau.current?.focus({ preventScroll: true }); dau.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }, 0); };
  const NUT = ['Look at eight months of an account', 'Look at a three-year equity curve', 'Go on to real trading'];
  const k = THU_TU[o - 1];
  return (
    <>
      <section class="board b44-hoi" ref={dau} tabIndex={-1}>
        <div class="board-head"><h3>{o < 4 ? 'Find the maximum drawdown' : 'How deep will it go for real?'}</h3><span>Part {o} of 4</span></div>
        {mo > 1 && <Segments label="Look back" value={o} options={TAB.slice(0, mo)} onChange={setXem} />}
        {o < 4 ? <TimSut key={k} k={k} guess={guess} lan={play.lan?.[k] ?? 0} xong={play.xong?.[k]} keep={ghi} tiep={mo === o ? { ten: NUT[o - 1], f: () => sang(o + 1) } : null} />
          : <NgayMai doan={play.doan} nguong={play.nguong} keep={keep} unlock={unlock} unlocked={unlocked} read={read} />}
      </section>
      {o === 3 && play.xong?.dai && <p class="fine">This three-year curve was picked because its biggest loss in money and its biggest loss in percent are in different places. The same is true of {LECH} out of 1,000 simulated curves of this kind.</p>}
      {o === 4 && <p class="fine">All of this is simulated. A healthy algorithm makes 24% a year on average, with 16% volatility and {NAM} trading days a year. A broken one loses 24% instead. With five other sets of random numbers, a 100% threshold stopped between {OAN_KHAC[0]} and {OAN_KHAC[1]} healthy desks by mistake.</p>}
    </>
  );
}

const DOAN = { 10: 'about 10%', 22: 'about 22%', 25: '25%', 0: '0%, because you’re up today' };
function BanCuaBan() {
  const { kq } = useBan(), m = kq?.buoc?.[5]?.mdd;
  if (!m) return <p>Once your algorithm has run step 5, the desk records its maximum drawdown. At step 7 that figure is multiplied by the factor you choose, and the result is your stop threshold.</p>;
  return <p>At step 5 the algorithm on <a href="#/ban">your desk</a> had a maximum drawdown of {pct(m, 1)}, so it needed a {pct(canLai(m), 1)} gain to get back to its peak. One and a half times that drawdown is {pct(1.5 * m, 1)}.</p>;
}

export default function Lesson44() {
  return (
    <LessonShell id={44}
      intro={
        <div class="prose">
          <p>You put 100 million VND into a stock at 100,000 VND a share. The price climbs to 115,000, then falls straight down to 90,000. After that it recovers, and today it is at 117,000.</p>
          <p>Before giving you more money, your boss has one question: “At the worst point, what percentage did you lose?”</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'What number do you give?',
        options: [
          { id: '10', text: 'About 10%, because the worst price was 90 and you paid 100' },
          { id: '22', text: 'About 22%, because the price went from 115 down to 90' },
          { id: '25', text: '25%, because it fell by 25 thousand and you paid 100 thousand' },
          { id: '0', text: '0%, because in the end you’re up 17%' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <Choi {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}: (115,000 − 90,000) ÷ 115,000 = 21.74% (<Page n="161" />). You measure from the peak because by then the 115 million was already yours.</p>
          <p>Over time an equity curve goes through many drawdowns. The biggest one in percent is the maximum drawdown, or MDD (<Page n="162" />). The low has to come after the peak, and a drawdown only ends when your capital gets back above the old peak.</p>
          <p>The deeper the drawdown, the harder it is to recover (<Page n="162" />). After losing 50% you need a 100% gain to get back to where you were, and after losing 90% you need 900%, because you’re working with less money.</p>
          <p>The MDD from your backtest is your yardstick in real trading. The authors pause an algorithm and check it once its drawdown in real trading is one and a half times the backtest MDD (<Page n="163" />). Their four live algorithms have MDDs from {pct(SACH_MDD.Genesis, 2)} to {pct(SACH_MDD.Moon, 2)}, so MDD can also guide how you split your capital (<Page n="164" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={<BanCuaBan />}
    />
  );
}
