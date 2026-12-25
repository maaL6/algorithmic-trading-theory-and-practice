import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Switch } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { Bars } from '../../ui/hinh.jsx';
import { GhiBan } from '../../ban/ban.jsx';
import { money, num, pct, signed, signedPct } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { BAO_CAO_2, COC, DIEM, DONG, HOP_DONG, LAI_AO, LAI_NAM, LAI_VONG, LOI, NHIEU_NAM, PHI, PHIEN, RUNG, SO_BO, TRUOT, motVongTB, namTheo, quetSo, suaLoi, taiKhoan } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b32.css';

const mau = (x) => (x > 1e-9 ? 'up' : x < -1e-9 ? 'down' : 'tc');
const p0 = (x) => signedPct(x, 0);
const p1 = (x) => signedPct(x, Math.abs(x * 100 - Math.round(x * 100)) < 0.05 ? 0 : 1);
const DOAN = { con25: 'about 25%', con20: 'about 20%', am5: 'about −5%', am30: 'about −30%' };
const TEN = { goc: 'What the idea earns', khop: 'Keeping the best set', nhin: 'Buying lows, selling highs', phi: 'Taxes and fees', truot: 'Slippage', thanh: 'Eating into the order book', toc: 'Orders 2 seconds late' };
const DONG_LOI = {
  khop: { ma: `params = max(PARAM_SETS_${SO_BO}, key=return_this_year)`, y: `Runs ${SO_BO} parameter sets on this very year and keeps the best one.`, sua: 'Use parameters chosen in advance', suaY: 'They were picked before anyone saw the results.' },
  thanh: { ma: 'filled_qty = order_qty', y: 'If you order 100 contracts, all 100 fill at the best price.', sua: 'Fill level by level', suaY: 'Assumes 30 contracts waiting at each 0.1-point price level.' },
  nhin: { ma: 'buy(bars[t].low)', y: 'When a signal shows up during a minute, it buys at that minute’s lowest price. On the way out, it sells at the highest.', sua: 'Fill in the next minute', suaY: 'Uses the opening price of the minute after the signal.' },
  toc: { ma: 'fill_time = signal_time', y: 'The order fills the instant the signal appears, with no delay at all.', sua: 'Let orders arrive 2 seconds late', suaY: 'Assumes the edge fades with time, with only 37% left after 5 seconds.' },
};
const Q = [{ v: 1, ten: '1 contract' }, { v: 100, ten: '100' }, { v: 500, ten: '500' }];
const lay = (p) => ({ phi: p.phi, truot: p.truot, nhin: p.nhin, khop: p.khop, thanh: p.thanh, toc: p.toc, q: p.q });

function DoThi({ dau, nay, tenDau, cao, tran, den }) {
  const cham = (a) => a.map((v, i) => [i, v]), cuoi = nay[nay.length - 1], buoc = tran > 200 ? 50 : 25;
  return (
    <LineChart den={den} height={cao} label={`The account starts at 100 and ends the year at ${num(cuoi, 1)}. The ${tenDau} says ${num(dau[dau.length - 1], 1)}.`}
      series={[{ id: 'nay', name: 'recalculated', tone: mau(cuoi - 100), points: cham(nay) }, { id: 'dau', name: tenDau, tone: 'dash', points: cham(dau) }]} tipX={(v) => <em>Session {num(v)}</em>}
      x={{ min: 0, max: PHIEN, ticks: [0, 125, 250], fmt: (v) => num(v), label: 'Session' }}
      y={{ min: 0, max: tran, ticks: Array.from({ length: Math.floor(tran / (buoc * 2)) + 1 }, (_, i) => i * buoc * 2), fmt: (v) => num(v), tip: (v) => num(v, 1) }} refs={[100]} />
  );
}
function MotVong({ c, moc }) {
  const { khoan, con } = motVongTB(c);
  return (
    <figure class="solo">
      <figcaption>What an average round trip makes and loses, in <Term k="diem">points</Term>. One point is 100,000 VND.</figcaption>
      <Bars label="Gains and costs in one round trip, in points" fmt={(v) => signed(v, 2)} tien={moc} max={2.5} rows={[...khoan.map((k) => ({ id: k.id, ten: TEN[k.id], v: k.v, tone: mau(k.v) })), { id: 'con', ten: 'What’s left', note: `${signed(Math.round(con * DONG / 100) * 100)} VND`, v: con, tone: mau(con) }]} />
    </figure>
  );
}

const MOI = { chang: 1, phi: false, truot: false, nhin: false, khop: false, thanh: false, toc: false, q: 1, mau: 'coc', dau: null, xong: false, chamPhi: false };
function SuaBaoCao({ guess, play, keep, unlock, unlocked, read }) {
  const p = { ...MOI, ...play }, c = lay(p), hop = p.mau === 'hop' && p.chang === 1, von = hop ? HOP_DONG : COC;
  const dauBang = useRef(null), chay = useTien(p.dau, 900); // the charts draw in once a line is chosen
  const goc = p.chang === 1 ? { ...MOI, q: 1 } : BAO_CAO_2;
  const nay = useMemo(() => taiKhoan(c, von), [JSON.stringify(c), von]), dau = useMemo(() => taiKhoan(goc, von), [p.chang, von]);
  const { con } = motVongTB(c), nam = Math.max(-1, namTheo(con, von)), namGoc = namTheo(motVongTB(goc).con, von);
  const dat = (patch) => {
    const n = { ...p, ...patch }, het = n.chang === 2 && n.dau && LOI.every((id) => JSON.stringify(suaLoi(lay(n), id)) === JSON.stringify(lay(n)));
    keep({ ...n, xong: n.xong || !!het, chamPhi: n.chamPhi || n.phi });
    if (het) unlock();
  };
  const len = () => setTimeout(() => { dauBang.current?.focus({ preventScroll: true }); dauBang.current?.scrollIntoView({ block: 'start' }); }, 0);
  const daSua = (id) => (id === 'thanh' || id === 'toc' ? p[id] : !p[id]);
  const con4 = LOI.filter((id) => !daSua(id)).length;

  return (
    <>
      <div class="lead" ref={dauBang} tabIndex={-1}>
        {p.chang === 1 ? <>
          <h2>Deduct the costs from the equity curve</h2>
          <p>The dashed line is the report, up {pct(LAI_NAM)} with nothing deducted. Switch on one cost at a time and see where your 28 million VND really ends up.</p>
        </> : <>
          <h2>The second report</h2>
          <p>That evening your assistant sends a new version: “This time I deducted the fees and the slippage, and it still makes {pct(namTheo(motVongTB(BAO_CAO_2).con))} a year. Shall we go straight to 100 contracts? That’s 2.8 billion VND.”</p>
          {!p.dau && <p>Four lines in the code look suspicious. The money goes out in an hour, so you only have time to fix one. Pick the line that creates the most fake profit.</p>}
        </>}
      </div>
      <div class="board">
        <div class="board-head"><h3>{p.chang === 1 ? '1 VN30 contract, one round trip a session' : `${num(p.q)} ${p.q === 1 ? 'contract' : 'contracts'}, one round trip a session`}</h3><span>Simulated prices and orders, {PHIEN} sessions</span></div>
        <div class="stats b32-ba">
          <Stat label={p.chang === 1 ? 'Original report' : 'Assistant’s report'} value={p.chang === 1 ? p1(namGoc) : p0(namGoc)} tone={mau(namGoc)} />
          <Stat label="Recalculated" value={p.chang === 1 ? p1(nam) : p.dau ? p0(nam) : 'nothing fixed yet'} tone={p.chang === 1 || p.dau ? mau(nam) : ''} />
          <Stat label={p.chang === 2 && !p.dau ? 'Year-end money, says the report' : 'Year-end money'} value={money(Math.max(0, 1 + nam) * von * (p.chang === 2 ? p.q : 1))} note={`started with ${money(von * (p.chang === 2 ? p.q : 1))}`} />
        </div>

        {p.chang === 2 && !p.dau ? (
          <div class="b32-ma" role="group" aria-label="Pick a line to fix">
            {LOI.map((id) => <button key={id} type="button" onClick={() => { dat({ ...suaLoi(c, id), dau: id }); len(); }}><code>{DONG_LOI[id].ma}</code><span>{DONG_LOI[id].y}</span></button>)}
          </div>
        ) : (
          <>
            <figure class="solo">
              <figcaption>The account starts at 100 (yellow line). The dashed line is {p.chang === 1 ? 'the original report' : 'your assistant’s report'}.</figcaption>
              <DoThi den={chay === 1 ? undefined : chay * PHIEN} dau={dau} nay={nay} tenDau="report" cao={p.chang === 1 ? 210 : 220} tran={p.chang === 1 ? 150 : Math.max(250, Math.ceil(Math.max(...nay) / 50) * 50)} />
            </figure>
            {p.chang === 1 && (
              <>
                <div class="switches">
                  <Switch label="Deduct taxes and fees" note={`${num(PHI * DONG)} VND per round trip`} checked={p.phi} onChange={(v) => dat({ phi: v })} />
                  <Switch label="Deduct slippage" note={p.chamPhi ? `${num(TRUOT * DONG)} VND per round trip` : 'Switch on fees first to check your guess'} checked={p.truot} disabled={!p.chamPhi} onChange={(v) => dat({ truot: v })} />
                </div>
                {p.chamPhi && (
                  <div class="verdict">
                    {!p.truot
                      ? <p><b>{guess === 'am5' ? 'You guessed right: −5%.' : `You guessed ${DOAN[guess]}. The answer is −5%.`}</b> At {num(PHI * DONG)} VND a session, {PHIEN} sessions cost {money(PHI * DONG * PHIEN)}. That is {pct(namTheo(PHI))} of your 28 million, and the idea only earns {money(LAI_VONG * DONG * PHIEN)} in the whole year. Now switch on slippage.</p>
                      : <p><b>Slippage costs twice as much as the fees.</b> <Term k="lenhthitruong">Market orders</Term> tend to fill at a worse price than the one you saw. The book puts it at {num(TRUOT, 1)} points per round trip (<span class="b32-tr">p. 107</span>), or {money(TRUOT * DONG * PHIEN)} over the year. With fees alone the result was −5%, {guess === 'am5' ? 'just as you guessed' : `against your guess of ${DOAN[guess]}`}.</p>}
                  </div>
                )}
                <MotVong c={c} moc={chay} />
                {p.truot && (
                  <>
                    <div class="controls"><Segments label="Take the percentage of what?" value={p.mau} onChange={(v) => dat({ mau: v })} options={[{ v: 'coc', ten: 'Margin, 28 million' }, { v: 'hop', ten: 'Contract, 140 million' }]} /></div>
                    <p>{num(TRUOT, 1)} points is always {num(TRUOT * DONG)} VND. That is <b>{pct((TRUOT * DONG) / COC, 2)}</b> of your margin but only <b>{pct((TRUOT * DONG) / HOP_DONG, 2)}</b> of the contract value. The book says 0.25% “of trading value,” and that only works if you measure it against the margin (<a href="#/dinh-chinh">errata</a>). Count costs in points or in VND and you won’t get them mixed up.</p>
                    <div class="actions"><button type="button" class="btn led solid" onClick={() => { dat({ ...BAO_CAO_2, chang: 2, dau: null, mau: 'coc' }); len(); }}>Open your assistant’s second report</button></div>
                  </>
                )}
              </>
            )}
            {p.chang === 2 && (
              <>
                <div class="verdict">
                  {!p.xong
                    ? <p><b>You fixed “{DONG_LOI[p.dau].ma}” first.</b> That line alone added {pct(LAI_AO[p.dau])} of fake profit a year. {p.dau === 'nhin' ? 'It is the worst of the four: fix it and the report goes from a profit to a loss.' : p.nhin ? 'One of the others is much worse.' : `The worst one is buying at the bar’s low, which adds ${pct(LAI_AO.nhin)}.`} {con4 > 0 && `${con4} ${con4 === 1 ? 'line is' : 'lines are'} still wrong. Switch ${con4 === 1 ? 'it' : 'them'} on below.`}</p>
                    : <p><b>Buying lows and selling highs added {pct(LAI_AO.nhin)} of fake profit</b>, even though it cheats by less than 1.8 points per round trip. Keeping the best parameter set added {pct(LAI_AO.khop)}, ignoring the order book {pct(LAI_AO.thanh)}, and pretending orders arrive instantly {pct(LAI_AO.toc)}. With all four fixed, 100 contracts lose {pct(-namTheo(motVongTB(LOI.reduce(suaLoi, BAO_CAO_2)).con))} of your money by the end of the year. {p.dau === 'nhin' ? 'You picked the worst line to fix first' : <>The line you fixed first was adding {pct(LAI_AO[p.dau])}</>}.</p>}
                  {unlocked && p.xong && <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>}
                </div>
                <div class="switches">
                  {LOI.map((id) => <Switch key={id} label={DONG_LOI[id].sua} note={DONG_LOI[id].suaY} checked={daSua(id)} onChange={(v) => dat({ [id]: id === 'thanh' || id === 'toc' ? v : !v })} />)}
                  <Switch label="Deduct taxes and fees" note={`${num(PHI, 2)} points per round trip`} checked={p.phi} onChange={(v) => dat({ phi: v })} />
                  <Switch label="Deduct slippage" note={`${num(TRUOT, 1)} points per round trip`} checked={p.truot} onChange={(v) => dat({ truot: v })} />
                </div>
                {p.xong && <div class="controls"><Segments label="How many contracts at once?" value={p.q} onChange={(v) => dat({ q: v })} options={Q} /></div>}
                {p.xong && <p class="hint">{p.q === 1 ? 'With 1 contract, ignoring the order book makes no difference.' : `Buying ${p.q} contracts at once takes you through ${Math.ceil(p.q / 30)} price levels, which adds ${num(2 * quetSo(p.q), 2)} points to the cost of each round trip.`}</p>}
                <MotVong c={c} moc={chay} />
              </>
            )}
          </>
        )}
      </div>
      {!unlocked && <p class="fine">{p.chang === 1 ? 'The explanation opens once you have fixed your assistant’s second report.' : 'Fix all four lines to open the explanation.'}</p>}
      <p class="fine">The simulation is set up to make exactly 25% before costs, like the example in the book. Gains and losses are simply added up, with no compounding. In real life you’d get a <Term k="callmargin">margin call</Term> as soon as you had less money than the required margin, so the account wouldn’t last the year.</p>
      {p.xong && <p class="fine">{`We assume the price moves about ${num(RUNG, 1)} points a minute, and the more it moves, the bigger the fake profit. Over another 200 random years, buying lows and selling highs added between ${pct(NHIEU_NAM.nhin[0])} and ${pct(NHIEU_NAM.nhin[1])}, and keeping the best parameter set between ${pct(NHIEU_NAM.khop[0])} and ${pct(NHIEU_NAM.khop[1])}. The first mistake was the worse one every year.`}</p>}
    </>
  );
}

const MO_DAU = {
  con25: 'Day by day the fee looks tiny. Over a whole year it eats all the profit.',
  con20: 'You did allow for the fee, but over a year it takes far more than 5 percentage points.',
  am5: 'You guessed right: about −5%.',
  am30: 'The fee does take 30%, but the 25% profit makes up for most of it, so the year ends about 5% down.',
};

export default function Lesson32() {
  return (
    <LessonShell id={32}
      intro={
        <div class="prose">
          <p>You have 28 million VND, just enough <Term k="kyquy">margin</Term> for one <Term k="vn30">VN30</Term> <Term k="hopdongtuonglai">futures contract</Term> at {num(DIEM)} points. Your algorithm makes exactly one <Term k="vonggiaodich">round trip</Term> per session: it buys once and sells once. The <Term k="kiemthu">backtest</Term> report says it made 25% over 250 sessions, before costs.</p>
          <p>Your broker charges 33,600 VND in taxes and fees per round trip, which is 0.12% of your margin. Your assistant laughs: “That won’t even buy a bowl of pho. Why bother?”</p>
        </div>
      }
      slip={{
        title: 'Deduct that fee and nothing else. How does the year end?',
        options: [
          { id: 'con25', text: 'About 25%, the fee is too small to matter' },
          { id: 'con20', text: 'About 20%' },
          { id: 'am5', text: 'About −5%' },
          { id: 'am30', text: 'About −30%' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <SuaBaoCao {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]} The math is 0.12% × 250 sessions = 30% of the margin, more than the 25% the idea earns (<Page n="106" />). That is plain addition. If you traded smaller as your money shrank, fees would take about 26%.</p>
          <p>On each round trip the idea earns 0.28 points, fees take 0.34 and <Term k="truotgia">slippage</Term> takes 0.7 (<Page n="107" />). When every round trip loses money, trading more only loses it faster.</p>
          <p>The book lists five mistakes (<Page n="105–108" />): <Term k="quakhop">overfitting</Term>, leaving out fees, ignoring slippage, assuming you can buy any amount, and assuming you’re the fastest. It files <Term k="nhintruoc">look-ahead bias</Term> under overfitting. We keep them apart (<a href="#/dinh-chinh">errata</a>) because the cures differ: for look-ahead bias you fix the code, for overfitting you try fewer versions.</p>
          <p>How much <Term k="thanhkhoan">liquidity</Term> hurts depends on your size. With 1 contract you won’t notice; with 500, each round trip costs another 1.57 points. Speed depends on the idea. Here, being 2 seconds late costs only 8% a year, but an algorithm chasing opportunities that last one second would never get a fill (<Page n="108" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <GhiBan k="phi"><p>From step 4 on, this number comes off every round trip your algorithm makes. In step 8 you’ll compare it with what real orders cost. The desk counts 0.25 points for taxes and fees. That is lower than the {num(PHI, 2)} points in this lesson and the 0.43 points on current price lists, so your desk’s results look slightly better than real life.</p></GhiBan>
          <HienNay k="tong-phi-phai-sinh-mot-vong" />
          <p class="fine">The book’s 0.12% is also a share of the margin, although it says “trading value” (<a href="#/dinh-chinh">errata</a>). Put up the full 140 million VND for one contract and you still pay the same 8.4 million in fees over the year, but now that is only {pct(namTheo(PHI, HOP_DONG))} of your money. When a price list quotes a percentage, ask what it is a percentage of.</p>
        </>
      }
    />
  );
}
