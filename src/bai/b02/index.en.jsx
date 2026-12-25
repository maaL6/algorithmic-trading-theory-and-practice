import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Term, Page, TableView } from '../../ui/bits.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { FAIR, LOADED, rollSeries, errorRate } from '../../sim/dice.js';
import { rng } from '../../core/rng.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import { num, signed, pct } from '../../core/format.js';
import { useTron } from '../../core/nhip.js';

const MAX = 10_000;
const STEPS = [1, 10, 100, 1000];
const LADDER = [3, 10, 30, 100, 300, 1000, 3000];

const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
function Die({ face }) {
  return (
    <svg class="die" viewBox="0 0 30 30" aria-hidden="true">
      <rect x="1" y="1" width="28" height="28" rx="5" />
      {PIPS[face].map((i) => <circle key={i} cx={7.5 + (i % 3) * 7.5} cy={7.5 + Math.floor(i / 3) * 7.5} r="2.6" />)}
    </svg>
  );
}

function waitText(n) {
  if (n < 21) return `${n} trading ${n === 1 ? 'day' : 'days'}`;
  if (n < 250) return `about ${num(n / 21)} ${Math.round(n / 21) === 1 ? 'month' : 'months'} of trading`;
  return `about ${num(n / 250, n < 2500 ? 1 : 0)} years of trading`;
}

const FRESH = { round: 1, n: 0, call: null, log: [] };
function DiceGame({ play, keep, unlock, unlocked, read }) {
  const { round, n, call, log } = { ...FRESH, ...play };
  const verdict = useRef(null);

  // One fixed seed per round: your round 1 today is the same as round 1 tomorrow.
  const game = useMemo(() => {
    const loaded = rng(round * 977)() < 0.5 ? 1 : 2;
    const roll = (k) => rollSeries(loaded === k ? LOADED : FAIR, MAX, round * 100 + k);
    const make = (rolls) => {
      const means = new Float64Array(MAX);
      let s = 0;
      rolls.forEach((x, i) => { s += x; means[i] = s / (i + 1); });
      return { rolls, means };
    };
    return { loaded, 1: make(roll(1)), 2: make(roll(2)) };
  }, [round]);

  const line = (k) => {
    if (!n) return [];
    const out = [];
    let i = 1;
    while (i < n) { out.push([i, game[k].means[i - 1]]); i = Math.max(i + 1, Math.round(i * 1.018)); }
    out.push([n, game[k].means[n - 1]]);
    return out;
  };
  const series = [
    { id: 1, name: 'Die 1', tone: 'white', points: line(1) },
    { id: 2, name: 'Die 2', tone: 'dash', points: line(2) },
  ];
  // Vừa bấm tung thì hai đường chạy tiếp từ chỗ cũ tới số lần mới, đi đều trên trục log.
  const denN = Math.exp(useTron(Math.log(Math.max(1, n)), `${round}/${n}`, 900));
  const right = call === game.loaded;
  const wrongPer1000 = n ? Math.round(errorRate(n) * 1000) : 0;

  const accuse = (k) => {
    keep({ ...FRESH, ...play, call: k, log: [...log, { n, right: k === game.loaded }] });
    unlock();
    setTimeout(() => verdict.current?.focus(), 0);
  };
  const again = () => keep({ round: round + 1, n: 0, call: null });

  const row = (k, name) => {
    const m = n ? game[k].means[n - 1] : null;
    const d = m === null ? 0 : m - 3.5;
    const tone = Math.abs(d) < 0.005 ? 'tc' : d > 0 ? 'up' : 'down';
    return (
      <tr>
        <th scope="row"><i class={`key ${k === 1 ? 'white' : 'dash'}`} />{name}</th>
        <td class="tc">{num(3.5, 2)}</td>
        <td class={m === null ? '' : tone}>{m === null ? 'none yet' : num(m, 2)}</td>
        <td class={m === null ? '' : tone}>{m === null ? '' : signed(d, 2)}</td>
        <td class="last">{n > 0 && <span class="dice">{game[k].rolls.slice(Math.max(0, n - 5), n).map((f, i) => <Die key={`${n}-${i}`} face={f} />)}</span>}</td>
      </tr>
    );
  };

  return (
    <>
      <div class="lead">
        <h2>Which die is loaded?</h2>
        <p>One of these two dice is loaded, so in the long run it averages 3.7 instead of 3.5. Roll both as many times as you like, then say which one it is. Think of each roll as one trade, with only one trade per <Term k="phien">trading day</Term>, so every extra roll costs you another day of waiting.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Round {round}</h3><span>{num(n)} {n === 1 ? 'roll' : 'rolls'}{n > 0 && `, or ${waitText(n)}`}</span></div>
        <div class="table-scroll">
          <table class="quote">
            <caption class="sr">Average of each die against the reference of 3.5</caption>
            <thead><tr><th scope="col">Die</th><th scope="col"><abbr title="Reference">Ref</abbr></th><th scope="col">Average</th><th scope="col">+/−</th><th scope="col">Last rolls</th></tr></thead>
            <tbody>{row(1, 'Die 1')}{row(2, 'Die 2')}</tbody>
          </table>
        </div>
        <figure class="solo">
        <figcaption>Average of all rolls so far. The yellow line is the <Term k="thamchieu">reference</Term>, here the 3.5 of a fair die.</figcaption>
        <LineChart height={250} label={n ? `Average after ${num(n)} rolls. Die 1: ${num(game[1].means[n - 1], 2)}, die 2: ${num(game[2].means[n - 1], 2)}.` : 'Empty chart, no rolls yet.'}
          series={series} den={denN < n - 0.5 ? denN : undefined} tipX={(v) => <em>After {num(v)} {v === 1 ? 'roll' : 'rolls'}</em>}
          x={{ min: 1, max: MAX, log: true, ticks: [1, 10, 100, 1000, 10000], fmt: (v) => num(v), label: 'Number of rolls (each tick is 10×)' }}
          y={{ min: 2, max: 5, ticks: [2, 3, 4, 5], fmt: (v) => num(v), tip: (v) => num(v, 2) }}
          refs={[3.5]} />
        </figure>
        <div class="controls">
          <div class="btn-row" role="group" aria-label="Roll again">
            {STEPS.map((k) => <button key={k} type="button" class="btn led" disabled={call !== null || n + k > MAX} onClick={() => keep({ ...FRESH, ...play, n: n + k })}>Roll {num(k)}</button>)}
          </div>
          <div class="btn-row" role="group" aria-label="Name the loaded die">
            <button type="button" class="btn led solid" disabled={!n || call !== null} onClick={() => accuse(1)}>Die 1 is loaded</button>
            <button type="button" class="btn led solid" disabled={!n || call !== null} onClick={() => accuse(2)}>Die 2 is loaded</button>
          </div>
        </div>
        {call !== null && (
          <div class="verdict" tabIndex={-1} ref={verdict}>
            <p><b>{right ? `Correct, die ${game.loaded} is loaded.` : `Wrong one. Die ${game.loaded} is loaded.`}</b> If 1,000 people all stopped after {num(n)} {n === 1 ? 'roll' : 'rolls'} and picked the die with the higher average, <b>{wrongPer1000 < 1 ? 'fewer than 1' : `about ${num(wrongPer1000)}`} of them would be wrong</b>{right && wrongPer1000 >= 200 ? ', so luck played a part in your answer.' : '.'}</p>
            <ErrorLadder n={n} />
            <div class="actions">
              <button type="button" class="btn led solid" onClick={read}>See why</button>
              <button type="button" class="btn led" onClick={again}>Play round {round + 1}</button>
            </div>
            {log.length < 2 && <p class="hint">Try one round where you stop very early and one with thousands of rolls, then compare.</p>}
          </div>
        )}
      </div>
      <p class="fine">The dice are simulated. Each round has a fixed seed, so replaying it gives the same rolls.{log.length > 0 && ` You have played ${log.length} ${log.length === 1 ? 'round' : 'rounds'} and got ${log.filter((l) => l.right).length} right.`}</p>
      {!unlocked && <p class="fine">Name the loaded die to open the explanation.</p>}
    </>
  );
}

function ErrorLadder({ n }) {
  const list = LADDER.includes(n) ? LADDER : [...LADDER, n].sort((a, b) => a - b);
  return (
    <figure class="ladder">
      <figcaption>Wrong picks out of 1,000 people, by number of rolls</figcaption>
      {list.map((k) => {
        const e = errorRate(k), per = e * 1000;
        return (
          <div key={k} class={k === n ? 'you' : ''}>
            <span>{num(k)} {k === 1 ? 'roll' : 'rolls'}{k === n && ' (you)'}</span>
            <i style={{ width: `${Math.max(0.4, e * 200)}%` }} />
            <b>{per < 0.5 ? '<1' : num(per)}</b>
          </div>
        );
      })}
      <TableView head={['Rolls', 'Share picking wrong']} rows={list.map((k) => [num(k), errorRate(k) < 0.0005 ? 'under 0.1%' : pct(errorRate(k), 1)])} />
    </figure>
  );
}

const SAY = { A: 'algorithm A owes more to luck', B: 'algorithm B owes more to luck', nhau: 'no difference between them' };

export default function Lesson02() {
  return (
    <LessonShell id={2}
      intro={
        <div class="prose">
          <p>You run a small trading desk with some capital and a computer that places the orders. Today two <Term k="thuattoan">algorithms</Term> are asking for money, and these are their results so far. In both cases a winning <Term k="lenh">trade</Term> earns exactly as much as a losing one costs.</p>
          <div class="board small">
            <table class="quote">
              <thead><tr><th scope="col">Algorithm</th><th scope="col">Trades</th><th scope="col">Wins</th><th scope="col"><Term k="tylethang">Win rate</Term></th></tr></thead>
              <tbody>
                <tr><th scope="row">A</th><td>10</td><td>8</td><td class="up">80%</td></tr>
                <tr><th scope="row">B</th><td>1,000</td><td>540</td><td class="up">54%</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      }
      slip={{
        title: 'Whose results owe more to luck?',
        options: [
          { id: 'A', text: 'Algorithm A, with 8 wins in 10 trades' },
          { id: 'B', text: 'Algorithm B, with 540 wins in 1,000 trades' },
          { id: 'nhau', text: 'No difference, since both win more than half the time' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <DiceGame {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 'A' && 'You guessed right. '}
            {g === 'B' && '54% doesn’t look like much, but B’s results are the ones you can trust more. '}
            {g === 'nhau' && 'They are actually very different. '}
            Let 1,000 coins do the trading. About 55 of them would win 8 or more trades out of 10, but only about 6 would win 540 or more out of 1,000.
          </p>
          <p>That is the <Term k="luatsolon">law of large numbers</Term>. Repeat something independently enough times and the average closes in on its <Term k="kyvong">expected value</Term>, such as 3.5 for a die (<Page n="5" />). Roll 6, 4 and 5, and the average of 5 still tells you nothing about the die.</p>
          <p>It only helps if every trade follows the same strategy. Skip one trade out of fear, or mistype one price, and you can no longer tell whether the strategy failed or you did (<Page n="6" />). The book asks for at least 300 trades before trusting a <Term k="kiemthu">backtest</Term> (<Page n="17" />). The smaller your edge, meaning your average profit per trade, the more you need.</p>
          <p>Discipline is another advantage. Many Vietnamese investors say they cut losses at 7%, but few really do (<Page n="7" />). An algorithm will, good rule or not. It can also split up large orders and watch the <Term k="bangdien">price board</Term> for you (<Page n="8" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={<p>The same rule will apply to your own algorithm. In step 4, a backtest with fewer than 300 trades fails, however good its <Term k="duongvon">equity curve</Term> looks.</p>}
    />
  );
}
