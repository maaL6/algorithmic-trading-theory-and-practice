import { useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { Bars } from '../../ui/hinh.jsx';
import { OMa } from '../../py/o-ma.jsx';
import { chayPython } from '../../py/may.js';
import { num, pct } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { CA_E, DO, KIEM, LOI_GIAI, MA, MAU, TIEN, docDo, hoanDoi, voiE } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b22.css';

const TEN_CA = { 15: '15, yesterday', 40: '40, today', 60: '60', '-3': '−3, a loss' };
const trieu = (w) => `${num((w * TIEN) / 1e6)} million VND`;
const DOAN = { khong: 'A’s weight would barely change', it: 'A’s weight would rise a few points', vot: 'A would get more than half of the money', giam: 'A’s weight would fall' };

function PhanTien({ ten, w, e, tien }) {
  const pe = voiE(e);
  return (
    <figure>
      <figcaption>{ten}</figcaption>
      <Bars label={ten} tien={tien} max={0.65} fmt={(v) => pct(v, 1)} rows={MA.map((m) => ({ id: m, ten: `Stock ${m}`, note: pe[m] < 0 ? 'has a loss' : `P/E ${num(pe[m])}`, v: w[m] }))} />
    </figure>
  );
}

function ChuyenGi({ e, w }) {
  if (e === 15) return <>The old function gives exactly the table in the book (<Page n="65" />). A gets {trieu(w.A)}.</>;
  if (e < 0) return <>E has a loss, so its P/E is negative. The old function sorts from the lowest P/E up. That puts E first and gives it {trieu(w.E)}, while D ends up with a negative weight.</>;
  return <>The old function gives A {trieu(w.A)} instead of 300 million, even though A’s P/E is still 5 and there is no news about A.</>;
}

function SuaHam({ guess, play, keep, unlock, unlocked, read }) {
  const e = play?.e ?? null, cua = play?.cua, dat = play?.dat;
  const [dangDo, setDangDo] = useState(false);
  const kq = useRef(null), ma = useRef(play?.ma ?? MAU), tienCu = useTien(e === null, 900), tienBan = useTien(!cua, 900);
  const cu = hoanDoi(voiE(e ?? 15));
  const cuaBan = cua && Object.fromEntries(MA.map((m, i) => [m, cua[CA_E.indexOf(e)][i]]));

  // Once every test passes, run that same function on the four cases and show it next to the old one.
  const xong = async () => {
    setDangDo(true);
    const r = await chayPython({ code: ma.current + DO });
    setDangDo(false);
    keep({ dat: true, cua: docDo(r.in) ?? undefined });
    unlock();
    setTimeout(() => kq.current?.focus({ preventScroll: true }), 0);
  };

  return (
    <>
      <div class="lead">
        <h2>Run the old function on the new P/E</h2>
        <p>The function reproduces the five weights in the book’s table (<Page n="65" />). Here is how it split 1 billion VND yesterday.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>1 billion VND across five stocks</h3><span>Made-up companies and P/Es</span></div>
        {e === null ? (
          <>
            <PhanTien ten="Old function, yesterday" w={cu} e={15} />
            <button type="button" class="btn led solid" onClick={() => keep({ e: 40 })}>Run it again with E at 40</button>
          </>
        ) : (
          <>
            <div class="controls"><Segments label="E’s P/E" value={e} onChange={(v) => keep({ e: v })} options={CA_E.map((v) => ({ v, ten: TEN_CA[v] }))} /></div>
            <div class="two">
              <PhanTien ten="Old function" w={cu} e={e} tien={tienCu} />
              {cuaBan ? <PhanTien ten="Your new function" w={cuaBan} e={e} tien={tienBan} />
                : <figure><figcaption>Your function</figcaption><p class="hint">Nothing here yet. Fix the function in the editor below, and its result will show up here once it passes every test.</p></figure>}
            </div>
            <p class="verdict" aria-live="polite"><ChuyenGi e={e} w={cu} /></p>
            <p class="hint">You guessed that {DOAN[guess]}. With E at 40, the old function takes A from 30% to {pct(hoanDoi(voiE(40)).A, 1)}.</p>
          </>
        )}
      </div>
      {e !== null && (
        <>
          <div class="lead b22-de">
            <h2>Fix the function</h2>
            <p>Press Run first to see which tests the old function fails. Then rewrite it any way you like, as long as three things hold:</p>
            <ul class="b22-luat">
              <li>A stock with a lower P/E gets a bigger weight.</li>
              <li>A company with a loss gets nothing.</li>
              <li>When there is news about E, no other weight moves by more than 10 percentage points. (We set that limit for this exercise.)</li>
            </ul>
          </div>
          <OMa khoa="b22-ty-trong" tieuDe="The weights function" mau={MAU} kiem={KIEM} daLuu={play?.ma} luu={(m) => { ma.current = m; keep({ ma: m.slice(0, 8000) }); }} daDat={play?.dat} daTruot={play?.truot} onTruot={(n) => keep({ truot: n })} onDat={xong} loiGiai={LOI_GIAI} cao={12}
            goiY={[
              'In the old function, A gets the P/E of the most expensive stock. Give each stock a score that depends only on its own P/E, then divide it by the total score.',
              <>A P/E of 5 means you pay 5 VND for every 1 VND of yearly profit. Turn it around and <code>1 / 5</code> is the profit that 1 VND buys you. The bigger that number, the cheaper the stock.</>,
              <>Leave out the companies with a loss while you are scoring: <code>1 / x if x {'>'} 0 else 0</code>. That way no negative number ever reaches the total.</>,
              'In the last test all five companies have a loss, so the total score is 0 and dividing by it raises an error. Check the total before you divide.',
            ]} />
        </>
      )}
      {dangDo && <p class="fine" role="status">Running your function on the four cases…</p>}
      {dat && (
        <div class="board" ref={kq} tabIndex={-1}>
          <div class="board-head"><h3>Your function passed all six tests</h3><span>Weights of A and E in the four cases</span></div>
          {cua && (
            <div class="table-scroll">
              <table class="quote b22-so">
                <caption class="sr">Weights of A and E from the old function and from yours</caption>
                <thead><tr><th scope="col">E’s P/E</th><th scope="col">A, old</th><th scope="col">A, yours</th><th scope="col">E, old</th><th scope="col">E, yours</th></tr></thead>
                <tbody>{CA_E.map((x, i) => { const h = hoanDoi(voiE(x)); return <tr key={x}><th scope="row">{num(x)}</th><td>{pct(h.A, 1)}</td><td>{pct(cua[i][0], 1)}</td><td>{pct(h.E, 1)}</td><td>{pct(cua[i][4], 1)}</td></tr>; })}</tbody>
              </table>
            </div>
          )}
          <button type="button" class="btn led solid" onClick={read}>See why</button>
        </div>
      )}
      {!unlocked && e !== null && <p class="fine">The explanation opens when all six tests pass. If you’re stuck, use the hints. After three failed runs you can also open the solution.</p>}
    </>
  );
}

const MO_DAU = {
  vot: 'You were right. A’s weight jumped from 30% to 53.3% without any news about A.',
  it: 'A’s weight did go up, but by far more than a few points: from 30% to 53.3%.',
  khong: 'There was no news about A, and yet its weight jumped from 30% to 53.3%.',
  giam: 'A’s weight went the other way, from 30% up to 53.3%.',
};

export default function Lesson22() {
  return (
    <LessonShell id={22}
      intro={
        <div class="prose">
          <p>You’ve taken over a Python function that splits 1 billion VND across five stocks: A, B, C, D and E. The lower a stock’s <Term k="pe">P/E</Term>, the bigger its <Term k="tytrong">weight</Term>. (A low P/E means the stock is cheap for the profit the company makes.)</p>
          <p>Today A has a weight of 30%. Tonight company E reports a sharp drop in profit, which takes its P/E from 15 to 40. There is no news about the other four, and A’s P/E is still 5. The function runs again tomorrow morning.</p>
        </div>
      }
      slip={{
        title: 'What happens to A’s weight tomorrow morning?',
        options: [
          { id: 'khong', text: 'It barely changes, since there is no news about A' },
          { id: 'it', text: 'It rises a few percentage points, because E gets less' },
          { id: 'vot', text: 'It jumps, and A takes more than half of the money' },
          { id: 'giam', text: 'It falls, because the basket got more expensive' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <SuaHam {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]} In the book’s table, A gets 15/50 and E gets 5/50 (<Page n="65" />). The cheapest stock borrows the P/E of the most expensive one as its score. The old function does the same, so when E’s P/E goes up, A’s weight does too.</p>
          <p>Use 1 ÷ P/E as the score and A’s score depends on A alone. Its weight only moves from 34.1% to 36.7%. A company with a loss has a negative P/E, so the old function took it for the cheapest and gave it 40.6%.</p>
          <p>This way of weighting stocks is called <Term k="smartbeta">smart beta</Term>, or factor investing. Like a <Term k="quychudong">passive fund</Term>, it follows clear rules and costs little to run. But the weights come from a <Term k="yeuto">factor</Term> instead of <Term k="vonhoa">market cap</Term>, in the hope of beating the market (<Page n="64–67" />). Five common factors are value, small size, low volatility, quality and momentum (<Page n="66" />).</p>
          <p>The hard part is choosing the factors and getting complete financial statements for every listed company. And don’t <Term k="taicanbang">rebalance</Term> too often, or the portfolio stops being passive (<Page n="67" />). Every change also costs you fees.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Here is a habit worth taking to your own algorithm. Before you let a function decide where the money goes, feed it bad input: a negative number, a zero, an empty list, a number that is far too big.</p>
          <p class="fine">The book gives two other methods: split the money equally among the 50 stocks with the lowest P/E out of 500, or buy only stocks with a P/E below some threshold (<Page n="65" />). Either way, take out the companies with a loss first. You can also invent your own factor. The book’s example is the money customers have already paid in advance, divided by the revenue of the last four quarters (<Page n="67" />). It calls that money “unrealized revenue,” but the usual name is unearned revenue (see the <a href="#/dinh-chinh">errata</a>).</p>
          <HienNay k="tong-phi-co-phieu-mot-vong" />
        </>
      }
    />
  );
}
