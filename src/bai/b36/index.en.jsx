import { useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { ChayBuoc } from '../../ban/ban.jsx';
import { num, pct, signed } from '../../core/format.js';
import { BOI, CHAN_LAI, cuoi, daoDong, HO_SO, haiMuoi, pKet, pMot, SEED_THU, SO_THU, sutCua, tangNhan, tySut } from './mo-phong.js';
import Canh from './canh.jsx';
import { giua, useTien } from '../../core/nhip.js';
import ND from './noi-dung.js';
import './b36.css';

const t1 = (x) => `${num(x, 1)} million`;
const st = (x) => `${signed(x, 1)} million`;
const lan = (x) => `${num(x, 1)} times`;
const tenBoi = (b) => `${num(b, Number.isInteger(b) ? 0 : 1)}x`;
const diem = (duong, tu = 0) => duong.map((y, i) => [i + tu, y]);
const DAU = { qua: 'sent it to paper trading', chan: 'blocked it' };
const CHUNG = [
  { id: 've', ten: 'Both equity curves' }, { id: 'sut', ten: 'Maximum drawdown' }, { id: 'dao', ten: 'Daily swings' },
  { id: 'kieu', ten: 'Market regimes' }, { id: 'ket', ten: 'Times the data was opened' }, { id: 'lydo', ten: 'Why it makes money' },
];
const CAN = { ve: 'the two equity curves', sut: 'the maximum drawdown', dao: 'the daily swings', kieu: 'the market regimes', ket: 'how many times the out-of-sample data had been opened', lydo: 'the reason it makes money' };
const KHONG_GHI = { h1: ['kieu', 'ket', 'lydo'] };
const KET = { h2: 'Opened for the first time. No other algorithm has been tested on these prices.', h3: `These prices have already been opened ${SO_THU - 1} times, to test ${SO_THU - 1} other formulas. This is formula ${SO_THU}, and the first one to pass.`, h4: 'Opened for the first time. No other algorithm has been tested on these prices.' };
const LY_DO = {
  h2: 'Big news sinks into the price over several days, so a move that has started often runs on for a while.',
  h3: 'The author can’t say. A computer search found the formula in the data.',
  h4: 'When futures drift away from the index, the gap usually closes again. A note in the margin: from the middle of the out-of-sample period on, many more desks were doing this same trade.',
};
const HAI20 = haiMuoi(SEED_THU).map(cuoi).sort((a, b) => b - a);

function DuongVon({ h, pVe }) {
  const all = [...h.trong.duong, ...h.ngoai.duong];
  const lo = Math.floor((Math.min(...all) - 0.5) / 2) * 2, hi = Math.ceil((Math.max(...all) + 0.5) / 2) * 2, n = h.trong.duong.length - 1, tu = h.toi ? 0 : 1; // Figure 14 counts from day 1, the simulated runs start from the capital on day 0
  const ticks = []; for (let t = Math.ceil(lo / 4) * 4; t <= hi; t += 4) ticks.push(t);
  return (
    <>
      <LineChart height={230} label={`Two equity curves: in-sample ends at ${st(cuoi(h.trong))}, out-of-sample at ${st(cuoi(h.ngoai))}`} refs={[0]} tipX={(v) => <em>Day {num(v)}</em>}
        series={[{ id: 't', name: 'in-sample', tone: 'dash', points: diem(h.trong.duong, tu) }, { id: 'n', name: 'out-of-sample', tone: 'white', points: diem(h.ngoai.duong, tu) }]} den={pVe === 1 ? undefined : giua(tu, n + tu, pVe)}
        x={{ min: tu, max: n + tu, ticks: [tu, 20, 40, n + tu], fmt: (v) => num(v), label: 'Trading day' }} y={{ min: lo, max: hi, ticks, fmt: (v) => num(v), tip: st }} />
      <p class="hint">Dashed line: in-sample. Solid line: out-of-sample. In millions of VND.</p>
    </>
  );
}

function Chung({ id, h, boi, pVe }) {
  const a = sutCua(h.trong.duong), b = sutCua(h.ngoai.duong), c = daoDong(h.trong.lai), d = daoDong(h.ngoai.lai);
  return (
    <section class={id === 've' || id === 'kieu' ? 'b36-rong' : ''}>
      <h4>{CHUNG.find((x) => x.id === id).ten}</h4>
      {id === 've' && <DuongVon h={h} pVe={pVe} />}
      {id === 'sut' && <p>{t1(a)} in-sample and <b>{t1(b)}</b> out-of-sample, or <b>{lan(b / a)}</b> as deep. You set your threshold at {tenBoi(boi)}.</p>}
      {id === 'dao' && <p>On a typical day, profit strayed {num(c, 2)} million from its average in-sample and <b>{num(d, 2)} million</b> out-of-sample. That is <b>{lan(d / c)}</b> as much.</p>}
      {id === 'kieu' && <KieuThiTruong h={h} />}
      {id === 'ket' && <p>{KET[h.id]}</p>}
      {id === 'lydo' && <p>{LY_DO[h.id]}</p>}
    </section>
  );
}
function KieuThiTruong({ h }) {
  const [a, b] = [tangNhan(h.trong), tangNhan(h.ngoai)], o = (x) => `${x.ngay} days, ${signed(x.tb, 2)} on average`;
  return (
    <>
      <NhatKy label="Average daily profit by market regime" cot={['Type of day', 'In-sample', 'Out-of-sample']} dong={['Trending', 'Sideways'].map((ten, i) => ({ id: ten, o: [ten, o(a[i]), o(b[i])] }))} />
      <p class="hint">Average profit per day, in millions of VND.</p>
    </>
  );
}

function DuyetThuatToan({ guess, play, keep, unlock, unlocked, read }) {
  const p = { ho: [{ xin: [] }], k: 1, nam: 1, ...play };
  const n = p.ho.length - 1, h = HO_SO[n], ho = p.ho[n], daDau = ho.dau !== undefined, het = n === HO_SO.length - 1 && daDau;
  const kqRef = useRef(null), hoRef = useRef(null);
  const toi = (r) => setTimeout(() => r.current?.focus({ preventScroll: true }), 0);
  const pVe = useTien(`${n}/${daDau || ho.xin.includes('ve')}`, 900); // vừa mở hai equity curve thì vẽ dần từng ngày
  const sua = (x) => keep({ ...p, ho: [...p.ho.slice(0, n), { ...ho, ...x }] });
  const con = 3 - ho.xin.length, che = KHONG_GHI[h.id] ?? [];
  const dong = (dau) => { sua({ dau }); if (n === HO_SO.length - 1) unlock(); toi(kqRef); };

  return (
    <>
      <div class="lead">
        <h2>You decide who moves on</h2>
        <p>Four tuned algorithms are waiting for your approval. At first you only see what each one made in its in-sample and out-of-sample runs. You can open up to three more items from its <Term k="hosogiaodich">trading profile</Term>, and then you have to decide. Whatever you approve goes through 60 sessions of <Term k="trengiay">paper trading</Term> before it touches real money.</p>
      </div>
      <div class="board">
        {!p.boi ? <>
          <div class="board-head"><h3>First, set a threshold</h3><span>You can’t change it later</span></div>
          <p>At what multiple of the in-sample <Term k="mdd">maximum drawdown</Term> do you call the out-of-sample one a problem?</p>
          <div class="b36-ky">{BOI.map((b) => <button key={b} type="button" class="btn led" onClick={() => { keep({ ...p, boi: b }); toi(hoRef); }}>{tenBoi(b)}</button>)}</div>
        </> : <>
          <div class="board-head"><h3 tabIndex={-1} ref={hoRef} style={{ outline: 'none' }}>Algorithm {n + 1} of {HO_SO.length}: {h.ten}</h3><span>{h.toi ? 'Simulated numbers' : 'Read off the figure, p. 128'}</span></div>
          <div class="b36-hai">
            <Stat label="In-sample profit" value={st(cuoi(h.trong))} tone="up" note="after 60 days" />
            <Stat label="Out-of-sample profit" value={st(cuoi(h.ngoai))} tone="up" note="after 60 days" />
          </div>
          {!daDau && <p class="hint" aria-live="polite" style={{ marginTop: '12px' }}>{con ? `You can open ${con} more ${con === 1 ? 'item' : 'items'}.` : 'You have opened all three items.'} Your drawdown threshold: {tenBoi(p.boi)}.</p>}
          {!daDau && <div class="b36-xin">{CHUNG.map((c) => (
            <button key={c.id} type="button" class="btn led" disabled={!con || ho.xin.includes(c.id) || che.includes(c.id)} onClick={() => sua({ xin: [...ho.xin, c.id] })}>{c.ten}{che.includes(c.id) ? <small>not in the book</small> : ho.xin.includes(c.id) ? <small>shown below</small> : null}</button>
          ))}</div>}
          {ho.xin.length > 0 && <div class="b36-mo">{ho.xin.map((id) => <Chung key={id} id={id} h={h} boi={p.boi} pVe={pVe} />)}</div>}
          {!daDau && <div class="b36-dau">
            <button type="button" class="btn led solid" onClick={() => dong('qua')}>Send it to paper trading</button>
            <button type="button" class="btn led solid" onClick={() => dong('chan')}>Block it</button>
          </div>}
          {daDau && <KetLuan h={h} ho={ho} boi={p.boi} guess={guess} kqRef={kqRef} pVe={pVe}>
            {!het && <button type="button" class="btn led solid" onClick={() => { keep({ ...p, ho: [...p.ho, { xin: [] }] }); toi(hoRef); }}>Review algorithm {n + 2}</button>}
          </KetLuan>}
          {het && <TongKet p={p} />}
          {het && <DemSoLan p={p} keep={keep} />}
        </>}
        {unlocked && <div class="actions" style={{ marginTop: '18px' }}><button type="button" class="btn led solid" onClick={read}>See why</button></div>}
      </div>
      <p class="fine">The numbers for algorithm 1 were read off Figure 14, so some points may be off by up to 0.3%. One percent there counts as 1 million on 100 million VND of capital. Algorithms 2 to 4 are computer-generated, and these runs were picked because they show each problem clearly.</p>
      {!unlocked && <p class="fine">Decide on all four algorithms to open the explanation.</p>}
    </>
  );
}

const VI_SAO = {
  h1: (h) => <>The two runs made almost the same profit, but their equity curves look nothing alike. The out-of-sample drawdown was {t1(sutCua(h.ngoai.duong))}, {lan(tySut(h))} the in-sample one, and daily profit swung {lan(daoDong(h.ngoai.lai) / daoDong(h.trong.lai))} as much. Find out why before you go any further (p. 127).</>,
  h2: () => <>It made less because the out-of-sample period had fewer trending days. Look at each type of day separately and it behaves just as it did in-sample. The market was different. The algorithm isn’t broken (p. 127).</>,
  h3: () => <>These out-of-sample prices had been opened {SO_THU} times. All {SO_THU} formulas were built to have an expected profit of zero, yet their results ran from {st(HAI20[SO_THU - 1])} to {st(HAI20[0])}. The one you reviewed was simply the luckiest. Nothing in its equity curve or drawdown gives that away. Only the number of openings does. To test it again, you have to wait for new prices (p. 129).</>,
  h4: (h) => <>It is still in profit overall, but the equity curve turned down on day 40 and the drawdown reached {t1(sutCua(h.ngoai.duong))}, {lan(tySut(h))} the in-sample one. Its reason for making money is fading, because many desks are now after the same price gap.</>,
};
const SAU = {
  h2: { qua: 'It did well in paper trading and moved on to a small account.', chan: 'Because you blocked it, you missed out on this.' },
  h3: { qua: 'It made next to nothing in paper trading, and it took up three months.', chan: 'By blocking it, you avoided three months of pointless paper trading.' },
  h4: { qua: 'It lost in paper trading and was dropped there. No real money was lost, but it took up three months.', chan: 'By blocking it, you avoided three months of pointless paper trading.' },
};
const TE = HO_SO[0].ngoai.lai, TE_NHAT = Math.min(...TE); // lai[i] is the profit of day i + 2 in Figure 14
function KetLuan({ h, ho, boi, guess, kqRef, pVe, children }) {
  const dung = ho.dau === h.dung, vuot = tySut(h) > boi, thay = h.khoa.find((k) => ho.xin.includes(k));
  return (
    <div class="verdict b36-doan" tabIndex={-1} ref={kqRef}>
      <p><b>You {DAU[ho.dau]}. {dung ? 'The evidence supports that.' : h.dung === 'qua' ? 'That was a mistake: this one deserved to pass.' : 'That was a mistake: this one should have been stopped.'}</b> {VI_SAO[h.id](h)}</p>
      {h.id === 'h1' && <p>The worst out-of-sample day was day {TE.indexOf(TE_NHAT) + 2}, which <b class="down">lost about {t1(-TE_NHAT)}</b>. You had guessed {SAY[guess]}.</p>}
      <p>{thay ? `You checked what mattered here: ${CAN[thay]}.` : `What mattered here was ${CAN[h.khoa[0]]}, and you didn’t check it.`} Going by your {tenBoi(boi)} threshold alone, this algorithm would have been {vuot ? 'blocked' : 'let through'}, because its drawdown was {lan(tySut(h))} the in-sample one.</p>
      {!ho.xin.includes('ve') && <DuongVon h={h} pVe={pVe} />}
      {h.id === 'h2' && !ho.xin.includes('kieu') && <KieuThiTruong h={h} />}
      {h.toi ? <p>The next 60 sessions: <b class={cuoi(h.toi) >= 0 ? 'up' : 'down'}>{st(cuoi(h.toi))}</b> on 100 million VND. {SAU[h.id][ho.dau]} <span class="hint">{h.loXau ? `${tangNhan(h.toi)[0].ngay} of those days were trending. In 1,000 reruns with other seeds, ${num(h.loToi)} lost money. With as few trending days as in the out-of-sample period, ${num(h.loXau)} did.` : `In 1,000 reruns with other seeds, ${num(h.loToi)} lost money.`}</span></p>
        : <p class="hint">The book doesn’t say what happened to this algorithm afterwards.</p>}
      <div class="actions">{children}</div>
    </div>
  );
}

function TongKet({ p }) {
  const dung = p.ho.filter((x, i) => x.dau === HO_SO[i].dung).length;
  const ket = (h, b) => (tySut(h) > b ? 'block' : 'pass');
  return (
    <div class="verdict b36-doan">
      <h3>You went with the evidence on {dung} of 4 algorithms</h3>
      <NhatKy label="Summary of the four algorithms" cot={['Algorithm', 'You', 'Evidence', ...BOI.map((b) => `At ${tenBoi(b)}`)]} dong={HO_SO.map((h, i) => ({ id: h.id, o: [h.ten, p.ho[i].dau === 'qua' ? 'pass' : 'block', h.dung === 'qua' ? 'pass' : 'block', ...BOI.map((b) => ket(h, b))] }))} />
      <p>With these four, a 1x threshold blocks the healthy price momentum algorithm, and a 3x threshold lets the failing arbitrage one through. In live trading, Algotrade stops at 1.5x (p. 163), and here that level tells the two apart. Formula 20 gets past every threshold. To catch it, you have to ask how many times the out-of-sample data had been opened.</p>
      <p><b>Don’t put too much faith in 1.5x, though.</b> Over 1,000 more simulated pairs of runs for each type, it wrongly blocks {pct(CHAN_LAI.h2[1] / 1000)} of the price momentum algorithms and catches only {pct(CHAN_LAI.h4[1] / 1000)} of the failing ones. With just 60 days on each side, drawdown alone barely separates them. You also need the market regimes and the reason for the profit.</p>
    </div>
  );
}

function DemSoLan({ p, keep }) {
  const v = pKet(p.k, p.nam), DS = Array.from({ length: 20 }, (_, i) => [i + 1, pKet(i + 1, p.nam) * 100]);
  return (
    <div class="verdict">
      <h3>What if you test one more algorithm on the same prices?</h3>
      <div class="b36-ket" style={{ marginTop: '12px' }}>
        <div>
          <p>Suppose every algorithm you try is worthless. This is the chance that at least one of them still shows a <Term k="sharpe">Sharpe ratio</Term> above 1 out-of-sample.</p>
          <Slider label="Algorithms tested on the same prices" min={1} max={20} value={p.k} onInput={(k) => keep({ ...p, k })} fmt={(x) => num(x)} />
          <Segments label="Length of the out-of-sample period" value={p.nam} options={[{ v: 1, ten: '1 year' }, { v: 3, ten: '3 years' }]} onChange={(nam) => keep({ ...p, nam })} />
          <p aria-live="polite">{num(p.k)} {p.k === 1 ? 'algorithm' : 'algorithms'} tested on {p.nam} {p.nam === 1 ? 'year' : 'years'} of prices: <b>{pct(v, 1)}</b>. For a single one it is {pct(pMot(p.nam), 1)}.</p>
        </div>
        <LineChart height={240} label={`Chance that at least one worthless algorithm passes, by number of tries. At ${p.k} it is ${pct(v, 1)}`} refs={[]} tipX={(x) => <em>{num(x)} tested</em>}
          series={[{ id: 'p', name: 'at least one passes', tone: 'white', points: DS, end: false }]} dots={[{ x: p.k, y: v * 100, tone: 'tc', big: true }]}
          x={{ min: 0.5, max: 20.5, ticks: [1, 5, 10, 15, 20], fmt: (x) => num(x), label: 'Algorithms tested' }} y={{ min: 0, max: 100, ticks: [0, 25, 50, 75, 100], fmt: (x) => `${num(x)}%`, tip: (x) => `${num(x, 1)}%` }} />
      </div>
      <p class="hint" style={{ marginTop: '12px' }}>The formula is 1 − (1 − p)^k and assumes the algorithms are unrelated. Real ones usually resemble each other, so the true chance is a little lower.</p>
      <TableView title="See the numbers" head={['Algorithms', '1 year', '3 years']} rows={[1, 5, 10, 20].map((k) => [k, pct(pKet(k, 1), 1), pct(pKet(k, 3), 1)])} />
    </div>
  );
}

const SAY = { nho: 'about 0.7 million, the same as in-sample', vua: 'about 1.4 million, twice the in-sample figure', lon: 'about 4 million, nearly six times the in-sample figure' };
const MO_DAU = {
  nho: 'The worst out-of-sample day lost about 4.1 million, nearly six times the 0.7 million you guessed.',
  vua: 'The worst out-of-sample day lost about 4.1 million. You guessed twice the in-sample loss, and it was nearly six times.',
  lon: 'You were close: the worst out-of-sample day lost about 4.1 million, nearly six times the in-sample one.',
};

export default function Lesson36() {
  return (
    <LessonShell id={36}
      intro={
        <div class="prose">
          <p>The algorithm has been tuned. Its author brings you two runs of 60 trading days, each on 100 million VND. The <Term k="trongmau">in-sample</Term> run made 11.9 million and the out-of-sample run made 11.8 million. “It’s the same result,” the author says. “Just approve it.”</p>
          <p>In-sample, the worst single day lost 0.7 million. You haven’t been shown the out-of-sample <Term k="duongvon">equity curve</Term>.</p>
        </div>
      }
      slip={{
        title: 'How much did the worst out-of-sample day lose?',
        options: [
          { id: 'nho', text: 'About 0.7 million, the same as in-sample' },
          { id: 'vua', text: 'About 1.4 million, twice as much' },
          { id: 'lon', text: 'About 4 million, nearly six times as much' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <DuyetThuatToan {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]} Both runs end near the same profit, but they get there very differently (<Page n="127–128" />).</p>
          <p>So don’t stop at total profit. Compare the whole <Term k="hosogiaodich">trading profile</Term>: drawdown, losing streaks, how much daily returns swing. If the two differ, look for the reason first, because it may only be a different <Term k="trangthai">market regime</Term>. Your drawdown limit is a multiple of the in-sample one, and you set it in advance (<Page n="127" />).</p>
          <p>Every algorithm you test on the same out-of-sample data is another chance for a lucky one to pass. This is <Term k="vetcan">data snooping</Term>. The book calls it data depletion (<Page n="129" />). <Term k="trengiay">Paper trading</Term> avoids it because the data is completely new.</p>
          <p>Testing has four stages: out-of-sample data, paper trading, a small account to see how real orders fill, then <Term k="giamsat">live monitoring</Term>, because the reason an algorithm makes money can disappear (<Page n="129–130" />). The book says that doing well in paper trading proves an algorithm isn’t overfitted. That is too strong, as the <a href="#/dinh-chinh">errata</a> page explains.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Now back to the algorithm on your own desk. Step 6 opens the out-of-sample data you set aside at the start. Run it only once. Failing, tuning again and retesting until something passes would turn this data into in-sample data too, and your algorithm would end up like formula 20.</p>
          <ChayBuoc n={6} />
        </>
      }
    />
  );
}
