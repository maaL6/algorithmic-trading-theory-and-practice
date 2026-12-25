import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { useWidth } from '../../core/app.jsx';
import { money, num, pct, signedPct } from '../../core/format.js';
import { BO, HIEM, KIN, MA_THAT, NHIEU_VAN, O, SAU, SO_BO, TAU, TIEN, TOI_THIEU, TONG, TRO_LY, TRONG, boKhoe, cot, duongVon, lechNam, moiBo, tuongQuan, xepHang, xepLoai } from './mo-phong.js';
import Canh from './canh.jsx';
import { giua, useTien, useTron } from '../../core/nhip.js';
import ND from './noi-dung.js';
import './b31.css';

const mau = (x) => (x > 0.0005 ? 'up' : x < -0.0005 ? 'down' : 'tc');
const p0 = (x) => signedPct(x, 0);
const tenBo = (j) => { const b = BO[j]; return `look back ${b.nhin} sessions, threshold ${num(b.lech, 1)}%, enter at ${b.gio}`; };
const bo = (n) => `${num(n)} ${n === 1 ? 'set' : 'sets'}`;
const DOAN = { giu: 'close to in-sample', nua: 'about half of in-sample', khong: 'around 0%', lo: 'a heavy loss' };

// One box per parameter set tried, stacked by return.
function DongGach({ van, n }) {
  const [ref, w] = useWidth();
  const daVe = Math.round(useTron(n, `${van}/${n}`, 900)); // vừa bấm thử thêm thì các ô xếp dần lên
  const ds = moiBo(van).slice(0, daVe), nhat = ds.length ? ds.reduce((b, x) => (x.trong > b.trong ? x : b)) : null;
  const lai = ds.map((x) => x.trong), c = cot(lai);
  const lo = -16, hi = 16, cao = 190, day = cao - 24, W = Math.max(w, 260), bw = W / (hi - lo);
  const dinh = Math.max(12, ...c.values()), ky = (k) => (daVe * O * Math.exp(-((k * O) ** 2) / (2 * lechNam(TRONG) ** 2))) / (lechNam(TRONG) * Math.sqrt(2 * Math.PI));
  const u = Math.min(9, (day - 44) / dinh), x = (v) => (v / O - lo) * bw, o = nhat ? Math.floor(nhat.trong / O + 1e-9) : 0;
  const treo = day - Math.max(0, ...[...c].filter(([k]) => Math.abs(k - o) < 7).map(([, so]) => so)) * u - 22; // keep the label above every column near it
  const chuong = Array.from({ length: 65 }, (_, i) => lo + i / 2).map((k, i) => `${i ? 'L' : 'M'}${((k - lo) * bw).toFixed(1)} ${(day - ky(k) * u).toFixed(1)}`).join('');
  return (
    <div ref={ref}>
      {w > 0 && (
        <svg class="b31-gach" width={W} height={cao} role="img" aria-label={n ? `${bo(n)} tried, with in-sample returns from ${p0(Math.min(...lai))} to ${p0(Math.max(...lai))} a year, clustered around 0%.` : 'No sets tried yet.'}>
          {[-0.6, -0.3, 0, 0.3, 0.6].map((v) => <g key={v}><line class={v ? 'grid' : 'ref'} x1={x(v)} x2={x(v)} y1={4} y2={day} /><text class="tick" x={x(v)} y={cao - 6} text-anchor="middle">{p0(v)}</text></g>)}
          {[...c].map(([k, so]) => (u >= 4
            ? Array.from({ length: so }, (_, i) => <rect key={`${k}-${i}`} class={k < 0 ? 'down' : 'up'} x={(k - lo) * bw + 1} width={Math.max(1, bw - 2)} y={day - (i + 1) * u + 1} height={u - 1} />)
            : <rect key={k} class={k < 0 ? 'down' : 'up'} x={(k - lo) * bw + 1} width={Math.max(1, bw - 2)} y={day - so * u} height={so * u} />))}
          {daVe >= TOI_THIEU && <path class="line dash" d={chuong} />}
          {nhat && <g><line class="b31-chi" x1={(o - lo + 0.5) * bw} x2={(o - lo + 0.5) * bw} y1={day - c.get(o) * u - 3} y2={treo + 4} />
            <text class="mark-label" x={(o - lo + 0.5) * bw + (o > 8 ? 6 : 0)} y={treo} text-anchor={o > 8 ? 'end' : 'middle'}>best set</text></g>}
        </svg>
      )}
    </div>
  );
}

function DuongVon({ van, bo: b0, den, toi, cao = 220 }) {
  const diem = useMemo(() => duongVon(van, b0.j, den), [van, b0.j, den]);
  const v = diem.map((d) => d[1]), buoc = 20, a = Math.floor((Math.min(...v) - 4) / buoc) * buoc, b = Math.ceil((Math.max(...v) + 4) / buoc) * buoc;
  const moc = den > TRONG + KIN ? [{ x: TRONG, label: '' }, { x: TRONG + KIN, label: 'the next year' }] : den > TRONG ? [{ x: TRONG, label: 'in-sample ends' }] : [];
  return (
    <LineChart height={cao} label={`Capital of the set “${tenBo(b0.j)}”: 100 becomes ${num(v[TRONG])} after ${TRONG} in-sample sessions${den > TRONG ? `, ${num(v[TRONG + KIN])} at the end of the out-of-sample data` : ''}${den > TRONG + KIN ? `, ${num(v[den])} after one more year` : ''}.`}
      series={[{ id: 'v', name: 'capital', tone: 'white', points: diem }]} den={toi} marks={moc} tipX={(x) => <em>Session {num(x)}</em>}
      x={{ min: 0, max: den, ticks: [0, TRONG, ...(den > TRONG ? [TRONG + KIN] : []), ...(den > TRONG + KIN ? [den] : [])], fmt: (x) => num(x), label: 'Session' }}
      y={{ min: a, max: b, ticks: Array.from({ length: Math.round((b - a) / buoc) + 1 }, (_, i) => a + i * buoc).filter((_, i, d) => d.length < 7 || i % 2 === 0), fmt: (y) => num(y), tip: (y) => num(y, 1) }} refs={[100]} />
  );
}

// One dot per parameter set: in-sample across, out-of-sample up.
function DamMay({ van, tau }) {
  const [ref, w] = useWidth();
  const ds = moiBo(van, tau), r = tuongQuan(ds.map((x) => x.trong), ds.map((x) => x.kin));
  const W = Math.max(Math.min(w, 520), 260), H = Math.round(W * 0.62), l = 48, d = 36, M = 1.5;
  const sx = (v) => l + ((v + M) / (2 * M)) * (W - l - 8), sy = (v) => H - d - ((v + M) / (2 * M)) * (H - d - 8);
  return (
    <div ref={ref}>
      {w > 0 && (
        <svg class="b31-may" width={W} height={H} role="img" aria-label={`${num(SO_BO)} parameter sets. The correlation between in-sample and out-of-sample returns is ${num(r, 2)}.`}>
          {[-1, 0, 1].map((v) => <g key={v}><line class="grid" x1={l} x2={W - 8} y1={sy(v)} y2={sy(v)} /><line class="grid" x1={sx(v)} x2={sx(v)} y1={8} y2={H - d} /><text class="tick" x={l - 6} y={sy(v) + 4} text-anchor="end">{p0(v)}</text><text class="tick" x={sx(v)} y={H - d + 16} text-anchor="middle">{p0(v)}</text></g>)}
          {ds.filter((x) => Math.abs(x.trong) < M && Math.abs(x.kin) < M).map((x) => <circle key={x.j} cx={sx(x.trong)} cy={sy(x.kin)} r="1.8" />)}
          <text class="axis" x={W - 8} y={H - 3} text-anchor="end">In-sample return</text>
        </svg>
      )}
      <p class="hint b31-doc">The correlation is <b>{num(r, 2)}</b>, which rates as <b>{xepLoai(r)}</b>. Below 0.3 is poor, 0.3 to 0.5 acceptable, 0.5 to 0.8 good, and anything higher excellent. The scale comes from the Vietnamese edition, because the English one leaves the table out.</p>
    </div>
  );
}

const MOI = { van: 1, n: 0, buoc: 0, quyet: null, loiThe: 0, daXong: 0 };
function ThuThuatToan({ guess, play, keep, unlock, read }) {
  const { van, n, buoc, quyet, loiThe, daXong } = { ...MOI, ...play };
  const dau = useRef(null);
  const hang = useMemo(() => xepHang(van, n), [van, n]), nhat = hang[0];
  const khoe = useMemo(() => (buoc === 2 ? boKhoe(van, n) : null), [van, n, buoc]);
  // Mở thêm một đoạn giá thì đường vốn chạy dần qua đoạn đó.
  const pMo = useTien(`${van}/${buoc}/${quyet}`, 900), toi = (a, b) => (pMo === 1 ? undefined : giua(a, b, pMo));
  const dat = (patch) => keep({ ...MOI, ...play, ...patch });
  // Each stage replaces the one before it, so go back to the top to show the new result.
  const sang = (patch) => { dat(patch); setTimeout(() => { dau.current?.focus({ preventScroll: true }); dau.current?.scrollIntoView({ block: 'start' }); }, 0); };
  const quyetDinh = (quyet) => { sang({ quyet, daXong: daXong + 1 }); unlock(); };
  const doanTrung = nhat && (guess === 'giu' ? nhat.kin >= nhat.trong * 0.8 : guess === 'nua' ? nhat.kin >= nhat.trong * 0.3 && nhat.kin < nhat.trong * 0.8 : guess === 'khong' ? Math.abs(nhat.kin) < 0.15 : nhat.kin <= -0.15);

  return (
    <>
      <div class="lead" ref={dau} tabIndex={-1}>
        <h2>{buoc === 0 ? 'Keep trying until you find a set you like' : buoc === 1 ? 'The out-of-sample result' : quyet ? 'One year later' : 'Your assistant suggests another set'}</h2>
        {buoc === 0 && <p>Each try is one set of three <Term k="thamso">parameters</Term>, run on the first {TRONG} sessions. You need at least {TOI_THIEU} tries and can have up to {num(SO_BO)}. When you’ve seen enough, lock in the best set and open the out-of-sample data.</p>}
        {buoc === 1 && <p>You tried {bo(n)} and kept the best one: {tenBo(nhat.j)}.</p>}
        {buoc === 2 && !quyet && <p>While you were at lunch, your assistant opened the out-of-sample data for the top {TRO_LY} sets. “This one looks good on both: {p0(khoe.trong)} in-sample, {p0(khoe.kin)} out-of-sample. Shall we put 100 million into it?”</p>}
        {quyet && <p>{quyet === 'rot' ? 'You put 100 million VND into the set your assistant suggested.' : quyet === 'giay' ? 'You paper traded that set for a year.' : 'You dropped that set. Your assistant couldn’t let it go and kept tracking it for a year.'} The number in the pitch was {p0(khoe.kin)} a year.</p>}
      </div>
      <div class="board">
        <div class="board-head"><h3>Run {van}{buoc > 0 && `, ${bo(n)} tried`}</h3><span>Simulated prices and trades, before fees</span></div>

        {buoc === 0 && (
          <>
            <div class="stats b31-ba">
              <Stat label="Tried so far" value={bo(n)} />
              <Stat label="Best set, per year" value={nhat ? p0(nhat.trong) : 'none yet'} tone={nhat ? mau(nhat.trong) : ''} />
              <Stat label="Average of all sets" value={nhat ? p0(hang.reduce((s, x) => s + x.trong, 0) / n) : 'none yet'} />
            </div>
            <figure class="solo">
              <figcaption>Each box is one parameter set, stacked by its yearly return over the first {TRONG} sessions. The yellow line is break-even.{n >= TOI_THIEU && ' The dashed curve is the shape you’d get from pure luck.'}</figcaption>
              <DongGach van={van} n={n} />
            </figure>
            <div class="controls">
              <div class="btn-row" role="group" aria-label="Try more parameter sets">
                {[1, 10, 100, 300].map((k) => <button key={k} type="button" class="btn led" disabled={n + k > SO_BO} onClick={() => dat({ n: n + k })}>Try {bo(k)}</button>)}
              </div>
              <button type="button" class="btn led solid" disabled={n < TOI_THIEU} onClick={() => sang({ buoc: 1 })}>{n < TOI_THIEU ? `Try at least ${TOI_THIEU} sets first` : `Lock in the ${p0(nhat.trong)} set and open out-of-sample`}</button>
            </div>
            {nhat && <p class="hint">Best set so far: {tenBo(nhat.j)}.</p>}
          </>
        )}

        {buoc === 1 && (
          <>
            <div class="stats b31-ba">
              <Stat label={`${TRONG} sessions in-sample`} value={p0(nhat.trong)} tone={mau(nhat.trong)} note="per year" />
              <Stat label={`${KIN} sessions out-of-sample`} value={p0(nhat.kin)} tone={mau(nhat.kin)} note="per year" />
              <Stat label="Your guess" value={DOAN[guess]} />
            </div>
            <figure class="solo"><figcaption>Capital starts at 100 (yellow line). Everything to the right of the vertical line is out-of-sample.</figcaption><DuongVon van={van} bo={nhat} den={TRONG + KIN} toi={toi(TRONG, TRONG + KIN)} /></figure>
            <div class="verdict">
              <p><b>{doanTrung ? 'This run came out the way you guessed.' : 'This run didn’t come out the way you guessed.'}</b> {van === 1 && nhat.trong >= HIEM.lai ? `Sets that make ${pct(HIEM.lai)} are rare. In 100 runs of 300 tries, you’d come across one only about ${HIEM.moi100} times. ` : 'Any single run is partly luck. '}Over thousands of runs with 300 tries each, the best set averages {p0(NHIEU_VAN.trong300)} a year in-sample. Out-of-sample, those winners average {num(0)}%, and half of them lose money.</p>
              <div class="actions"><button type="button" class="btn led solid" onClick={() => sang({ buoc: 2 })}>Go to lunch, leave your assistant to it</button></div>
            </div>
          </>
        )}

        {buoc === 2 && !quyet && (
          <>
            <p class="lead-in">Out-of-sample results of the {TRO_LY} sets, highest first. The yellow row is the one your assistant suggests. {khoe.dau.filter((x) => x.kin < 0).length} of the {TRO_LY} lost money, and the set you picked {nhat.kin < 0 ? 'is' : 'isn’t'} one of them.</p>
            <NhatKy label={`Out-of-sample results of the top ${TRO_LY} sets`} cao={290} cot={['Out-of-sample', 'In-sample', 'In-sample rank']}
              dong={khoe.dau.map((x, i) => ({ id: x.j, tone: i + 1 === khoe.hang ? 'tc' : undefined, hang: i + 1, x })).sort((a, b) => b.x.kin - a.x.kin).map((d) => ({ id: d.id, tone: d.tone, o: [p0(d.x.kin), p0(d.x.trong), `${d.hang}`] }))} />
            <div class="controls"><div class="btn-row" role="group" aria-label="Your decision">
              <button type="button" class="btn led solid" onClick={() => quyetDinh('rot')}>Invest 100 million now</button>
              <button type="button" class="btn led" onClick={() => quyetDinh('giay')}>Paper trade it for a year first</button>
              <button type="button" class="btn led" onClick={() => quyetDinh('bo')}>Drop this set</button>
            </div></div>
          </>
        )}

        {quyet && (
          <>
            <div class="stats b31-ba">
              <Stat label="In-sample" value={p0(khoe.trong)} tone={mau(khoe.trong)} note={`rank ${khoe.hang} of ${bo(n)}`} />
              <Stat label="Out-of-sample" value={p0(khoe.kin)} tone={mau(khoe.kin)} note={`highest of ${TRO_LY} sets`} />
              <Stat label="The next year" value={p0(khoe.sau)} tone={mau(khoe.sau)} note={quyet === 'rot' ? `100 million became ${money(TIEN * (1 + khoe.sau))}` : quyet === 'giay' ? 'on paper only, so no money at risk' : 'you still have your 100 million'} />
            </div>
            <figure class="solo"><figcaption>Capital of the set your assistant suggested, starting at 100 (yellow line). The out-of-sample data is between the two vertical lines.</figcaption><DuongVon van={van} bo={khoe} den={TONG} toi={toi(TRONG + KIN, TONG)} /></figure>
            <div class="verdict">
              <p>If 1,000 people each put money into a set picked this way, about {num(NHIEU_VAN.loMotNam)} would be losing money a year later, and only around {num(NHIEU_VAN.dat40)} would have made 40% or more. Here is the code inside the algorithm:</p>
              <pre class="b31-ma" tabIndex={0}>{MA_THAT}</pre>
              <p>Changing the parameters only makes the coin land differently. Trying {bo(n)} and keeping the best is the same as tossing {num(n)} coins and keeping the luckiest.</p>
              <div class="actions">
                <button type="button" class="btn led solid" onClick={read}>See why</button>
                <button type="button" class="btn led" onClick={() => sang({ van: van + 1, n: 0, buoc: 0, quyet: null })}>Play run {van + 1} on new prices</button>
              </div>
            </div>
          </>
        )}
      </div>
      {quyet && (
        <div class="board b31-sau">
          <div class="board-head"><h3>What would real alpha look like?</h3><span>Simulated, all {num(SO_BO)} sets</span></div>
          <div class="controls"><Segments label="Real alpha in the parameter sets" value={loiThe} onChange={(v) => keep({ loiThe: v })} options={[{ v: 0, ten: 'None' }, { v: 1, ten: 'Some' }, { v: 2, ten: 'A lot' }]} /></div>
          <figure class="solo"><figcaption>Each dot is one parameter set, with its in-sample return across and its out-of-sample return up. When there is real <Term k="alpha">alpha</Term>, sets that do well in-sample tend to do well out-of-sample too, and the cloud tilts upward.</figcaption><DamMay van={van} tau={TAU[loiThe]} /></figure>
        </div>
      )}
      <p class="fine">Every run uses a fixed seed, and none was picked to look good. Prices move about 1% up or down each session. With wilder prices, every number here would be larger. Yearly returns are the average per session times 250, without <Term k="laikep">compounding</Term>.</p>
    </>
  );
}

const MO_DAU = {
  giu: 'The in-sample return doesn’t carry over. On average, the winner makes about 0% out-of-sample.',
  nua: 'Taking half off still isn’t enough. On average, the winner makes about 0% out-of-sample.',
  khong: 'You guessed right. On average, the winner makes about 0% out-of-sample.',
  lo: 'A great in-sample result doesn’t have to be paid back. On average the winner makes about 0% out-of-sample. Any single run is luck.',
};

export default function Lesson31() {
  return (
    <LessonShell id={31}
      intro={
        <div class="prose">
          <p>A friend sends you an algorithm that trades the index within the day. It has three <Term k="thamso">parameters</Term>: how many sessions to look back, what threshold to use, and what time to enter. You don’t know what the code inside does.</p>
          <p>You have prices for 250 sessions. You’ll <Term k="kiemthu">backtest</Term> a few hundred parameter sets on the first 175, the <Term k="trongmau">in-sample</Term> data. The last 75 stay untouched. They are your out-of-sample data. Once you’re done trying, you keep the most profitable set, and only then do you look at the out-of-sample data. You have 100 million VND waiting to go in.</p>
        </div>
      }
      slip={{
        title: 'How will that best set do out-of-sample?',
        options: [
          { id: 'giu', text: 'Almost as well as in-sample, since it beat hundreds of others' },
          { id: 'nua', text: 'About half as well, once you take the luck out' },
          { id: 'khong', text: 'Around 0%, like a set picked at random' },
          { id: 'lo', text: 'A heavy loss, because results that good have to be paid back' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <ThuThuatToan {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]} The results of 300 coins pile up in a bell shape around zero, as in Figure 08 (<Page n="102–103" />). The best set sits at the far right edge of that bell, about 54% a year in this simulation. More tries push it higher.</p>
          <p>A backtest is only useful if it predicts real trading, and the book wants a confidence level of at least 50% before you go live (<Page n="103" />). To judge that, compare four stages: in-sample, out-of-sample, <Term k="trengiay">paper trading</Term>, and a small account test. The higher the <Term k="tuongquan">correlation</Term> between them, the more you can rely on the algorithm.</p>
          <p>Out-of-sample data only works once. Your assistant looked at 20 results and kept the best, which is picking by luck all over again. A set chosen that way also shows about 54% on average.</p>
          <p>It’s also still the past. Everyone who follows the market knows that 2020–2021 was a strong bull market and 2022 a bad year. That’s why you add <Term k="kiemthutuonglai">forward testing</Term> on data nobody has seen: paper trading, then a small account (<Page n="104" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>From now on, keep count of every parameter set you try on your own algorithm. Whenever you quote a return, say how many sets you tried to get it.</p>
          <p class="fine">The book doesn’t say which two series the correlation on <Page n="103" /> is measured between. This lesson uses the in-sample and out-of-sample returns of the same 1,000 parameter sets, which is our own reading. The sets here are independent of each other. In practice, similar sets tend to give similar results, so trying 300 real ones inflates the best result a little less than it does here.</p>
        </>
      }
    />
  );
}
