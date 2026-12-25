import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Choices, HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { HIEN_NAY } from '../../data/hien-nay.js';
import { useBan } from '../../ban/ban.jsx';
import { num, pct, signedPct } from '../../core/format.js';
import { giua, useTien } from '../../core/nhip.js';
import { LAM_PHAT, MOC_CAN, NAM, NGUOI_SACH, SACH, SO_DOI, doiThu, pheu, tuBan, tyLeCan, vonAnToan, vonCan, vonToiThieu } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b55.css';

const ty = (x) => `${num(x, Number.isInteger(x) ? 0 : Math.abs(x * 10 - Math.round(x * 10)) < 1e-9 ? 1 : 2)} billion`;
const vnd = (x) => `${ty(x)} VND`;
const tram = (x) => `${num(x * 100)} out of 100`;
const VON = [
  { id: 2, text: '2 billion VND, because 15% of that is exactly 300 million a year' },
  { id: 3.75, text: '3.75 billion VND, which still leaves 300 million a year after inflation' },
  { id: 5, text: '5 billion VND, for more than a billion of safety margin' },
  { id: 7.5, text: '7.5 billion VND, twice the bare minimum' },
];

function PhieuVon({ value, onChange, disabled }) {
  return (
    <>
      <Choices name="von-55" legend="Starting capital" options={VON} value={value?.von ?? null} disabled={disabled} onChange={(von) => onChange({ can: 10, ...value, von })} />
      <p class="b55-hoi">Now picture 100 people exactly like you, all quitting with that much money. How many run out within 20 years?</p>
      <Slider label="People who run out" min={0} max={100} step={5} value={value?.can ?? 10} fmt={num} disabled={disabled || !value} onInput={(can) => onChange({ ...value, can })} />
    </>
  );
}

// Money axis for one scenario: it only grows with what has been shown, so it gives nothing away.
function truc(max) {
  const buoc = [2, 5, 10, 20, 50, 100, 200].find((b) => max / b <= 4) ?? 500, dinh = Math.ceil((max * 1.05) / buoc) * buoc;
  return { min: 0, max: dinh, ticks: Array.from({ length: dinh / buoc + 1 }, (_, i) => i * buoc) };
}

function MotDoi({ doi, nam, von, keep, sangVan }) {
  const d = useMemo(() => doiThu(doi, { ...SACH, von }), [doi, von]);
  const toi = Math.min(nam, d.can ?? NAM), xong = nam >= NAM || (d.can !== null && nam >= d.can);
  const vet = useRef({ doi, tu: toi, den: toi }), dan = useTien(`${doi}/${toi}`, 900);
  if (vet.current.doi !== doi || vet.current.den !== toi) vet.current = { doi, tu: vet.current.doi === doi ? vet.current.den : toi, den: toi };
  const thay = d.von.slice(0, toi + 1), con = d.von[toi];
  const di = (n) => keep({ nam: Math.min(NAM, d.can ?? NAM, toi + n), doi });
  return (
    <div class="board">
      <div class="board-head"><h3>Scenario {doi + 1}</h3><span>Simulated, yearly returns vary around {SACH.lai}%</span></div>
      <figure>
        <figcaption>Capital left, in billion VND at today’s prices. The yellow line is the {ty(von)} you started with.</figcaption>
        <LineChart den={dan === 1 || vet.current.tu >= toi ? undefined : giua(vet.current.tu, toi, dan)} height={230} label={`After ${toi} ${toi === 1 ? 'year' : 'years'}, ${num(con, 1)} billion VND is left at today’s prices.`}
          series={[{ id: 'von', name: 'capital left', tone: con >= von ? 'up' : 'down', points: thay.map((v, i) => [i, v]) }]}
          refs={[von]} tipX={(v) => <em>End of year {num(v)}</em>}
          x={{ min: 0, max: NAM, ticks: [0, 5, 10, 15, 20], fmt: (v) => num(v), label: 'Years since you quit' }}
          y={{ ...truc(Math.max(6, ...thay)), fmt: (v) => num(v), tip: (v) => `${num(v, 1)} billion` }} />
      </figure>
      <div class="stats b55-ba">
        <Stat label="Year" value={toi || 'not started'} note={toi ? `prices are ${num((1 + LAM_PHAT) ** toi, 1)} times today’s` : ''} />
        <Stat label="Return this year" value={toi ? signedPct(d.lai[toi - 1]) : 'none yet'} tone={toi ? (d.lai[toi - 1] > 0 ? 'up' : 'down') : ''} />
        <Stat label="Capital left" value={ty(toi ? Math.round(con * 10) / 10 : von)} tone={toi ? (con >= von ? 'up' : 'down') : ''} note="VND, at today’s prices" />
      </div>
      {xong && <p class="verdict" aria-live="polite">{d.can ? <><b>Out of money in year {d.can}.</b> The return averaged {pct(d.lai.slice(0, d.can).reduce((a, b) => a + b, 0) / d.can)} a year up to then. You still have to cover your living costs in a losing year, so less capital is left, and it earns less and less.</> : <><b>You lasted all {NAM} years, with {vnd(Math.round(con * 10) / 10)} left.</b> This is just one random scenario. Someone else with the same capital and the same algorithm could hit several losing years right at the start.</>}</p>}
      <div class="actions">
        {!xong && <button type="button" class="btn led solid" onClick={() => di(1)}>Run one more year</button>}
        {!xong && <button type="button" class="btn led" onClick={() => di(NAM)}>Run all {NAM} years</button>}
        {xong && <button type="button" class="btn led solid" onClick={sangVan}>Run {num(SO_DOI)} scenarios</button>}
        {xong && <button type="button" class="btn led" onClick={() => keep({ doi: doi + 1, nam: 0 })}>See scenario {doi + 2}</button>}
      </div>
    </div>
  );
}

function VanDoi({ guess, play, keep, unlock, unlocked, read, dau }) {
  const ts = { chi: play.chi ?? SACH.chi, lai: play.lai ?? SACH.lai, dao: play.dao ?? SACH.dao }, von = play.von ?? guess.von;
  const can = useMemo(() => vonCan(ts), [ts.chi, ts.lai, ts.dao]);
  const goc = useMemo(() => tyLeCan(vonCan(SACH), guess.von), [guess.von]);
  const p = tyLeCan(can, von), day = ts.lai / 100 > LAM_PHAT ? vonToiThieu(ts.chi, ts.lai / 100) : null, an = vonAnToan(can);
  const cong = useMemo(() => Array.from({ length: 77 }, (_, i) => 1 + i / 4).map((v) => [v, tyLeCan(can, v) * 100]), [can]);
  const doiVon = (v) => keep({ von: v, thay: true });
  const tr = Math.round(p * 100), trung = tr <= MOC_CAN * 100 && tr >= 3; // compare the rounded number, the one on screen
  return (
    <div class="board">
      <div class="board-head"><h3 tabIndex={-1} ref={dau}>{num(SO_DOI)} scenarios</h3><span>Simulated, {NAM} years</span></div>
      <p class="verdict b55-dau"><b>With {vnd(guess.von)}, {tram(goc)} people run out of money.</b> You guessed {guess.can}. {Math.abs(goc * 100 - guess.can) <= 7 ? 'That’s pretty close.' : goc * 100 > guess.can ? 'It’s more than you thought.' : 'It’s fewer than you thought.'}</p>
      {!unlocked && <p class="lead-in">Now find the smallest starting capital where no more than {MOC_CAN * 100} out of 100 people run out.</p>}
      <Slider label="Starting capital" min={1} max={20} step={0.25} value={von} fmt={ty} onInput={doiVon} />
      <figure>
        <figcaption>People out of 100 who run out of money, by starting capital. The yellow line marks {MOC_CAN * 100} people.</figcaption>
        <LineChart height={220} label={`With ${vnd(von)}, ${tram(p)} people run out of money within ${NAM} years.`}
          series={unlocked ? [{ id: 'c', name: 'people who run out', tone: 'white', points: cong, end: false }] : []} dots={[{ x: von, y: p * 100, tone: 'white', big: true }]} refs={[MOC_CAN * 100]}
          tipX={(v) => <em>{vnd(v)}</em>}
          x={{ min: 1, max: 20, ticks: [1, 5, 10, 15, 20], fmt: (v) => num(v), label: 'Starting capital, billion VND' }} y={{ min: 0, max: 100, ticks: [0, 25, 50, 75, 100], fmt: (v) => num(v), tip: (v) => num(v) }} />
      </figure>
      <div class="stats b55-ba">
        <Stat label="Run out within 20 years" value={tram(p)} tone={tr > MOC_CAN * 100 ? 'down' : ''} />
        <Stat label="Capital by the formula" value={day ? ty(Math.round(day * 100) / 100) : 'none'} note={day ? 'if every year had the same return' : 'the return doesn’t beat inflation'} />
        <Stat label="For 95 in 100 to last" value={unlocked ? (an < 1000 ? ty(Math.round(an * 10) / 10) : 'no amount') : 'yours to find'} />
      </div>
      <p class="verdict" aria-live="polite">
        {!unlocked && (!play.thay && !trung ? 'Move the capital slider to find it.' : trung ? <><b>That’s about right.</b> It’s roughly twice the formula’s 3.75 billion VND, only because some years win and some lose.</> : tr > MOC_CAN * 100 ? <>Still {tram(p)}. You need more capital.</> : <>Safe, but more than you need. Try less.</>)}
        {unlocked && (day && ts.dao === 0 ? <><b>Every year has the same return.</b> Then {vnd(Math.round(an * 10) / 10)} is just enough for {NAM} years, because you may use up the capital along the way. The book’s formula asks for {vnd(Math.round(day * 100) / 100)}, because it never lets the capital shrink.</>
          : ts.lai === SACH.lai && ts.chi === SACH.chi && ts.dao === SACH.dao ? <>Now try the three sliders below. If returns swing by 30%, it takes 19 billion VND for 95 out of 100 people to last. If they don’t swing at all, 2.9 billion is enough for 20 years.</>
          : <>{an < 1000 ? <>For 95 out of 100 people to last {NAM} years, you need about <b>{vnd(Math.round(an * 10) / 10)}</b></> : `No reasonable amount of capital lets 95 out of 100 people last ${NAM} years`}{!day ? '' : day < an ? `. The formula asks for only ${vnd(Math.round(day * 100) / 100)}` : `. The formula asks for more, ${vnd(Math.round(day * 100) / 100)}, because it never lets the capital shrink`}.</>)}
      </p>
      {!unlocked && <button type="button" class="btn led solid" disabled={!trung} onClick={unlock}>{trung ? `Settle on ${vnd(von)}` : 'Not in the right range yet'}</button>}
      {unlocked && (
        <>
          <div class="b55-keo">
            <Slider label="Yearly swing in returns" min={0} max={30} step={5} value={ts.dao} fmt={(v) => `${v}%`} onInput={(dao) => keep({ dao })} />
            <Slider label="Average yearly return" min={5} max={25} value={ts.lai} fmt={(v) => `${v}%`} onInput={(lai) => keep({ lai })} />
            <Slider label="Monthly costs, million VND" min={10} max={60} step={5} value={ts.chi} fmt={num} onInput={(chi) => keep({ chi })} />
          </div>
          <button type="button" class="btn led solid" onClick={read}>See why</button>
        </>
      )}
    </div>
  );
}

const TK_NAY = HIEN_NAY['so-tai-khoan'].so;
const nguoiChu = (n) => (n < 1 ? num(n, 1) : num(n));
function Pheu({ play, keep }) {
  const he = play.he ?? 1, nay = play.nguoi === 'nay', dau = nay ? TK_NAY / 2 : NGUOI_SACH, ds = pheu(dau, he), con = ds[ds.length - 1].con;
  return (
    <div class="board">
      <div class="board-head"><h3>How many people in Vietnam qualify?</h3><span>The seven percentages are the authors’ guesses</span></div>
      <p class="lead-in">Capital is only one of seven requirements. The book multiplies seven percentages together and ends up with about 3 people (<Page n="209" />). See what happens if each guess is off by a little.</p>
      <div class="two b55-hai">
        <Slider label="Multiply each percentage by" min={0.5} max={2} step={0.1} value={he} fmt={(v) => num(v, 1)} onInput={(v) => keep({ he: v })} />
        <Segments label="Number of individual traders" value={nay ? 'nay' : 'sach'} onChange={(nguoi) => keep({ nguoi })} options={[{ v: 'sach', ten: 'In the book' }, { v: 'nay', ten: 'Now' }]} />
      </div>
      <ol class="b55-pheu">
        <li><span>{nay ? 'Half of all accounts, 30 Nov 2026' : 'Half of the book’s accounts, rounded'}</span><i /><b>{num(dau)}</b></li>
        {ds.map((d) => <li key={d.ten}><span>{d.ten}</span><i>{pct(d.q, Math.abs(d.q * 100 - Math.round(d.q * 100)) > 1e-6 ? 1 : 0)}</i><b>{nguoiChu(d.con)}</b></li>)}
      </ol>
      <p class="verdict" aria-live="polite"><b>About {nguoiChu(con)} people are left.</b> {he === 1 ? (nay ? 'There are almost three times as many accounts, so the result almost triples too. It’s still just a handful of people.' : 'This is the book’s own number.') : he > 1 ? `Each percentage is only ${num(he, 1)} times as big, yet the final result is ${num(con / (dau / NGUOI_SACH * 3.28125), he < 1.5 ? 1 : 0)} times as big.` : 'Lower each percentage by just 10%, and the final result already drops by more than half.'} Don’t treat this as real data. The point to remember is that very few people meet all seven.</p>
    </div>
  );
}

function NghiViec({ guess, play: luu, keep, ...p }) {
  const play = { doi: 0, nam: 0, van: false, ...luu }, dau = useRef(null);
  const sangVan = () => { keep({ van: true }); setTimeout(() => { dau.current?.focus({ preventScroll: true }); dau.current?.scrollIntoView({ block: 'start' }); }, 0); };
  return (
    <>
      <div class="lead">
        <h2>{play.van ? 'How much is enough?' : `Quitting with ${vnd(guess.von)}`}</h2>
        <p>{play.van ? 'Same algorithm, same spending. Only the luck of each year is different.' : 'At the end of each year, the profit or loss goes into your capital and you take out a year’s living costs. Those costs rise 7% a year with inflation.'}</p>
      </div>
      {play.van ? <VanDoi guess={guess} play={play} keep={keep} dau={dau} {...p} /> : <MotDoi doi={play.doi} nam={play.nam} von={guess.von} keep={keep} sangVan={sangVan} />}
      {p.unlocked && <Pheu play={play} keep={keep} />}
      <p class="fine">The 15% average return, 7% inflation and 25 million VND a month are the book’s assumptions (<Page n="208" />). The 20% yearly swing, meaning the <Term k="dolechchuan">standard deviation</Term> of the yearly return, is this lesson’s own. Taxes are left out.</p>
    </>
  );
}

function BanCuaBan() {
  const { kq } = useBan();
  const n = [9, 8, 7, 6, 5, 4].find((k) => kq.buoc[k]?.daily?.length >= 200);
  const m = n && kq.buoc[n];
  if (kq.hong) return <p>The algorithm on your desk failed at step {kq.hong}, so there is no number yet to plan a living on. Come back to this lesson once it has passed every step.</p>;
  if (!m) return <p>Once your desk has run step 4, come back to this lesson to see how much capital your algorithm would need to cover living costs of 25 million VND a month.</p>;
  const { lai, dao, can } = tuBan(m.daily);
  return <p>In step {n}, on simulated prices, your algorithm returned an average of {pct(lai, 1)} a year, with a yearly swing of {pct(dao, 1)}. {can < 100 ? <>To take out 25 million VND a month for 20 years, with only a 5 in 100 chance of running out, you’d need about <b>{vnd(Math.round(can * 10) / 10)}</b>.</> : 'With results like that, no reasonable amount of capital would support you for 20 years.'}</p>;
}

const MO = { 2: 'A profit of 300 million only covers the first year, before prices go up.', 3.75: 'That amount of capital is exactly what the book’s formula gives, but the formula assumes a 15% return every single year.', 5: 'The safety margin helped, but it wasn’t enough.', 7.5: 'You left enough room for the losing years.' };
const CAN_SACH = { 2: 91, 3.75: 40, 5: 19, 7.5: 5 };

export default function Bai55() {
  return (
    <LessonShell id={55}
      intro={
        <div class="prose">
          <p>You’re thinking about quitting your job and living off your trading desk. Your household spends 25 million VND a month, or 300 million a year, and prices go up 7% a year.</p>
          <p>The algorithm has been <Term k="kiemthu">backtested</Term> thoroughly. Its <Term k="tysuat">return</Term> averages 15% a year, but every four or five years there is a losing one. You have no debts, but you won’t have a salary anymore.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'How much starting capital would you want before you quit?',
        render: (p) => <PhieuVon {...p} />,
        say: (g) => `${vnd(g.von)}, guessing that ${g.can} out of 100 people run out`,
      }}
      sim={(p) => <NghiViec {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>With {vnd(g.von)}, about {CAN_SACH[g.von]} out of 100 people run out of money. {MO[g.von]}</p>
          <p>The book gets the minimum by dividing a year of living costs by the return left after inflation: 0.3 ÷ (15% − 7%) = 3.75 billion VND. The same formula gives US$700,000 for the US (<Page n="208" />). Both are bare minimums. If the first few years go badly, your withdrawals eat into capital that was supposed to earn for all the years after.</p>
          <p>Besides capital there are six more requirements: deep financial knowledge, including laws, taxes and fees; the skills to build a whole system; motivation; long-term profit; being at ease with months that are close to random; and still choosing this career when you have other options (<Page n="207–209" />). Many algorithms lose their edge over time, so the research never stops (<Page n="208–209" />).</p>
          <p>Very few people have all seven, so the book’s advice is to combine the skills of several excellent people (<Page n="210" />). You already bring the Python. Look for someone who brings what you lack.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <BanCuaBan />
          <p>The book also says this path suits people who already earn steady profits by traditional methods (<Page n="207" />). If you’ve never traded, that’s one more reason to keep your job while you learn.</p>
          <p class="fine">The book gives 4.93 million brokerage accounts as of August 2022 (<Page n="209" />). That figure is really from the end of March 2022. See the <a href="#/dinh-chinh">errata</a>.</p>
          <HienNay k="so-tai-khoan" />
          <HienNay k="thue-phai-sinh" />
        </>
      }
    />
  );
}
