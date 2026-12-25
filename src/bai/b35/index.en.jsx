import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { Bars, NhatKy } from '../../ui/hinh.jsx';
import { ChayBuoc } from '../../ban/ban.jsx';
import { TY_LE } from '../../sim/ban.js';
import { num, pct, signed } from '../../core/format.js';
import { giua, useTien } from '../../core/nhip.js';
import { BAN_SACH, choDu, deNghi, dinh, dung, GIEO, seedCua, sinh, TEN, TOI_DA, trieu } from './mo-phong.js';
import Canh from './canh.jsx';
import ND, { VAN_TOI_DA } from './noi-dung.js';
import './b35.css';

const s2 = (x) => num(x, 2);
const p2 = (x) => `${num(x, 2)}%`;
const chieu = (g) => (g > 0 ? 'Buy if true, sell if false.' : 'Sell if true, buy if false.');
const luat = (n) => `${num(n)} ${n === 1 ? 'rule' : 'rules'}`;
const diem = (b, k) => b.map((x, i) => [i + 1, x[k]]);
const X = { min: 0.6, max: TOI_DA + 0.2, ticks: [1, 2, 3, 4, 5, 6, 7, 8], fmt: (v) => num(v), label: 'Number of rules' };
const THE_VAN = { chon: [], bo: [], xong: false };

function MayThemLuat({ guess, play, keep, unlock, unlocked, read }) {
  const p = { v: [THE_VAN], mo: false, xem: 'luat', ...play };
  const n = p.v.length - 1, van = p.v[n], mu = n === 0;
  const d = useMemo(() => sinh(seedCua(n)), [n]);
  const { buoc } = useMemo(() => dung(d, van.chon), [d, van.chon]);
  const de = useMemo(() => (van.xong || van.chon.length >= TOI_DA ? null : deNghi(d, van.chon, van.bo)), [d, van]);
  const ca = useMemo(() => (van.xong ? dung(d, choDu(d, van.chon, van.bo)).buoc : buoc), [d, van, buoc]);
  const xongRef = useRef(null), moRef = useRef(null), tienVe = useTien(`${n}${van.xong}`, 900); // vừa bấm dừng thì hai đường chạy dần tới đủ số luật
  const sua = (x) => keep({ ...p, v: [...p.v.slice(0, n), { ...van, ...x }] });
  const toi = (r) => setTimeout(() => r.current?.focus({ preventScroll: true }), 0);
  const k = van.chon.length, cuoi = buoc[k - 1];
  const vanMoi = () => keep({ ...p, v: [...p.v, THE_VAN] });
  const hien = !mu || van.xong;
  const moCot = () => { keep({ ...p, mo: true }); unlock(); toi(moRef); };

  return (
    <>
      <div class="lead">
        <h2>Let the computer suggest rules</h2>
        <p>The computer has 16 yes-or-no rules. Every day each rule in the algorithm votes to buy or to sell. The algorithm follows the majority and stays out on a tie. At each turn you are offered whichever rule lifts the Sharpe ratio on the <Term k="taphuanluyen">training set</Term> the most. Take it or skip it, and stop whenever you like. The version you stop at then trades 100 million VND for a year.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Run {n + 1}, {mu ? 'training set only' : 'validation set included'}</h3><span>Simulated prices</span></div>
        <div class="b35-san">
          <figure>
            <figcaption><Term k="sharpe">Sharpe ratio</Term> by number of rules. {hien ? 'Solid line: training set. Dashed line: validation set.' : ''}</figcaption>
            <LineChart height={250} den={van.xong && tienVe < 1 ? giua(1, ca.length, tienVe) : undefined} label={k ? `Training Sharpe after ${luat(k)}: ${s2(cuoi.hl)}${hien ? `, validation Sharpe: ${s2(cuoi.hc)}` : ''}` : 'No rules added yet'}
              series={[{ id: 'hl', name: 'training', tone: 'white', points: diem(ca, 'hl') }, ...(hien ? [{ id: 'hc', name: 'validation', tone: 'dash', points: diem(ca, 'hc') }] : [])]}
              marks={van.xong ? [{ x: k, label: 'You stopped' }] : []} refs={[0]} tipX={(v) => <em>{luat(v)}</em>}
              x={X} y={{ min: -1.5, max: 5.5, ticks: [-1, 0, 1, 2, 3, 4, 5], fmt: (v) => num(v), tip: s2 }} />
          </figure>
          <div class="b35-may">
            {!van.xong && <>
              <div class="b35-the" aria-live="polite">
                {de ? <><small>Suggestion for rule {k + 1}</small><b>{TEN[d.ten[de.j]]}</b><span>{chieu(de.g)}</span><span>Training Sharpe {k ? `goes from ${s2(cuoi.hl)} to` : 'would be'} <b style={{ display: 'inline' }}>{s2(de.hl)}</b></span></>
                  : <span>{k >= TOI_DA ? `That’s ${TOI_DA} rules, the maximum.` : 'You have skipped every remaining rule.'}</span>}
              </div>
              <div class="b35-nut">
                <button type="button" class="btn led" disabled={!de} onClick={() => sua({ chon: [...van.chon, de.j] })}>Add this rule</button>
                <button type="button" class="btn led" disabled={!de} onClick={() => sua({ bo: [...van.bo, de.j] })}>Skip it, show me another</button>
                {k > 0 && <button type="button" class="btn led b35-dai" onClick={() => sua({ chon: van.chon.slice(0, -1) })}>Remove the last rule</button>}
                <button type="button" class="btn led solid b35-dai" disabled={!k} onClick={() => { sua({ xong: true }); toi(xongRef); }}>{k ? `Stop and run the ${k}-rule version` : 'Stop (needs at least 1 rule)'}</button>
              </div>
            </>}
            {k > 0 && !van.xong && <ul class="b35-luat" aria-label="Rules in use">{buoc.map((b) => <li key={b.j}>{TEN[d.ten[b.j]]}</li>)}</ul>}
            {van.xong && <SoVan d={d} van={van} buoc={buoc} ca={ca} xongRef={xongRef}>
              {n === 0 && <button type="button" class="btn led solid" onClick={vanMoi}>Play run 2, with a validation set</button>}
              {n === 1 && !p.mo && <button type="button" class="btn led solid" onClick={moCot}>Uncover the out-of-sample results</button>}
              {p.mo && n + 1 < VAN_TOI_DA && <button type="button" class="btn led" onClick={vanMoi}>Play run {n + 2} on new data</button>}
            </SoVan>}
          </div>
        </div>
        {van.xong && <BangLuat d={d} ca={ca} k={k} />}
        {p.mo && <CotChe guess={guess} moRef={moRef} />}
        {p.mo && <NhieuVan xem={p.xem} doi={(xem) => keep({ ...p, xem })} />}
        {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>}
      </div>
      <p class="fine">{n === 0 && !van.xong ? 'These prices are computer-generated, and the rule names are only there to help you remember them. Finish the run to find out which rules were real.'
        : <>Only two of the 16 rules have anything to do with the price. The other fourteen are coin flips. Which name lands on a real rule is drawn at random, so nothing here tells you anything about gold, rain or <Term k="khoingoai">foreign investors</Term> in real life.</>}</p>
      {!unlocked && <p class="fine">Finish two runs to uncover the out-of-sample results and the explanation.</p>}
    </>
  );
}

function SoVan({ d, van, buoc, ca, xongRef, children }) {
  const k = buoc.length, b = buoc[k - 1], that = buoc.filter((x) => x.that).length, het = ca[ca.length - 1];
  return (
    <div tabIndex={-1} ref={xongRef} style={{ outline: 'none', display: 'grid', gap: '12px' }}>
      <p><b>You stopped at {luat(k)}.</b> {that === 0 ? 'None of them is real.' : that === k ? `${k === 1 ? 'It is one of the real ones.' : 'Both are real.'}` : `${that} of them ${that === 1 ? 'is' : 'are'} real and ${k - that} ${k - that === 1 ? 'is a coin flip' : 'are coin flips'}.`} Over the following year, your 100 million VND <b class={b.ns >= 0 ? 'up' : 'down'}>{b.ns >= 0 ? 'made' : 'lost'} {num(Math.abs(trieu(b.ns)), 1)} million</b>.</p>
      <div class="stats">
        <Stat label="Training Sharpe" value={s2(b.hl)} />
        <Stat label="Validation Sharpe" value={s2(b.hc)} />
        <Stat label="Next-year Sharpe" value={s2(b.ns)} tone={b.ns >= 0 ? 'up' : 'down'} />
      </div>
      {k < TOI_DA && ca.length > k && <p class="hint">Had you let the computer carry on to {luat(ca.length)}, the training Sharpe would have been {s2(het.hl)} and the next year {signed(trieu(het.ns), 1)} million VND.</p>}
      <div class="actions">{children}</div>
    </div>
  );
}

function BangLuat({ d, ca, k }) {
  return (
    <div class="verdict b35-doan">
      <h3>If you had stopped earlier or later</h3>
      <NhatKy label="Results by number of rules" picked={[k]} cot={['Rules', 'Rule added', 'Training', 'Validation', 'Next year (million VND)']} dong={ca.map((b, i) => ({
        id: i + 1, tone: i + 1 === k ? 'b35-chon' : '',
        o: [i + 1, <>{TEN[d.ten[b.j]]}{b.that && <b>, a real rule</b>}</>, s2(b.hl), s2(b.hc), <span class={b.ns >= 0 ? 'up' : 'down'}>{signed(trieu(b.ns), 1)}</span>],
      }))} />
      <p class="hint">The highlighted row is where you stopped. Orders are sized so that a Sharpe ratio of 1 means a profit of 15 million a year on 100 million VND.</p>
    </div>
  );
}

const CHON = { ba: 2, hai: 1, mot: 0 };
function CotChe({ guess, moRef }) {
  const b = BAN_SACH[CHON[guess]], tot = BAN_SACH[1];
  return (
    <div class="verdict b35-doan" tabIndex={-1} ref={moRef}>
      <h3>The three versions, out-of-sample</h3>
      <NhatKy label="Table 03 of the book with both columns" picked={[CHON[guess]]} cot={['Version', 'Monthly profit, in-sample', 'Monthly profit, out-of-sample', 'Sharpe, in-sample', 'Sharpe, out-of-sample']}
        dong={BAN_SACH.map((x, i) => ({ id: i, tone: b === x ? 'b35-chon' : '', o: [`Version ${i + 1}`, p2(x.lai[0]), p2(x.lai[1]), s2(x.sharpe[0]), s2(x.sharpe[1])] }))} />
      <p>You picked version {CHON[guess] + 1}. On 100 million VND it made {num(b.lai[0], 2)} million a month in-sample, and only <b>{num(b.lai[1], 2)} million</b> out-of-sample.{b !== tot && ` Version 2 still made ${num(tot.lai[1], 2)} million.`}</p>
      <p class="hint">Figures from Table 03, p. 122. The highlighted row is the version you picked.</p>
    </div>
  );
}

const CACH = [['vung', 'One set, middle of a stable area'], ['dinh', 'One set, the highest peak'], ['thu', 'Five sets, one per weekday'], ['muoi', 'Ten sets, by weekday and market regime']];
const tong = (k, c) => ['quan-tinh', 'hoi-quy', 'luoi'].reduce((s, g) => s + TY_LE[g][k][c], 0);
function NhieuVan({ xem, doi }) {
  return (
    <div class="verdict b35-doan">
      <h3>One run proves little, so look at many</h3>
      <div class="controls"><Segments label="Show" value={xem} options={[{ v: 'luat', ten: 'Adding rules' }, { v: 'cap', ten: 'Adding parameters' }]} onChange={doi} /></div>
      {xem === 'luat' ? <div class="b35-doan">
        <p>The first two runs were picked because they show the problem clearly. This is the average of {num(GIEO.SO_VAN)} runs on different data, accepting every suggestion.</p>
        <LineChart height={240} label="Average of 1,000 runs: training Sharpe climbs until 7 rules, while validation and next-year Sharpe are highest at 2 rules" refs={[0]} tipX={(v) => <em>{luat(v)}</em>}
          series={[{ id: 'hl', name: 'training', tone: 'white', points: GIEO.hl.map((y, i) => [i + 1, y]) }, { id: 'hc', name: 'validation', tone: 'dash', points: GIEO.hc.map((y, i) => [i + 1, y]) }, { id: 'ns', name: 'next year', tone: 'tc', points: GIEO.ns.map((y, i) => [i + 1, y]) }]}
          x={X} y={{ min: 0, max: 3.5, ticks: [0, 1, 2, 3], fmt: (v) => num(v), tip: s2 }} />
        <p class="hint">Solid line: training set. Dashed: validation set. Yellow: next year. The lower two almost overlap, so the validation set is a far better guide to next year than the training set.</p>
        <p>Stop where the validation score peaks and next year’s Sharpe averages {s2(GIEO.dungDinh)}. Take all 8 rules and it averages {s2(GIEO.ns[7])}. Stopping at the peak came out ahead in {GIEO.hon} runs and behind in {GIEO.kem}, with the rest tied. Losing years fell from {GIEO.lo8} to {GIEO.loDung}. You can still lose, just less often.</p>
        <TableView title="See the averages" head={['Rules', 'Training', 'Validation', 'Next year']} rows={GIEO.hl.map((_, i) => [i + 1, s2(GIEO.hl[i]), s2(GIEO.hc[i]), s2(GIEO.ns[i])])} />
      </div> : <div class="b35-doan">
        <p>Giving an algorithm an extra set of parameters is another way of adding rules. Here {num(3 * TY_LE.thiTruong)} simulated desks were tuned with the four methods from lesson 34. The bars show how many failed step 6, meaning they kept less than half of their yearly return out-of-sample. Only desks that got that far are counted.</p>
        <Bars label="Share of desks failing step 6, by tuning method" max={1} fmt={(v) => pct(v)} rows={CACH.map(([id, ten]) => ({ id, ten, v: tong(id, 'hong6') / tong(id, 'toi6'), note: `${num(tong(id, 'hong6'))} of ${num(tong(id, 'toi6'))} desks` }))} />
        <p class="hint">The middle of a stable area does only a little better than the highest peak, and not every time. What really breaks algorithms is tuning five or ten separate sets.</p>
      </div>}
    </div>
  );
}

const SAY = { ba: 'version 3, for the highest in-sample profit', hai: 'version 2, for the highest in-sample Sharpe', mot: 'version 1, for having the fewest rules' };
const MO_DAU = {
  ba: () => <>Your version 3 earned the most in-sample, 3.38% a month, and the least out-of-sample, 0.69% (<Page n="122" />). The rules added to it had only memorized randomness.</>,
  hai: () => <>Your version 2 held up best out-of-sample: 1.67% a month, against 1.07% and 0.69% for the others (<Page n="122" />). There was already a hint in-sample, where version 3’s Sharpe slipped from 1.11 to 1.09.</>,
  mot: () => <>Your version 1 still made 1.07% a month out-of-sample, better than version 3 but behind version 2 (<Page n="122" />). It is <Term k="chuakhop">underfitted</Term>: one more sound rule improves both columns.</>,
};

export default function Lesson35() {
  return (
    <LessonShell id={35}
      intro={
        <div class="prose">
          <p>Your engineers hand you three versions of the same algorithm. Each one is the version before it plus some extra rules. They have covered up the <Term k="trongmau">out-of-sample</Term> column, the results on prices nobody used for tuning.</p>
          <div class="board small"><table class="quote">
            <thead><tr><th scope="col">Version</th><th scope="col">Monthly profit</th><th scope="col"><Term k="sharpe">Sharpe</Term></th><th scope="col">Out-of-sample</th></tr></thead>
            <tbody>{BAN_SACH.map((b, i) => <tr key={i}><th scope="row">Version {i + 1}</th><td>{p2(b.lai[0])}</td><td>{s2(b.sharpe[0])}</td><td>hidden</td></tr>)}</tbody>
          </table></div>
          <p>This morning you have to trust one of them with 100 million VND.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Which version gets the money?',
        options: [
          { id: 'ba', text: 'Version 3, the highest monthly profit' },
          { id: 'hai', text: 'Version 2, the highest Sharpe' },
          { id: 'mot', text: 'Version 1, the fewest rules' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <MayThemLuat {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]()}</p>
          <p>Past prices hold a pattern and a lot of <Term k="nhieu">noise</Term>. A model that learns the noise too is <Term k="quakhop">overfitted</Term>, and that noise won’t repeat (<Page n="120" />). In Figure 11 a curve passes close to four known points, then predicts about 4 for the fifth, which is really near 1.75. A plain straight line gets much closer (<Page n="121" />).</p>
          <p>The book offers five defenses (<Page n="123–125" />):</p>
          <ul class="b35-cach">
            <li>Know why a rule makes money.</li>
            <li>Split the data: tune on the training set, and let the <Term k="taphieuchinh">validation set</Term> tell you when to stop.</li>
            <li>Start from a simple algorithm.</li>
            <li>Drop the idea if only a few versions are profitable.</li>
            <li>Prefer a <Term k="toiuuondinh">stable area</Term> to a sharp peak.</li>
          </ul>
          <p>These only catch the basic cases (<Page n="122" />). A validation set also wears out if you keep consulting it, so your out-of-sample data stays closed until lesson 36.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Now back to the algorithm on your own desk. Step 5 tunes its parameters on in-sample data, using the method you chose in lesson 34. The step is judged on the Sharpe ratio, so total profit can fall and you may still pass. A better Sharpe here is only to be expected. The real test is step 6.</p>
          <ChayBuoc n={5} />
        </>
      }
    />
  );
}
