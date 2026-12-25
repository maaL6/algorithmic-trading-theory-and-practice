import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { Bars } from '../../ui/hinh.jsx';
import { GhiBan } from '../../ban/ban.jsx';
import { num, signed } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { COC, GIAY_HET, HD, khoa, khoaNham, kichBan, lenhTruoc, matDungHinh, matKhiKhoa, matSau, MAT_HET, MAT_VONG, nhatKy, ROI, TOI_DA, VON, vongSau } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b03.css';

const DONG = 10, NHIP = 3; // log rows on screen; seconds per click in step mode
const trieu = (x) => `${num(x / 1e6, x < 1e6 && x > 0 ? 2 : 1)} million`;
const giayChu = (s) => `${num(s, Number.isInteger(s) ? 0 : 1)} ${s === 1 ? 'second' : 'seconds'}`;
const gio = (t) => `09:${String(Math.floor(t / 60)).padStart(2, '0')}:${String(Math.floor(t) % 60).padStart(2, '0')}`;
const VIEC = { cho: 'Waiting', mua: `Buy ${HD}`, giu: `Holding ${HD}`, ban: `Sell ${HD}`, not: `You sell ${HD}` };
const giamChuyenDong = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// The simulation clock runs in real seconds and pauses while the tab is hidden.
function useDongHo(chay, tu) {
  const [t, setT] = useState(tu);
  useEffect(() => {
    if (!chay) return;
    let truoc = performance.now();
    const id = setInterval(() => {
      const nay = performance.now(), d = Math.min(1, (nay - truoc) / 1000);
      truoc = nay;
      if (!document.hidden) setT((x) => x + d);
    }, 80);
    return () => clearInterval(id);
  }, [chay]);
  return [t, setT];
}

function Nhat({ kb, t, tay, khoaO, trong }) {
  const { ds } = nhatKy(kb, t, tay);
  const dong = ds.slice(-DONG).reverse();
  if (khoaO) dong.unshift({ khoa: true });
  while (dong.length < DONG) dong.push(null);
  return (
    <table class="b03-log">
      <caption class="sr">The algorithm’s log, newest line first</caption>
      <colgroup><col style={{ width: '24%' }} /><col style={{ width: '32%' }} /><col style={{ width: '20%' }} /><col style={{ width: '24%' }} /></colgroup>
      <thead><tr><th scope="col">Time</th><th scope="col">Action</th><th scope="col" class="b03-so">Price</th><th scope="col" class="b03-so">Result, VND</th></tr></thead>
      <tbody>
        {dong.slice(0, DONG).map((x, i) => (x === null
          ? <tr key={`r${i}`} class="b03-mo"><td colSpan={4}>{trong && i === 0 ? trong : ''}</td></tr>
          : x.khoa
            ? <tr key="khoa" class="b03-khoa"><td>{gio(khoaO.t)}</td><td colSpan={3}>{khoaO.vi === 'vong' ? 'Over the order limit, locked' : 'Loss limit reached, locked'}</td></tr>
            : <tr key={`${x.t}${x.viec}`} class={x.viec === 'cho' || x.viec === 'giu' ? 'b03-mo' : ''}>
              <td>{gio(x.t)}</td><td>{VIEC[x.viec]}</td><td class="b03-so">{num(x.gia, 1)}</td>
              <td class={`b03-so ${x.tien > 0 ? 'up' : x.tien < 0 ? 'down' : ''}`}>{x.tien === undefined ? '' : signed(x.tien)}</td></tr>))}
      </tbody>
    </table>
  );
}

const CHE = [{ v: 'that', ten: 'Real time' }, { v: 'buoc', ten: '3-second steps' }];

// Part one: the learner watches the algorithm.
function NgoiCanh({ guess, play, keep }) {
  const che = play?.che ?? (giamChuyenDong() ? 'buoc' : 'that');
  const luot = play?.luot ?? 1, dung = play?.dung ?? null, oan = play?.oan ?? null;
  const [bat, setBat] = useState(false);
  // After stopping too early, luot already points to the next morning, but the screen must keep the old one.
  const tienDo = useTien(dung ? dung.luot : null, 900);
  const buoi = dung?.luot ?? (oan !== null && !bat ? Math.max(1, luot - 1) : luot);
  const kb = useMemo(() => kichBan(buoi), [buoi]);
  const [t, setT] = useDongHo(bat && che === 'that', 0);
  const khung = useRef(null), nutDung = useRef(null), ketQua = useRef(null);
  const hien = dung ? dung.t : oan !== null && !bat ? oan : t;
  const luc = bat || dung || oan !== null ? hien : -1;
  const { giu, tien } = nhatKy(kb, luc, !bat);

  const mo = () => {
    setT(0); setBat(true); keep({ luot, che, oan: null });
    setTimeout(() => { nutDung.current?.focus({ preventScroll: true }); khung.current?.scrollIntoView({ block: 'start' }); }, 0);
  };
  const tat = (luc) => {
    setBat(false);
    const giay = Math.round((luc - kb.hong) * 10) / 10;
    if (luc < kb.hong) { keep({ oan: Math.floor(luc * 10) / 10, luot: luot + 1 }); return; }
    const g = Math.min(TOI_DA, Math.max(0.1, giay));
    keep({ dung: { luot, t: kb.hong + g, giay: g }, cu: [...(play?.cu ?? []), g].slice(-50), oan: null });
    setTimeout(() => { ketQua.current?.focus({ preventScroll: true }); }, 0);
  };
  useEffect(() => { if (bat && t >= kb.hong + TOI_DA) tat(kb.hong + TOI_DA); }, [bat, t]);
  const lai = () => { setT(0); keep({ dung: null, luot: luot + 1, oan: null }); };

  return (
    <div ref={khung}>
      <div class="board-head"><h3>This morning, 100 million VND</h3><span>Simulated, newest line first</span></div>
      <div class="b03-nut">
        {!dung && !bat && <button type="button" class="btn led solid" onClick={mo}>{oan !== null ? 'Start it again' : 'Start the algorithm at 9:00'}</button>}
        {bat && che === 'buoc' && <button type="button" class="btn led" onClick={() => setT(t + NHIP)}>Show the next {NHIP} seconds</button>}
        {!dung && <button type="button" ref={nutDung} class={`btn led ${bat ? 'solid' : ''}`} disabled={!bat} onClick={() => tat(t)}>Emergency stop</button>}
      </div>
      <div class="stats" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <Stat label="Profit or loss since 9:00" value={`${signed(tien)} VND`} tone={tien > 0 ? 'up' : tien < 0 ? 'down' : ''} />
        <Stat label="Now holding" value={`${giu ? HD : 0} contracts`} />
      </div>
      {oan !== null && !bat && (
        <div class="verdict">
          <p><b>You stopped after {giayChu(oan)}, while the algorithm was still fine.</b> Losing trades mixed in with winning ones are normal. When it breaks you’ll see something else: it buys and immediately sells lower, every single time. Start it again and keep watching.</p>
        </div>
      )}
      <Nhat kb={kb} t={luc} tay={!bat} trong="Not running yet." />
      <p class="sr" role="status">{bat && che === 'buoc' ? `Second ${num(t)}. Profit or loss since 9:00: ${signed(tien)} VND. ${nhatKy(kb, t).ds.filter((x) => x.t > t - NHIP).map((x) => `${VIEC[x.viec]} at ${num(x.gia, 1)}`).join(', ')}.` : ''}</p>
      {!dung && <div class="b03-che"><Segments label="Clock" value={che} options={CHE} disabled={bat} onChange={(v) => keep({ che: v })} />
        <p class="hint">{che === 'that' ? 'One second here is one real second. If you don’t want to read moving text, choose “3-second steps.”' : 'Each click moves the clock 3 seconds. Take your time reading, and hit stop when you see it break.'}</p></div>}
      {dung && (
        <div class="verdict" tabIndex={-1} ref={ketQua}>
          <p><b>{dung.giay >= TOI_DA ? 'A full minute went by and it was still running, so the simulation stopped it for you.' : `The algorithm broke at ${gio(kb.hong)}, and you stopped it after ${giayChu(dung.giay)}.`}</b> In that time it bought high and sold low in {num(vongSau(dung.giay))} <Term k="vonggiaodich">{vongSau(dung.giay) === 1 ? 'round trip' : 'round trips'}</Term> at {num(MAT_VONG)} VND each. You lost <b class="down">{trieu(matSau(dung.giay))} VND</b> in total. {soVoiDoan(guess, dung.giay)}{che === 'buoc' && dung.giay < TOI_DA && ' In this mode the clock waits while you read. In real life, reading time costs money too.'}</p>
          <p style={{ marginTop: '10px' }}>That was with your eyes on the screen, knowing something would go wrong. Here is what the same bug costs if you’re busy with something else:</p>
          <div style={{ marginTop: '12px', maxWidth: '640px' }}>
            <Bars label="Money lost by reaction time" tien={tienDo} max={VON / 1e6} fmt={(v) => `${num(v, v < 10 ? 1 : 0)} million`} rows={[
              { id: 'ban', ten: 'You just now', note: giayChu(dung.giay), v: matSau(dung.giay) / 1e6, tone: 'down' },
              { id: 'nuoc', ten: 'Getting a drink', note: '2 minutes', v: matSau(120) / 1e6, tone: 'down' },
              { id: 'goi', ten: 'On the phone', note: '5 minutes', v: matSau(300) / 1e6, tone: 'down' },
              { id: 'hop', ten: 'In a meeting', note: '10 minutes', v: matSau(600) / 1e6, tone: 'down' },
            ]} />
          </div>
          <p class="hint">Each contract needs {num(COC / 1e6)} million VND of <Term k="kyquy">margin</Term>, so as the money runs down the algorithm buys fewer contracts and loses more slowly. If nobody stops it, it runs out of margin after {num(Math.floor(GIAY_HET / 60))} minutes and {GIAY_HET % 60} seconds. By then your 100 million is down to {num((VON - MAT_HET) / 1e6)} million.{(play?.cu ?? []).length > 1 && ` Your reaction times so far: ${play.cu.map((x) => num(x, 1)).join(', ')} seconds.`}</p>
          <div class="actions"><button type="button" class="btn led" onClick={lai}>Watch another morning</button></div>
        </div>
      )}
    </div>
  );
}
const soVoiDoan = (doan, that) => (that === doan ? `Your guess of ${giayChu(doan)} was exactly right.` : Math.abs(that - doan) < 1 ? `Your guess of ${giayChu(doan)} was close.` : `You guessed ${giayChu(doan)} and were ${giayChu(Math.round(Math.abs(that - doan) * 10) / 10)} ${that < doan ? 'faster' : 'slower'}.`);

const CHOT_VONG = [{ v: 0, ten: 'No limit' }, { v: 5, ten: '5 orders' }, { v: 20, ten: '20 orders' }];
const CHOT_LO = [{ v: 0, ten: 'No limit' }, { v: 0.02, ten: '2%' }, { v: 0.03, ten: '3%' }, { v: 0.05, ten: '5%' }];
const tenChot = ({ vi }, c) => (vi === 'vong' ? `The limit of ${c.vong} orders a minute` : `The ${num(c.lo * 100)}% loss limit`);

const soVoiChot = (ban, may) => (ban < may ? 'You were faster, but only because you were watching. The limit is on duty every day.'
  : ban > may ? 'The limit was faster, and it’s on duty every day.' : 'You were equally fast, but the limit is on duty every day.');

// Part two: nobody is watching, only the automatic limits.
const LUOT_CHOT = 7;
function DatChot({ play, keep, unlock, read }) {
  const chot = play?.chot ?? { vong: 0, lo: 0 }, chay2 = play?.chay2 ?? null, dung = play.dung;
  const kb = useMemo(() => kichBan(LUOT_CHOT), []);
  const che = play?.che ?? (giamChuyenDong() ? 'buoc' : 'that');
  const tu = kb.hong - 3;
  const [bat, setBat] = useState(false);
  const [t, setT] = useDongHo(bat && che === 'that', tu);
  const ketQua = useRef(null), khung = useRef(null);
  const trong = !chot.vong && !chot.lo;
  // k: the limits selected now, possibly none. daKhoa: the finished run, unchanged when the learner changes the limits.
  const k = useMemo(() => (trong ? null : khoa(kb, chot)), [chot.vong, chot.lo]);
  const daKhoa = useMemo(() => (chay2 && !bat ? khoa(kb, chay2) : null), [chay2, bat]);
  // When the order limit locks the system, the last buy was blocked and must not show up as filled.
  const lucKhoa = (x) => x.t - (x.vi === 'vong' ? 0.01 : 0);
  const luc = bat ? Math.min(t, lucKhoa(k)) : daKhoa ? lucKhoa(daKhoa) : tu;
  const xong = () => { setBat(false); keep({ chay2: { ...chot } }); unlock(); setTimeout(() => ketQua.current?.focus({ preventScroll: true }), 0); };
  useEffect(() => { if (bat && t >= k.t) xong(); }, [bat, t]);
  const chay = () => { setT(tu); keep({ chay2: null, chot }); setBat(true); setTimeout(() => khung.current?.scrollIntoView({ block: 'nearest' }), 0); };

  return (
    <section class="b03-phan" aria-label="Set automatic limits">
      <h3>Set limits and let the system lock itself</h3>
      <p class="lead-in">A limit is a few lines of code that run separately and lock the algorithm when something looks wrong. Set one or both, then run another morning with the same bug. This time nobody is watching.</p>
      <div class="b03-dat">
        <Segments label="Lock if it sends more than this in a minute" value={chot.vong} options={CHOT_VONG} disabled={bat} onChange={(v) => keep({ chot: { ...chot, vong: v } })} />
        <Segments label="Lock when the day’s loss reaches" value={chot.lo} options={CHOT_LO} disabled={bat} onChange={(v) => keep({ chot: { ...chot, lo: v } })} />
      </div>
      <div class="b03-nut" ref={khung}>
        {!bat && <button type="button" class={`btn led ${chay2 ? '' : 'solid'}`} disabled={trong} onClick={chay}>{chay2 ? 'Run again with these limits' : 'Run it with nobody watching'}</button>}
        {bat && che === 'buoc' && <button type="button" class="btn led" onClick={() => setT(t + NHIP)}>Show the next {NHIP} seconds</button>}
        {bat && <button type="button" class="btn led solid" onClick={() => setT(k.t)}>Skip to the lock</button>}
      </div>
      {trong && <p class="hint">Set at least one limit before you run it. With nobody watching and no limits, 100 million VND shrinks to {num((VON - MAT_HET) / 1e6)} million in about {num(GIAY_HET / 60)} minutes.</p>}
      {(bat || daKhoa) && <Nhat kb={kb} t={luc} tay={!bat} khoaO={daKhoa} />}
      {daKhoa && (
        <div class="verdict" tabIndex={-1} ref={ketQua}>
          <p><b>{tenChot(daKhoa, chay2)} locked the algorithm {giayChu(daKhoa.t - kb.hong)} after it broke, at a cost of {trieu(matKhiKhoa(kb, daKhoa))} VND.</b> {daKhoa.vi === 'vong' && `It also counts the ${lenhTruoc(kb)} orders sent while the algorithm was still fine. `}When you were watching, it took you {giayChu(dung.giay)} and cost {trieu(matSau(dung.giay))} VND. {soVoiChot(dung.giay, daKhoa.t - kb.hong)}</p>
          <CaNam chot={chot} />
          <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
        </div>
      )}
    </section>
  );
}

function CaNam({ chot }) {
  const kb = useMemo(() => kichBan(LUOT_CHOT), []);
  const k = khoa(kb, chot), nham = khoaNham(chot);
  const mat = matDungHinh(chot.lo);
  return (
    <>
      <p style={{ marginTop: '16px' }}>Change the two limits above and watch this table. Which one misses the day when prices freeze? Which one locks too often for no reason?</p>
      <div class="table-scroll" style={{ marginTop: '10px' }}>
        <table class="quote">
          <caption class="sr">The selected limits on three kinds of days</caption>
          <thead><tr><th scope="col">Kind of day</th><th scope="col">No limits</th><th scope="col">Your limits</th></tr></thead>
          <tbody>
            <tr><th scope="row">Order loop</th><td class="down">−{num(MAT_HET / 1e6)} million</td><td class="down">−{k ? trieu(matKhiKhoa(kb, k)) : `${num(MAT_HET / 1e6)} million`}</td></tr>
            <tr><th scope="row">Frozen prices</th><td class="down">−{num(matDungHinh(0) / 1e6)} million</td><td class="down">−{num(mat / 1e6)} million</td></tr>
            <tr><th scope="row">250 normal days</th><td>0 days locked</td><td>{nham < 0.5 ? '0' : `about ${num(nham)}`} days locked</td></tr>
          </tbody>
        </table>
      </div>
      <p class="hint">On the frozen-price day, the algorithm holds {HD} contracts and keeps seeing an old price while the real one falls {ROI} points. It sends no orders, so the order limit notices nothing.{chot.lo ? ' The loss limit does notice, because it reads your balance at the broker and doesn’t depend on the broken price feed.' : ''} Each false alarm costs you the rest of that trading day.</p>
    </>
  );
}

function MoPhong(p) {
  const { play, unlocked } = p;
  return (
    <>
      <div class="lead">
        <h2>Watch the algorithm run</h2>
        <p>Start the algorithm and follow its log. At first it works fine: it buys, holds for a few seconds and sells, winning some and losing some. When you see it break, hit stop. Nobody will tell you when.</p>
      </div>
      <div class="board">
        <NgoiCanh {...p} />
        {play?.dung && <DatChot {...p} />}
      </div>
      <p class="fine">All orders and prices are simulated.{play?.dung && <> The lesson assumes that every round trip buys at the <Term k="giacho">ask</Term> and sells at the bid, 0.3 points lower, and pays 0.4 points in tax and fees, on 3 contracts. The 0.4 is a round number, and lesson 32 works out the real cost.</>}{play?.chay2 && ' False alarms were counted over 2,000 normal days with about 50 round trips each and one 10-minute rush.'}</p>
      {!unlocked && <p class="fine">{play?.dung ? 'Run it once with a limit to open the explanation.' : 'Stop the algorithm after it breaks to move on to the limits.'}</p>}
    </>
  );
}

export default function Bai03() {
  return (
    <LessonShell id={3}
      intro={
        <div class="prose">
          <p>This morning your desk goes live with new code. It has 100 million VND and trades 3 <Term k="hopdongtuonglai">futures contracts</Term> at a time. You sit in front of the screen reading the log, with your hand on the stop button.</p>
          <p>There is a bug in it. You don’t know what it looks like or when it will show up. When it does, the algorithm will go on sending orders as if nothing were wrong, and the money will drain away.</p>
        </div>
      }
      slip={{
        title: 'Once the algorithm breaks, how long will it take you to notice and stop it?',
        initial: 10,
        render: ({ value, onChange, disabled }) => <Slider id="phieu-giay" label="Your reaction time" min={1} max={120} step={1} fmt={giayChu} value={value} onInput={onChange} disabled={disabled} />,
        say: (g) => giayChu(g),
      }}
      sim={(p) => <MoPhong {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>You guessed {giayChu(g)}. By then the algorithm has made {num(vongSau(g))} round trips and lost {trieu(matSau(g))} VND. Each one costs only 0.7 points. What hurts is how fast they repeat. The book warns that a loop like this can lose 99% of an account in just a minute (<Page n="9" />).</p>
          <p>Knight Capital was a <Term k="taolap">market maker</Term>. On 1 August 2012 its system bought high and sold low like this for 45 minutes and lost $440 million (<Page n="9" />), about $163,000 a second. The book blames a new algorithm. US regulators found something else: the new code had been copied to only 7 of 8 servers, and the eighth was running old code (<a href="#/dinh-chinh">errata</a>).</p>
          <p>The book lists two more big risks. Delayed data makes an algorithm act on old prices, so the authors cross-check at least 3 sources (<Page n="9" />). And when <Term k="thanhkhoan">liquidity</Term> is low, a large <Term k="lenhthitruong">market order</Term> gets filled at terrible prices (<Page n="10" />).</p>
          <p>Small bugs come with the job, and you can fix them as you go (<Page n="10" />). A bug in the code that places orders is different. You need limits that lock the system on their own.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <GhiBan k="chotVong"><p>From today your desk has two automatic limits. In this lesson’s simulation, 5 orders a minute caused about {num(khoaNham({ vong: 5 }))} false alarms a year, and 20 orders a minute caused none.</p></GhiBan>
          <GhiBan k="chotLo"><p>In the same simulation, the 2% limit caused about {num(khoaNham({ lo: 0.02 }))} false alarms a year, 3% about {num(khoaNham({ lo: 0.03 }))} and 5% about {num(khoaNham({ lo: 0.05 }))}.</p></GhiBan>
          <HienNay k="knight-capital" />
          <HienNay k="flash-crash-2010" />
        </>
      }
    />
  );
}
