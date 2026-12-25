import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Slider } from '../../ui/dieu-khien.jsx';
import { Bars, NhatKy } from '../../ui/hinh.jsx';
import { GhiBan } from '../../ban/ban.jsx';
import { num, pct, signed } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { chayHieu, coHoi, hangThat, HIEU, motNam, MUC, O_PHIEU, soi, timHieu, trung } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b11.css';

const SAY = { 24: 'test all 24 ideas', 16: 'study each idea for 1 week, test 16', 8: 'study each idea for 4 weeks, test 8', 1: 'spend the whole year on one idea' };
const nhieu = (n, x) => `${num(n)} ${x}${n === 1 ? '' : 's'}`;
const yt = (n) => nhieu(n, 'idea');
const p100 = (x) => pct(x, Number.isInteger(Math.round(x * 1e4) / 100) ? 0 : 1);

function MotNam({ guess, play, keep }) {
  const nam = play?.nam ?? [], mo = play?.mo ?? false, [n, setN] = useState(play?.n ?? guess);
  const nay = nam.at(-1), kq = useMemo(() => nay && motNam(nay.n, nay.s), [nay]);
  const da = [...new Set(nam.map((x) => x.n))];
  const ref = useRef(null);
  const nhin = () => setTimeout(() => ref.current?.focus({ preventScroll: true }), 0);
  const dem = (k) => kq.filter((x) => x === k).length;
  const dau = kq ? dem('that') + dem('may') : 0;
  const song = () => { keep({ n, nam: [...nam, { n, s: nam.length + 1 }].slice(-60), mo: false }); nhin(); };
  const cho = nay && !mo && dau > 0, duBa = da.length >= 3 && (mo || dau === 0);
  const daCham = useTien(nam.length, 900), daVe = useTien(duBa, 900); // the ideas are marked one by one, then the bars grow
  return (
    <div class="board">
      <div class="board-head"><h3>You have 48 weeks. How many ideas do you test?</h3><span>Simulation</span></div>
      <div class="controls"><Slider label="Ideas to test" value={MUC.indexOf(n)} min={0} max={MUC.length - 1} fmt={(i) => yt(MUC[i])} onInput={(i) => setN(MUC[i])} disabled={cho} /></div>
      <p class="hint">Each backtest takes 2 weeks, which leaves {timHieu(n) ? `${nhieu(timHieu(n), 'week')} to study ${n === 1 ? 'the idea' : 'each idea'} first` : 'no time to study any of them first'}. At that level, {p100(trung(n))} of ideas are really good.{cho && ' Run the ideas that passed with real money before you try another year.'}</p>
      <div class="controls">
        <button type="button" class={`btn led ${cho ? '' : 'solid'}`} disabled={cho} onClick={song}>Run one year with {yt(n)}</button>
        {cho && <button type="button" class="btn led solid" onClick={() => { keep({ mo: true }); nhin(); }}>Run the {dau === 1 ? 'idea' : yt(dau)} that passed with real money</button>}
      </div>
      {kq && (
        <div class="verdict" tabIndex={-1} ref={ref}>
          <ul class="b11-cham" aria-label={`${yt(nay.n)} in year ${nay.s}`}>
            {kq.map((x, i) => { const k = x === 'truot' ? 'truot' : !mo ? 'dau' : x; return <li key={i} class={i < daCham * nay.n ? k : 'truot'} aria-label={{ truot: 'failed', dau: 'passed the backtest', that: 'really good', may: 'passed by luck' }[k]}>{i < daCham * nay.n && { truot: '', dau: 'pass', that: 'good', may: 'luck' }[k]}</li>; })}
          </ul>
          <p>
            {dau === 0 ? <><b>Year {nay.s}: no idea passed the backtest.</b> The 48 weeks are gone and you have nothing to run.</>
              : !mo ? <><b>Year {nay.s}: {dau} of {yt(nay.n)} passed the backtest.</b> {dau === 1 ? 'Its' : 'Every one has a good-looking'} <Term k="duongvon">equity curve</Term>{dau === 1 ? ' looks good' : ''} on past prices. Only real money will show whether {dau === 1 ? 'the idea is' : 'they are'} any good.</>
                : dem('that') === 0 ? <><b>{dau === 1 ? 'The only idea that passed got there by luck' : `${dau === 2 ? 'Both' : `All ${dau}`} ideas passed by luck`}, so with real money {dau === 1 ? 'it loses' : 'they lose'}.</b> You lost a year, plus the money.</>
                  : <><b>{dem('that') === 1 ? '1 idea is' : `${dem('that')} ideas are`} really good{dem('may') ? `, mixed in with ${dem('may')} that passed by luck` : ''}.</b> This year you have an algorithm you can use.</>}
          </p>
          {(mo || dau === 0) && (
            <div class="stats b11-ba">
              <Stat label={`Testing ${yt(nay.n)} a year for 100 years`} value={`${num(coHoi(nay.n) * 100)} years`} note="with at least one good idea" />
              <Stat label="Of the ideas that pass" value={pct(hangThat(nay.n))} note="are really good, the rest got lucky" />
            </div>
          )}
          {da.length < 3 && (mo || dau === 0) && <p class="hint">{nay.n === guess ? 'That was one year of the plan you chose.' : !da.includes(guess) ? 'This isn’t the number you chose.' : ''} Any single year can be lucky or unlucky, so look at the 100-year figure too. Try {3 - da.length} more {da.length === 2 ? 'setting' : 'settings'}.</p>}
        </div>
      )}
      {duBa && (
        <figure class="solo">
          <figcaption>Chance of finding at least one good idea in a year, by number of ideas tested. The small line shows the weeks spent studying each idea. The yellow bar is the number you chose.</figcaption>
          <Bars label="Chance of at least one good idea" tien={daVe} max={0.6} fmt={(v) => pct(v)} rows={MUC.map((m) => ({ id: m, ten: yt(m), note: nhieu(timHieu(m), 'week'), v: coHoi(m), tone: m === guess ? 'tc' : 'white' }))} />
        </figure>
      )}
    </div>
  );
}

function MoHo({ keep, play }) {
  const kq = useMemo(() => chayHieu(), []);
  return (
    <div class="board">
      <div class="board-head"><h3>“Buy when the market jumps, hold for 5 sessions”</h3><span>Simulated prices, 1,000 sessions</span></div>
      <p class="lead-in">This is one of the ideas in your notebook. It sounds clear enough, so give it to four programmers and see how they read it.</p>
      {!play?.hieu ? <button type="button" class="btn led solid" onClick={() => keep({ hieu: true })}>Give it to four programmers</button> : (
        <>
          <NhatKy label="Four readings of the same sentence" cot={['What “jumps” means to them', 'Trades', 'Result']} dong={HIEU.map((h) => { const k = kq.find((x) => x.id === h.id); return { id: h.id, tone: k.diem > 0 ? 'up' : 'down', o: [h.ten, num(k.lenh), `${signed(k.diem)} points`] }; })} />
          <p class="lead-in"><b>One sentence became four algorithms, with results from {signed(Math.min(...kq.map((x) => x.diem)))} to {signed(Math.max(...kq.map((x) => x.diem)))} points.</b> If you wait for the results before choosing a reading, you’ll always have a nice number to show. These prices move at random, so any profit here is luck.</p>
          <p class="hint">This price path was picked because it shows the problem clearly. On 578 of 1,000 other paths too, some of the four readings made money and the others lost.</p>
        </>
      )}
    </div>
  );
}

function PhieuGiaThuyet({ play, keep, unlock, unlocked, read }) {
  const luu = play?.phieu ?? {}, doc = play?.doc ?? false;
  const [chu, setChu] = useState(() => Object.fromEntries(O_PHIEU.map((o) => [o.id, luu[o.id] ?? o.goc])));
  const ref = useRef(null);
  const loi = Object.fromEntries(O_PHIEU.map((o) => [o.id, soi(o.id, chu[o.id])]));
  const xong = O_PHIEU.filter((o) => !loi[o.id].length).length;
  const docPhieu = () => { keep({ phieu: chu, doc: true }); if (xong === O_PHIEU.length) unlock(); setTimeout(() => ref.current?.focus({ preventScroll: true }), 0); };
  return (
    <div class="b11-phieu">
      <h3>Rewrite a hypothesis so it’s clear</h3>
      <p>Here is another idea from your notebook, written just as hastily. Edit each box until anyone who reads it would write the same algorithm. The checker only looks at whether a sentence can be measured. It doesn’t judge the idea.</p>
      {O_PHIEU.map((o, i) => (
        <div key={o.id} class="b11-o">
          <label for={`b11-${o.id}`}><b>{i + 1}. {o.ten}</b></label>
          <textarea id={`b11-${o.id}`} class="o-chu" rows={2} maxLength={240} value={chu[o.id]} aria-describedby={`b11-loi-${o.id}`}
            onInput={(e) => setChu({ ...chu, [o.id]: e.currentTarget.value })} onChange={(e) => keep({ phieu: { ...chu, [o.id]: e.currentTarget.value } })} />
          <div id={`b11-loi-${o.id}`}>{doc && (loi[o.id].length ? <ul class="b11-loi">{loi[o.id].map((l) => <li key={l}>{l}</li>)}</ul> : <p class="fine">✓ This can be measured.</p>)}</div>
          <details class="b11-mau"><summary>See a sample from a different idea</summary><p>{o.mau}</p></details>
        </div>
      ))}
      <div class="b11-doc" tabIndex={-1} ref={ref}>
        <button type="button" class="btn" onClick={docPhieu}>Check all five boxes</button>
        {doc && <p role="status">{xong === O_PHIEU.length ? (unlocked ? 'The checker no longer finds anything vague. It only scans words and numbers, though, so read it once more yourself. Would a stranger still have to ask you anything?' : 'All five boxes can be measured. Press the button once more to finish.') : `${xong} of 5 boxes can be measured.`}</p>}
        {unlocked && <button type="button" class="btn quiet" onClick={read}>See why</button>}
      </div>
    </div>
  );
}

function TimYTuong(p) {
  const nam = p.play?.nam ?? [], da = new Set(nam.map((x) => x.n)).size >= 3;
  return (
    <>
      <div class="lead"><h2>Try it for a few years</h2><p>You start with the number you chose. Each square is one idea put through a backtest, and an empty square is an idea that failed.</p></div>
      <MotNam {...p} />
      {da && <><div class="lead b11-tiep"><h2>What does studying an idea involve?</h2><p>Mostly turning a line in your notebook into something a computer can follow, before you spend two weeks on a backtest.</p></div><MoHo {...p} /></>}
      {da && p.play?.hieu && <PhieuGiaThuyet {...p} />}
      <p class="fine">{!da ? 'The results here are simulated. You’ll see what we assumed when you reach the next part.' : <>The book gives only two figures: beginners succeed 0.5% of the time, and getting to 10% is already a great success (<Page n="33" />). Everything else is an assumption made for this lesson: 4 weeks of study gets you to 10%, no amount of study gets you past 15%, a good idea always passes the backtest, and 5% of bad ideas pass by luck. If reaching 10% took longer than 4 weeks, the best number would move to 6 or 3 ideas, while testing all 24 would still give you 11%. The yearly results are random, chosen so that the first few years stay close to the long-run rates.</>}</p>
      {!p.unlocked && <p class="fine">{!da ? 'Try three different numbers of ideas to reach the next part.' : !p.play?.hieu ? 'Give the sentence to the four programmers to reach the next part.' : 'The explanation opens once all five boxes can be measured.'}</p>}
    </>
  );
}

const ANH = 'If you test all 24, only about 9% of the ideas that pass are really good.';
export default function Lesson11() {
  return (
    <LessonShell id={11}
      intro={
        <div class="prose">
          <p>You have quit your job, with enough savings to live for 48 weeks while you look for an <Term k="thuattoan">algorithm</Term> that works. A proper <Term k="kiemthu">backtest</Term> takes 2 weeks.</p>
          <p>Your notebook holds 24 ideas, all jotted down in a hurry, along the lines of “buy when the market is good.” Every week you spend studying one idea is a week you can’t spend testing another.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'How do you split the 48 weeks?',
        options: [
          { id: 24, text: 'Test all 24 ideas. With that many, one has to work' },
          { id: 16, text: 'Study each idea for 1 week first, and test 16' },
          { id: 8, text: 'Study each idea for 4 weeks, and test only 8' },
          { id: 1, text: 'Spend the whole year on the idea I trust most' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <TimYTuong {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 24 && `In the simulation, testing all 24 ideas gives you only an 11% chance of finding a good one. Testing 8 gives you 57%. ${ANH} `}
            {g === 16 && `In the simulation, one week of study raises your chance of finding a good idea from 11% to 28%, but testing 8 gives you 57%. ${ANH} `}
            {g === 8 && `In the simulation, your plan finds a good idea 57% of the time, five times as often as testing all 24. ${ANH} `}
            {g === 1 && 'However well you study it, a single idea can still fail, so in the simulation you have only a 15% chance. Testing 8 ideas gives you 57%. '}
            The numbers are the simulation’s, but the advice is the book’s: examining an idea before you test it saves effort and makes success more likely (<Page n="35" />).
          </p>
          <p>Forming a hypothesis takes minutes, while finding a good one may take a few years. Beginners fail 99.5% of the time (<Page n="33" />).</p>
          <p>An idea has to become a set of rules: what to buy or sell, which type of order, when, at what price and in what volume. If your data is only price and volume, <Term k="phantichkythuat">technical analysis</Term> is your only choice (<Page n="33" />).</p>
          <p>Don’t settle on <Term k="quantinh">price momentum</Term> just because it’s easy to program (<Page n="33–34" />). Pick a strategy that suits your personality. Someone with a low tolerance for risk will struggle to stay calm through losses and will step in unnecessarily (<Page n="34" />).</p>
          <p>Good ideas often come from trading experience, which the book says nothing can replace, or from public strategies that have proved themselves (<Page n="34–35" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>If you’ve never traded, you don’t have that first source yet. That’s why your desk starts from three public strategies. Paper trading and the small account are where you’ll build the experience.</p>
          <GhiBan k="boNeu"><p>In the next lesson you will choose a hypothesis for your desk. Decide now what would make you give it up. Once there are profits or losses on the table, it’s much harder to be objective.</p></GhiBan>
          <HienNay k="ban-khong" />
        </>
      }
    />
  );
}
