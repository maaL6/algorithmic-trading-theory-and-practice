import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart, Spark } from '../../ui/chart.jsx';
import { XepThe } from '../../ui/hinh.jsx';
import { GhiBan, useBan, veThiTruong } from '../../ban/ban.jsx';
import { useApp } from '../../core/app.jsx';
import { num, pct, signed, signedPct } from '../../core/format.js';
import { giua, useTien } from '../../core/nhip.js';
import { boGiau, daSoLai, GIAO, HE, KIEU, KIEUS, lai, loat, LUAT, mayChon, MAY_LON, N, NAM, namLa, PHI, phanVi, SO_TT, seedGiua, soBo, THUOC, tranDau } from './mo-phong.js';
import Canh from './canh.jsx';
import ND, { THE } from './noi-dung.js';
import './b12.css';

const TEN = { 'quan-tinh': 'Price momentum', 'hoi-quy': 'Mean reversion', luoi: 'Grid', chia: 'Even split', ngoai: 'Stay out' };
const ten = (k) => (k === 'luoi' ? 'the grid' : TEN[k].toLowerCase()); // the name inside a sentence
const VIEC = {
  'quan-tinh': 'If yesterday’s price was more than 0.5% above the SMA, buy today. If it was more than 0.5% below, sell today. Close everything at the end of the day.',
  'hoi-quy': 'This is price momentum turned around: buy when the price is more than 0.5% below the SMA, sell when it is more than 0.5% above. Everything is closed at the end of the day here too.',
  luoi: 'For every 0.5% the price drops below the SMA, buy with another third of the capital. For every 0.5% it climbs, sell a third. Positions stay open overnight and there is no stop-loss.',
};
const trieu = (r) => `${num(100 * (1 + r))} million`;
const mau = (r) => (r > 0 ? 'up' : 'down');

// Position by day: bars up are long, bars down are short.
const hienToi = (p) => (p === 1 ? undefined : { clipPath: `inset(0 ${100 * (1 - p)}% 0 0)` }); // reveal from left to right
function DaiLenh({ pos, chon, nhan, p = 1 }) {
  const w = 300 / pos.length;
  return (
    <svg class="b12-dai" style={hienToi(p)} viewBox="0 0 300 20" preserveAspectRatio="none" role="img" aria-label={nhan}>
      {Array.from(pos, (p, i) => (p ? <rect key={i} class={p > 0 ? 'mua' : 'ban'} x={i * w} width={w} y={p > 0 ? 10 - 10 * p : 10} height={10 * Math.abs(p)} /> : null))}
      <line x1="0" x2="300" y1="10" y2="10" />
      {chon !== undefined && <rect class="chon" x={chon * w - 0.6} width="1.2" y="0" height="20" />}
    </svg>
  );
}
// One scale for charts that sit side by side, so you can see which one swings more. Only the visible part of the price counts.
const thang = (ds) => { const l = ds.flatMap((v) => Array.from(v, (x) => Math.log(x / v[0]))); return [Math.min(...l) - 0.01, Math.max(...l) + 0.01]; };
const GiaNho = ({ gia, toi = gia.length, moc = [], nhan, bien: [lo, hi] }) => {
  const v = Array.from(gia.slice(0, toi), (x) => x / gia[0]);
  return (
    <div class="b12-gia" style={{ '--toi': `${(100 * toi) / gia.length}%` }}>
      <div><Spark values={v} lo={lo} hi={hi} tone="white" label={nhan} /></div>
      {moc.map((m) => <i key={m} style={{ left: `${(100 * m) / gia.length}%` }} />)}
    </div>
  );
};
const VonNho = ({ equity, nhan, bien: [lo, hi], p = 1 }) => {
  return <div class="b12-von" style={hienToi(p)}><Spark values={equity} lo={lo} hi={hi} tone={mau(equity[equity.length - 1] - 1)} label={nhan} /></div>;
};

// The button sits below three charts, so on a phone we scroll back to the top of the board to show the result.
const veDau = (ref, luon) => setTimeout(() => {
  if (ref.current && (luon || ref.current.getBoundingClientRect().top < 0)) ref.current.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
}, 0);

// The same number, three rules, three actions. Drag the slider to go day by day.
const PHAN = ['', 'one third', 'two thirds', 'full size'];
const viecNay = (l, p) => (p === 0 ? (l === 'luoi' ? 'Hold nothing' : 'Stay out') : l === 'luoi' ? `${p > 0 ? 'Long' : 'Short'}, ${PHAN[Math.round(Math.abs(p) * 3)]}` : p > 0 ? 'Buy' : 'Sell');
function BaLuat() {
  const [t, setT] = useState(18);
  const { gia, tb, pos } = THUOC;
  const g = gia[t - 1] / tb[t - 1] - 1;
  return (
    <section class="board">
      <div class="board-head"><h3>One number, three rules</h3><span>Simulated prices, in points</span></div>
      <p class="lead-in">The number is how far yesterday’s price was from its {N}-<Term k="phien">day</Term> simple moving average, or <Term k="sma">SMA</Term>. Drag the slider to see what each rule does on the following day.</p>
      <figure class="solo b12-hoc">
        <figcaption>The white line is the price, the yellow line is the {N}-day SMA.</figcaption>
        <LineChart height={190} label="Price and 12-day SMA over 60 simulated days" tipX={(v) => <em>Day {v}</em>}
          series={[{ id: 'g', name: 'price', tone: 'white', points: gia.map((v, i) => [i + 1, v]), end: false }, { id: 't', name: 'SMA', tone: 'tc', points: tb.map((v, i) => [i + 1, v]), end: false }]}
          x={{ min: 1, max: gia.length, ticks: [1, 20, 40, 60], fmt: num, label: 'Day' }} y={{ min: 1130, max: 1250, ticks: [1140, 1180, 1220], fmt: num }}
          marks={[{ x: t, label: 'yesterday' }]} />
      </figure>
      <div class="controls"><Slider label="Yesterday was" min={1} max={gia.length - 1} value={t} onInput={setT} fmt={(v) => `day ${v}`} /></div>
      <p>Yesterday the price was {num(gia[t - 1])} and the SMA was {num(tb[t - 1])}, a gap of <b>{signedPct(g, 1)}</b>. So today:</p>
      <dl class="b12-viec">
        {LUAT.map((l) => <div key={l}><dt>{TEN[l]}</dt><dd>{viecNay(l, pos[l][t])}</dd></div>)}
      </dl>
    </section>
  );
}

function SanDau({ play, keep, dauTien, vao, thuGon, dau }) {
  const luat = play.luat ?? dauTien, doan = play.doan?.[luat] ?? {}, xong = play.da.includes(luat);
  const [dem, setDem] = useState(0);
  const du = KIEUS.filter((k) => doan[k]).length;
  const dung = KIEUS.filter((k) => (doan[k] === 'lai') === daSoLai(luat, k)).length;
  const tiep = LUAT.find((l) => l !== luat && !play.da.includes(l));
  const tienDo = useTien(`${play.da.length}/${dem}`, 900);
  const tran = KIEUS.map((k) => tranDau(dem ? ((seedGiua(k) + dem * 7) % SO_TT) + 1 : seedGiua(k), k));
  const bienGia = thang(tran.map((t) => t.gia)), bienVon = thang(tran.map((t) => t.kq[luat].equity));
  const doi = (l) => { keep({ luat: l }); setDem(0); };
  const dat = (k, v) => keep({ doan: { ...play.doan, [luat]: { ...doan, [k]: v } } });
  return (
    <section class="board" ref={dau}>
      <div class="board-head"><h3>Test the rules, {play.da.length + (xong ? 0 : 1)} of 3</h3><span>100 million VND, one year, simulated prices</span></div>
      <Segments label="Rule being tested" value={luat} options={LUAT.map((v) => ({ v, ten: TEN[v] }))} onChange={doi} />
      <p class="lead-in">{VIEC[luat]}</p>
      {!xong && <p class="lead-in">Each chart below shows one kind of market, or <Term k="trangthai">market regime</Term>. <b>Guess first:</b> if you ran this rule on {SO_TT} markets like the one in the chart, would most of them make money or lose it?</p>}
      <div class="b12-san">
        {KIEUS.map((k, i) => {
          const tt = tran[i], kq = tt.kq[luat], n = lai(loat(luat, k));
          const trung = (doan[k] === 'lai') === daSoLai(luat, k);
          return (
            <figure key={k}>
              <figcaption><b>{KIEU[k].ten}</b> {KIEU[k].y}</figcaption>
              <GiaNho gia={tt.gia} bien={bienGia} nhan={`One simulated year of a ${KIEU[k].ten.toLowerCase()} market, from ${num(tt.gia[0])} to ${num(tt.gia[NAM - 1])} points`} />
              {xong ? (
                <>
                  <DaiLenh p={tienDo} pos={kq.pos} nhan={`Daily position of the ${TEN[luat].toLowerCase()} rule`} />
                  <VonNho p={tienDo} equity={kq.equity} bien={bienVon} nhan={`100 million became ${trieu(kq.ret)}`} />
                  <p>In this chart, 100 million became <b class={mau(kq.ret)}>{trieu(kq.ret)}</b>.</p>
                  <p>Across {SO_TT} markets: <b class={mau(n - SO_TT / 2)}>{num(n)} made money, {num(SO_TT - n)} lost</b>. <span class="b12-cham">{trung ? '✓ You got it.' : `✕ You guessed most would ${doan[k] === 'lai' ? 'win' : 'lose'}.`}</span></p>
                </>
              ) : (
                <Segments label={<span class="sr">{KIEU[k].ten}: do most make money or lose it?</span>} value={doan[k]} options={[{ v: 'lai', ten: 'Most make money' }, { v: 'lo', ten: 'Most lose money' }]} onChange={(v) => dat(k, v)} />
              )}
            </figure>
          );
        })}
      </div>
      {xong ? (
        <>
          <p>With {ten(luat)} you got <b>{dung} of 3</b> kinds of market right.</p>
          <p class="hint">From top to bottom: the price, the <Term k="vithe">position</Term> each day (white bars up are long, gray bars down are short), then the capital. The yellow line is the starting level. All three charts share one scale. {dem ? 'These are three other markets of the same kinds.' : `The markets drawn here are the ones closest to the middle result out of ${SO_TT}, not the best-looking ones.`}</p>
          <div class="actions">
            {tiep && <button type="button" class="btn led solid" onClick={() => { doi(tiep); veDau(dau); }}>Try {ten(tiep)} next</button>}
            {play.da.length === 3 && <button type="button" class="btn led solid" onClick={vao}>{thuGon ? 'Collapse this part' : 'Go to the unlabeled markets'}</button>}
            <button type="button" class="btn led" onClick={() => setDem(dem + 1)}>Show three more markets like these</button>
          </div>
        </>
      ) : (
        <div class="actions">
          <button type="button" class="btn led solid" disabled={du < 3} onClick={() => { keep({ da: [...play.da, luat] }); veDau(dau); }}>Run {ten(luat)} on all three markets</button>
          {du < 3 && <span class="hint">{3 - du} {du === 2 ? 'market' : 'markets'} left to guess.</span>}
        </div>
      )}
      <BangDiem da={play.da} />
    </section>
  );
}

// Once all three rules are done this part shrinks to its score table, so the next part isn't too far down on a phone.
function SanGon({ mo }) {
  return (
    <section class="board">
      <div class="board-head"><h3>How the three rules did</h3><span>Each cell is {SO_TT} simulated markets</span></div>
      <BangDiem da={LUAT} />
      <div class="actions"><button type="button" class="btn led" onClick={mo}>Reopen the rule tests</button></div>
    </section>
  );
}

function BangDiem({ da }) {
  return (
    <div class="b12-diem">
      <table class="quote">
        <caption>Markets that made money, out of {SO_TT}, with the <Term k="trungvi">median</Term> result underneath</caption>
        <thead><tr><th scope="col">Rule</th>{KIEUS.map((k) => <th key={k} scope="col">{KIEU[k].ten}</th>)}</tr></thead>
        <tbody>
          {LUAT.map((l) => (
            <tr key={l}><th scope="row">{TEN[l]}</th>
              {KIEUS.map((k) => { if (!da.includes(l)) return <td key={k}>?</td>; const a = loat(l, k); return <td key={k} class={mau(lai(a) - SO_TT / 2)}>{lai(a)}<small>{signedPct(phanVi(a, 0.5))}</small></td>; })}</tr>
          ))}
        </tbody>
      </table>
      {da.length === 3 && <p>Read down the columns. The rule that wins big in a sideways market loses big in a trend, and the other way around. In the last column, no rule makes money in most markets. A price that jumps around with no direction gives a rule nothing to work with, and every <Term k="vonggiaodich">round trip</Term> still costs {num(PHI, 2)} points.</p>}
    </div>
  );
}

const CHON = [...LUAT, 'ngoai'];
const NGAN = { 'quan-tinh': 'Momentum', 'hoi-quy': 'Mean reversion', luoi: 'Grid', ngoai: 'Stay out' };
function GiauTen({ play, keep, dau }) {
  const bo = play.bo ?? 0, giao = play.giao ?? {}, chay = play.chay;
  const ds = useMemo(() => boGiau(soBo(bo)), [bo]), tienDo = useTien(chay, 900);
  const bien = thang(ds.map((t) => (chay ? t.gia : t.gia.slice(0, HE))));
  const du = Object.keys(giao).length, kq = ds.map((t, i) => (giao[i] === 'ngoai' ? 0 : t.kq[giao[i]] ?? 0)), tong = kq.reduce((a, b) => a + b, 0);
  const may = mayChon();
  return (
    <section class="board" ref={dau}>
      <div class="board-head"><h3>Three unlabeled markets, set {bo + 1}</h3><span>Simulated prices, 100 million VND in each</span></div>
      <p class="lead-in">You only get to see the first {HE} days, and nobody tells you which kind of market you are looking at. Give each one to a rule, or stay out. A market can switch to another kind partway through, without warning.</p>
      <div class="b12-san">
        {ds.map((t, i) => {
          const d = t.doan[1];
          return (
            <figure key={`${bo}-${i}`}>
              <figcaption><b>Market {i + 1}{chay && ':'}</b> {chay && <>{KIEU[t.doan[0].kieu].ten.toLowerCase()}{d ? <> at first, then <b>{KIEU[d.kieu].ten.toLowerCase()}</b> from day {d.tu}</> : ' from start to finish'}.</>}</figcaption>
              <GiaNho gia={t.gia} bien={bien} toi={chay ? Math.round(giua(HE, NAM, tienDo)) : HE} moc={chay && d ? [HE, d.tu] : [HE]} nhan={chay ? 'Price over the whole year' : `Price over the first ${HE} days, the rest is hidden`} />
              {chay ? (
                <>
                  <p>{giao[i] === 'ngoai' ? 'You stayed out' : `You picked ${ten(giao[i])}`}: <b class={kq[i] ? mau(kq[i]) : 'tc'}>{signed(kq[i] * 100)} million</b>.</p>
                  <p class="hint">All three rules here, in million VND: {LUAT.map((l) => `${NGAN[l].toLowerCase()} ${signed(t.kq[l] * 100)}`).join(', ')}.</p>
                </>
              ) : (
                <Segments label={<span class="sr">Who runs market {i + 1}?</span>} value={giao[i]} options={CHON.map((v) => ({ v, ten: NGAN[v] }))} onChange={(v) => keep({ giao: { ...giao, [i]: v } })} />
              )}
            </figure>
          );
        })}
      </div>
      {chay ? (
        <div class="verdict">
          <p>Your 300 million became <b class={tong ? mau(tong) : 'tc'}>{num(300 + tong * 100)} million</b>. The gray line marks the day you had to decide{ds.some((t) => t.doan[1]) && ', and the second gray line is where the market changed'}.</p>
          <p class="b12-cach">We also had a computer play 200 sets. In each market it picked whichever rule had earned the most over the first {HE} days, and stayed out when all three were losing. Where the market stayed the same, it made money {pct(may.giu.lai / may.giu.vao)} of the times it put money in. Where the market changed, that dropped to {pct(may.doi.lai / may.doi.vao)}. On another {num(MAY_LON.bo)} sets, the two figures were {pct(MAY_LON.giu)} and {pct(MAY_LON.doi)}.</p>
          <p class="hint">Every set has exactly one market that changes. {bo === 0 ? 'Set 1 was picked by hand to be easy to read: one market is clearly sideways before it changes, and the volatile one visibly jumps both up and down. From set 2 on, they come in order with no picking.' : 'This set simply came next in order. Nobody picked it. A volatile market can sometimes look like a trend, but that is only a run of random days that happened to go the same way.'}</p>
          <div class="actions"><button type="button" class="btn led" disabled={bo >= 199} onClick={() => { keep({ bo: bo + 1, giao: {}, chay: false }); veDau(dau); }}>Play set {bo + 2}</button></div>
        </div>
      ) : (
        <div class="actions">
          <button type="button" class="btn led solid" disabled={du < 3} onClick={() => { keep({ chay: true }); veDau(dau); }}>Run the remaining {NAM - HE} days</button>
          {du < 3 && <span class="hint">{3 - du} {du === 2 ? 'market' : 'markets'} left to assign.</span>}
        </div>
      )}
    </section>
  );
}

function NamToi({ guess, read }) {
  return (
    <section class="board">
      <div class="board-head"><h3>Your pick over 600 simulated years</h3><span>200 years of each kind of market</span></div>
      <p class="lead-in">Nobody knows which kind of market next year will bring, so here all three are mixed together. The table compares the four ways of handing out the money.</p>
      <table class="quote b12-nam">
        <thead><tr><th scope="col">Money goes to</th><th scope="col">Winning years</th><th scope="col">Middle year</th><th scope="col">Very bad year</th></tr></thead>
        <tbody>
          {GIAO.map((g) => { const a = namLa(g), m = phanVi(a, 0.5); return (
            <tr key={g} class={g === guess ? 'ban' : ''}><th scope="row">{TEN[g]}{g === guess && ' (you)'}</th><td>{pct(lai(a) / a.length)}</td><td class={mau(m)}>{signedPct(m)}</td><td class="down">{signedPct(phanVi(a, 0.05))}</td></tr>
          ); })}
        </tbody>
      </table>
      <p class="hint">“Middle year”: line up all 600 years from worst to best and take the one in the middle. “Very bad year”: only about one year in 20 turns out that bad or worse.</p>
      <div class="verdict">
        <p>{guess === 'chia'
          ? <><b>The even split makes money least often, in only {pct(lai(namLa('chia')) / 600)} of years.</b> Price momentum and mean reversion place opposite orders every single day, so those two shares cancel each other out while both keep paying costs. In exchange, its very bad year is the mildest of the four.</>
          : <><b>You picked {ten(guess)}, which makes money in {pct(lai(namLa(guess)) / 600)} of years.</b> None of the four choices wins in even half the years. There is nothing wrong with your rule. It just needs to meet the right kind of market.</>}</p>
        <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
      </div>
    </section>
  );
}

const NHOM = [
  { id: 'nhanh', ten: 'Being faster than others', y: 'Hesitate and somebody else takes it.' },
  { id: 'tin', ten: 'More kinds of data', y: 'News, financial statements, fund documents, every single fill.' },
  { id: 'nhieu', ten: 'Short selling stocks', y: 'Borrow a stock to sell it, while buying another one.' },
];
function ConLai({ play, keep }) {
  const xep = play.xep ?? {}, dung = Object.fromEntries(THE.map((t) => [t.id, t.dung]));
  const du = THE.every((t) => xep[t.id]), trung = THE.filter((t) => xep[t.id] === t.dung).length;
  return (
    <section class="board">
      <details class="b12-them" open={Object.keys(xep).length > 0}>
      <summary><b>The rest of the list</b> <span>Optional, about 2 minutes</span></summary>
      <p class="lead-in">Your desk has one price per day, an ordinary computer and VN30 futures. The book also covers the nine ways to make money below, but each one needs something your desk doesn’t have yet. What is it?</p>
      <XepThe the={THE} nhom={NHOM} xep={xep} khoa={play.cham} dung={play.cham ? dung : undefined} loi={play.cham ? Object.fromEntries(THE.map((t) => [t.id, t.loi])) : {}} onXep={(t, n) => keep({ xep: { ...xep, [t]: n } })} />
      {play.cham ? <p class="verdict"><b>You sorted {trung} of {THE.length} cards correctly.</b> Data, speed and market regulations rule out most of the list before anyone gets to talk about profit. The three rules you just tested need nothing but the price, so they can go through all nine steps with you.</p>
        : <div class="actions"><button type="button" class="btn led solid" disabled={!du} onClick={() => keep({ cham: true })}>Check all {THE.length} cards</button></div>}
      </details>
    </section>
  );
}

const MOI = { da: [], doan: {} };
function Choi({ guess, play: p, keep, unlock, unlocked, read }) {
  const play = { ...MOI, ...p }, moMan = play.da.length === 3, daChay = play.chay || (play.bo ?? 0) > 0;
  const [moLai, setMoLai] = useState(false), dau = useRef(null), san = useRef(null);
  const vao = moMan && (play.vao || daChay), gon = vao && !moLai;
  const ghi = (x) => { keep(x); if (x.chay) unlock(); };
  return (
    <div class="b12-ca">
      {gon ? <SanGon mo={() => { setMoLai(true); veDau(san, true); }} /> : (
        <>
          <BaLuat />
          <SanDau dau={san} play={play} keep={keep} dauTien={guess === 'chia' ? 'quan-tinh' : guess} thuGon={vao} vao={() => { setMoLai(false); keep({ vao: true }); veDau(dau, true); }} />
        </>
      )}
      {vao ? <GiauTen play={play} keep={ghi} dau={dau} /> : <p class="fine">Test all three rules to move on to the unlabeled markets.</p>}
      {(daChay || unlocked) && <NamToi guess={guess} read={read} />}
      {(daChay || unlocked) && <ConLai play={play} keep={keep} />}
      <p class="fine">Every price here is simulated with a fixed seed.{daChay && ' The three kinds of market were built to be clear-cut, and most of them stay the same all year, while real markets mix all three.'} Capital is split into any fraction to keep the arithmetic simple, although a real futures contract can only be bought whole. Each round trip costs {num(PHI, 2)} points, covering taxes, fees and <Term k="truotgia">slippage</Term>.</p>
    </div>
  );
}

const NAM_XAU = { 'quan-tinh': 'a sideways market, where every move it chases turns around', 'hoi-quy': 'a price that keeps going one way, where every bet against the move loses', luoi: 'a price that keeps going one way, where the position grows along with the loss' };
function ChonGiaThuyet() {
  const { desk } = useBan(), g = useApp().state.lessons[12]?.guess;
  return (
    <>
      <GhiBan k="giaThuyet">
        <p>{g && g !== 'chia' ? `At the start of this lesson you gave the money to ${ten(g)}. Do you want to stay with it or change your mind? ` : ''}Any of the three can make it through all nine steps, so choose by how much you could stand to lose in a very bad year. In the test you just ran, that was {LUAT.map((l) => `${signedPct(phanVi(namLa(l), 0.05))} for ${ten(l)}`).join(', ').replace(/, ([^,]*)$/, ' and $1')}.</p>
      </GhiBan>
      {desk.giaThuyet && <p>From now on, your desk is betting that the market will suit {ten(desk.giaThuyet)}. What it fears most is {NAM_XAU[desk.giaThuyet]}. In the lessons ahead it will run in a simulated market of its own. {veThiTruong(desk.giaThuyet)}</p>}
    </>
  );
}

export default function Bai12() {
  return (
    <LessonShell id={12}
      intro={
        <div class="prose">
          <p>Your desk has 100 million VND to trade VN30 <Term k="hopdongtuonglai">futures</Term>, so it can bet on the price going up or going down. Three <Term k="thuattoan">algorithms</Term> are waiting for you to choose one to run all of next year. They look at nothing but the price, and still they argue every morning: when one says buy, another says sell.</p>
          <p>Nobody knows yet whether next year’s market will drift sideways, run in one direction or jump all over the place.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Which one gets the 100 million?',
        options: [
          { id: 'quan-tinh', text: 'Price momentum: buy when the price is rising, sell when it is falling' },
          { id: 'hoi-quy', text: 'Mean reversion: buy when the price falls far below its average, sell when it climbs far above' },
          { id: 'luoi', text: 'Grid: buy a bit more on every step down, sell a bit on every step up' },
          { id: 'chia', text: 'Split it evenly across all three, so that one can make up for another’s losses' },
        ],
        say: (g) => (g === 'chia' ? 'an even split across all three rules' : `everything on ${ten(g)}`),
      }}
      sim={(p) => <Choi {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 'chia' ? 'You split the money to be safe. But price momentum and mean reversion always end up on opposite sides of the same trade, so running both is like paying fees to bet against yourself. ' : `You put everything on ${ten(g)}. Whether it makes money depends more on the kind of market than on the rule itself. `}
            Each rule is a bet on how the price will move.
          </p>
          <p><Term k="quantinh">Price momentum</Term> bets that a move will keep going. <Term k="hoiquy">Mean reversion</Term> bets that a price far from its usual level will come back (<Page n="37" />). So does the <Term k="luoi">grid</Term>, which works best when the market swings back and forth (<Page n="38" />). On the same chart, one side buys just as the other sells. In a sideways market, momentum pays mean reversion. In a trend, it’s the other way around.</p>
          <p>Momentum was Vietnam’s favorite strategy while Covid lasted, but the book adds that nothing guarantees it will keep working in the long term (<Page n="37" />). You just saw why: the <Term k="trangthai">market regime</Term> only looks obvious once it’s over.</p>
          <p>The book lists eleven groups of strategies (<Page n="36–38" />). The other eight (nine cards above, because market neutral has two) need speed, data beyond the price, or <Term k="bankhong">short selling</Term> of stocks, and your desk doesn’t have any of those yet.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <ChonGiaThuyet />
          <HienNay k="ban-khong" />
          <HienNay k="tien-mo-mot-hop-dong" />
        </>
      }
    />
  );
}
