import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { num, pct, signed, signedPct } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { STEPS } from '../../data/steps.js';
import { CHO, CON, CUA, GIAY, IDS, lai, laiNam, loiTheThat, NHO, nhieuVan, sut, tienCuaBan, TRONG, van } from './mo-phong.js';
import { SEED } from './seed.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b06.css';

const mau = (x) => (x > 0 ? 'up' : 'down');
const ten = (ds) => ds.map((id) => CON[id].ten).join(', ').replace(/, ([^,]*)$/, ' and $1');
const pt = (x, d = 0) => signedPct(x, d);
const bai = (s) => (s.lessons.length > 1 ? `lessons ${s.lessons[0]}–${s.lessons.at(-1)}` : `lesson ${s.lessons[0]}`);
const con = (qd, g) => IDS.filter((id) => CUA.filter((c) => c < g).every((c) => qd[c]?.[id] === true));
// Skipping ahead from step g: the money goes to whatever passed the earlier steps and hasn’t been dropped at this one.
const giao = (qd, g) => con(qd, g).filter((id) => qd[g]?.[id] !== false);
const dungO = (qd, id) => CUA.find((c) => qd[c]?.[id] === false) ?? null;
const DAU3 = { 1: 'Four ideas, already written as trading rules.', 2: '500 trading days of prices, split 70 to 30.', 3: 'Duplicates removed, gaps filled, clocks lined up.' };

const VIEC = {
  4: <>You rerun the backtest on the first 350 days, 70% of the data. This part is called <Term k="trongmau">in-sample</Term>. This time taxes, fees and <Term k="truotgia">slippage</Term> all come out. Look at the <Term k="mdd">max drawdown</Term> and the number of trades too, not only the return.</>,
  5: <>Every algorithm has a few numbers you can adjust, called <Term k="thamso">parameters</Term>. Nudging them gives eight neighboring sets, and all eight have been backtested. The white bar in the middle is the set in use. The gray bars are its neighbors.</>,
  6: 'Open the 30% you set aside, 150 trading days. You get one look at this part. Do the out-of-sample results still resemble the in-sample ones?',
  7: <><Term k="trengiay">Paper trading</Term> for two months, 42 trading days, on live market prices. The system records its orders as if they were real but never sends them.</>,
  8: <>Two more months, now with real orders and 30 million VND, enough <Term k="kyquy">margin</Term> for one contract. At last you can measure how far real fills are from the prices you assumed.</>,
};
const LUU = {
  7: 'Two months is short. An algorithm with no edge at all can gain or lose 6% in that time by pure luck.',
  8: 'Compare the slippage first, then look at the profit. 42 days are too few to trust the profit on its own.',
};

const So = ({ ten: t, v, tone }) => <span><small>{t}</small><span class={tone ?? ''}>{v}</span></span>;
function Hang({ canh, label }) {
  const c = (x) => Math.min(1, Math.abs(x) / 0.4) * (x > 0 ? 70 : 30);
  return <div class="b06-hang" role="img" aria-label={label}>{canh.map((x, i) => <span key={i} class={i === 4 ? 'b06-giua' : ''}><i style={x > 0 ? { bottom: '30%', height: `${c(x)}%` } : { top: '70%', height: `${c(x)}%` }} /></span>)}</div>;
}
function SoLieu({ g, id, d }) {
  const c = CON[id];
  if (g === 4) return <><So ten="Claimed, per year" v={pt(laiNam(d.hoSo))} /><So ten="After taxes and fees" v={pt(laiNam(d.trong))} tone={mau(laiNam(d.trong))} /><So ten="Max drawdown" v={`−${pct(sut(d.trong))}`} /><So ten="Trades" v={num(c.lenh * TRONG)} /></>;
  if (g === 5) {
    const ben = d.canh.filter((_, i) => i !== 4), tb = ben.reduce((s, x) => s + x, 0) / 8;
    return <><Hang canh={d.canh} label={`${c.ten}: the set in use makes ${pt(d.canh[4])} a year, its eight neighbors ${pt(Math.min(...ben))} to ${pt(Math.max(...ben))}`} /><So ten="Set in use" v={pt(d.canh[4])} tone={mau(d.canh[4])} /><So ten="Average of 8 neighbors" v={pt(tb)} tone={mau(tb)} /></>;
  }
  if (g === 6) return <><So ten="In-sample, per year" v={pt(laiNam(d.trong))} tone={mau(laiNam(d.trong))} /><So ten="Out-of-sample, per year" v={pt(laiNam(d.ngoai))} tone={mau(laiNam(d.ngoai))} /></>;
  if (g === 7) return <><So ten="Out-of-sample, per year" v={pt(laiNam(d.ngoai))} tone={mau(laiNam(d.ngoai))} /><So ten="Two months on paper" v={pt(lai(d.giay), 1)} tone={mau(lai(d.giay))} /></>;
  return <><So ten="Slippage assumed" v={`${num(c.gia, 1)} points`} /><So ten="Measured, per trade" v={`${num(c.that, 1)} points`} /><So ten="Two months, real money" v={pt(lai(d.nho), 1)} tone={mau(lai(d.nho))} /></>;
}

function Cua({ g, v, qd, keep, dong, nhay }) {
  const ds = con(qd, g), chua = ds.filter((id) => qd[g]?.[id] === undefined);
  return (
    <div class="b06-mo">
      <p>{VIEC[g]}</p>
      <ul class="b06-con">
        {ds.map((id) => (
          <li key={id}><b>{CON[id].ten}</b><div class="b06-so"><SoLieu g={g} id={id} d={v[id]} /></div>
            <Segments label={<span class="sr">Your decision on {CON[id].ten}</span>} value={qd[g]?.[id]} options={[{ v: true, ten: 'Keep' }, { v: false, ten: 'Drop' }]} onChange={(x) => keep({ qd: { ...qd, [g]: { ...qd[g], [id]: x } } })} /></li>
        ))}
      </ul>
      {LUU[g] && <p class="hint">{LUU[g]}</p>}
      <div class="actions">
        <button type="button" class="btn led solid" disabled={chua.length > 0} onClick={dong}>Close step {g} and go on</button>
        <button type="button" class="btn led" disabled={!giao(qd, g).length} onClick={nhay}>Skip the remaining steps and invest now</button>
      </div>
      {chua.length > 0 && <p class="hint">Still to decide: {ten(chua)}.</p>}
    </div>
  );
}

const SU_THAT = {
  tho: 'The profit before fees was real, but at 8 trades a day, taxes and fees eat all of it. Step 4 was enough to see that.',
  rong: 'No edge at all. Its file looked good because it was the luckiest of 500 sets. Step 5 looked fishy, and step 6 gave it away.',
  seu: 'It would make money if orders filled at the price it wants. Real fills were 0.7 points worse per trade than assumed, and only step 8 could measure that.',
  rua: 'The weakest file and a small edge, but the edge is real.',
};
function KetQua({ tienDo, v, qd, guess, nhay, quayLai, lamLai, read }) {
  const ds = nhay ? giao(qd, nhay) : con(qd, 9), duoc = nhay ? (nhay === 8 ? GIAY : 0) : CHO;
  const vaoNho = nhay ? [] : con(qd, 8), phieu = guess === 'chia' ? IDS : [guess];
  const a = tienCuaBan(v, ds, duoc, vaoNho), b = tienCuaBan(v, phieu, 0);
  const ca = a.at(-1)[1], cb = b.at(-1)[1], tenB = guess === 'chia' ? 'split across all four' : `all on ${CON[guess].ten}`;
  const lon = useMemo(() => nhieuVan(), []);
  const cung = nhay && duoc === 0 && ds.join() === phieu.join();
  return (
    <div class="b06-mo">
      <p>{nhay ? <><b>You skipped everything from step {nhay} on and put 100 million VND on {ten(ds)}{duoc ? ' after two months of paper trading' : ' on Monday'}.</b></>
        : ds.length ? <><b>Four months later, you put 100 million VND on {ten(ds)}.</b> Then a year goes by.</>
          : <><b>Nothing made it through every step, so your 100 million VND never left the account.</b> The book sends you back to step 1 with a different hypothesis.</>}</p>
      <div class="stats" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <Stat label="Your capital" value={`${num(ca, 1)} million`} tone={ca > 100.05 ? 'up' : ca < 99.95 ? 'down' : ''} note={nhay ? `skipped from step ${nhay} on` : ds.length ? 'went through every step' : 'nobody got the money'} />
        <Stat label="With your first choice" value={`${num(cb, 1)} million`} tone={mau(cb - 100)} note={`${tenB} from Monday`} />
      </div>
      <figure class="solo">
        <figcaption>Capital from next Monday on, in million VND. Simulation, 334 trading days. The yellow line is your starting capital.</figcaption>
        <LineChart height={240} den={tienDo === 1 ? undefined : tienDo * 334} label={`You end with ${num(ca, 1)} million VND. With your first choice you would have ended with ${num(cb, 1)} million`}
          series={[{ id: 'a', name: 'yours', tone: 'white', points: a }, ...(cung ? [] : [{ id: 'b', name: 'first choice', tone: 'dash', points: b }])]}
          marks={duoc && ds.length ? [{ x: duoc, label: 'full capital in' }] : []} refs={[100]} tipX={(x) => <em>Day {num(x)}</em>}
          x={{ min: 0, max: 334, ticks: [0, 84, 167, 250, 334], fmt: (x) => num(x), label: 'Trading day' }}
          y={{ min: 50, max: 160, ticks: [50, 75, 100, 125, 150], fmt: (x) => num(x), tip: (x) => `${num(x, 1)} million` }} />
        <ul class="legend"><li><i class="key white" />Your capital</li>{!cung && <li><i class="key dash" />Your first choice: {tenB}</li>}</ul>
      </figure>
      {nhay
        ? <><p>{ca < 99.95 ? 'You lost money and you still don’t know why, because you skipped the steps that would have shown you.' : 'You made money this time, but you don’t know which algorithm earned it or whether it will happen again.'} Go back to step {nhay}, take the rest one by one, and see what changes.</p>
          <div class="actions"><button type="button" class="btn led solid" onClick={quayLai}>Go back to step {nhay}</button></div></>
        : (
          <>
            {guess === 'rua' && ca < cb && <p>You chose the good one, and investing right away even beat waiting four months. But on that Monday, Tortoise had the weakest file of the four. Nothing in it showed that it was better than the rest.</p>}
            {!ds.includes('rua') && <p><b>You dropped Tortoise at step {dungO(qd, 'rua')}.</b> It was the only one of the four that really makes money. Careful testing sometimes throws out a good algorithm too.</p>}
            <h3>What the four really were</h3>
            <ul class="b06-ket">
              {IDS.map((id) => <li key={id}><b>{CON[id].ten}<small>{dungO(qd, id) ? `dropped at step ${dungO(qd, id)}` : 'you ran it for real'}</small></b><span class={mau(lai(v[id].that))}>{pt(lai(v[id].that))}<small>real year</small></span><span>{SU_THAT[id]}</span></li>)}
            </ul>
            <h3>One run can be luck</h3>
            <p>This run was picked because it is easy to read. In only about {num(lon.dep * 100)} runs out of 100 do all four show their true colors at exactly these steps. Here are 2,000 other runs, judged by one fixed rule: still profitable at step 4, at least half of the in-sample return at step 6, no loss at steps 7 and 8.</p>
            <div class="table-scroll"><table class="quote">
              <caption class="sr">How often each algorithm passed, over 2,000 runs</caption>
              <thead><tr><th scope="col">Algorithm</th><th scope="col">Passed steps 4 and 6</th><th scope="col">Passed all four checks</th><th scope="col">Lost money in the real year</th></tr></thead>
              <tbody>{IDS.map((id) => <tr key={id}><th scope="row">{CON[id].ten}</th><td>{pct(lon[id].c6)}</td><td>{pct(lon[id].c8)}</td><td>{pct(lon[id].loNam)}</td></tr>)}</tbody>
            </table></div>
            <p>Dragon still gets past step 6 in {pct(lon.rong.c6)} of the runs, but past all four checks in only {pct(lon.rong.c8)}. A rule this strict also throws out Tortoise in {pct(1 - lon.rua.c8)} of the runs, because 150 days and two months are both short.</p>
            <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button><button type="button" class="btn led" onClick={lamLai}>Start again from step 4</button></div>
            <p class="hint">If you start again you already know the results, so the second pass doesn’t test anything. Out-of-sample data works the same way. Once you have seen it, it’s used up.</p>
          </>
        )}
    </div>
  );
}

function BanDo({ guess, play, keep, unlock, unlocked, read }) {
  const v = useMemo(() => van(SEED), []);
  const qd = play?.qd ?? {}, cua = play?.cua ?? 4, nhay = play?.nhay ?? null;
  const tienDo = useTien(nhay || cua === 9 ? `xong${nhay}` : null, 900); // the capital lines draw themselves when the result first appears
  const dang = nhay ? 9 : cua, hetCon = cua === 9 && con(qd, 9).length === 0;
  const hong = hetCon ? CUA.find((c) => con(qd, c + 1).length === 0) : null;
  const cho = useRef(null);
  const toi = () => setTimeout(() => { cho.current?.focus({ preventScroll: true }); cho.current?.scrollIntoView({ block: 'start' }); }, 0);
  const dong = () => { const tiep = con(qd, cua + 1).length ? cua + 1 : 9; keep({ cua: tiep, nhay: null }); if (tiep === 9) unlock(); toi(); };
  const trangThai = (s) => (hong && s.n > hong ? 'off' : hong === s.n ? 'fail' : nhay && s.gate && s.n >= nhay ? 'off' : s.n === dang ? 'here' : s.n < dang ? 'pass' : 'idle');
  const chu = (s) => {
    if (s.n < 4) return DAU3[s.n];
    if (hong && s.n > hong && s.n < 9) return 'Nothing left to test';
    if (nhay && s.gate && s.n >= nhay) return 'Skipped';
    if (s.gate && s.n < cua) { const qua = con(qd, s.n + 1), bo = IDS.filter((id) => dungO(qd, id) === s.n); return `${qua.length ? `Kept: ${ten(qua)}.` : ''} ${bo.length ? `Back to step 1: ${ten(bo)}.` : ''}`.trim(); }
    return null;
  };
  return (
    <>
      <div class="lead">
        <h2>Take all four through the steps</h2>
        <p>These are the nine steps of Figure 02 in the book. The first three are done. From step 4 to step 8, anything that isn’t good enough follows the line on the left back to step 1.</p>
      </div>
      <div class="board map b06-ban">
        <div class="map-head"><div class="board-head"><h3>Map of the nine steps</h3><span>Simulation, 100 million VND</span></div></div>
        <ol class="steps">
          {STEPS.map((s) => {
            const st = trangThai(s), mo = s.n === dang;
            return (
              <li key={s.n} class={`step ${st} ${hong && s.n <= hong ? 'hot' : ''}`} ref={mo ? cho : undefined} tabIndex={mo ? -1 : undefined}>
                <div class="row">
                  <span class="flow" aria-hidden="true"><i class="spine" /><i class="rail" />{s.gate && <i class="link" />}{s.n === 1 && <i class="into" />}<span class={`node ${s.n === 1 ? 'pill' : s.gate ? 'gate' : 'box'}`}><b>{s.n}</b></span></span>
                  <span class="step-name full"><b>{s.name}</b>{chu(s) && <span>{chu(s)}</span>}<small>Chapter {s.chapter}, {bai(s)}</small></span>
                </div>
                {mo && (cua === 9 || nhay
                  ? <KetQua tienDo={tienDo} v={v} qd={qd} guess={guess} nhay={nhay} read={read} quayLai={() => { keep({ nhay: null }); toi(); }} lamLai={() => { keep({ cua: 4, qd: {}, nhay: null }); toi(); }} />
                  : <Cua g={cua} v={v} qd={qd} keep={keep} dong={dong} nhay={() => { keep({ nhay: cua, daNhay: [...(play?.daNhay ?? []), cua].slice(-5) }); toi(); }} />)}
              </li>
            );
          })}
        </ol>
      </div>
      <p class="fine">The four algorithms and every number here are simulated. Daily results swing by about 1%, and the order size never changes, so gains and losses add up without compounding.{unlocked && ` The true yearly edge after all costs: ${IDS.map((id) => `${CON[id].ten} ${pt(loiTheThat(id) * 250)}`).join(', ')}.`}</p>
      {!unlocked && <p class="fine">Go through every step to open the explanation. You can try skipping ahead, but you will have to come back.</p>}
    </>
  );
}

const DAU = {
  tho: 'You put the money on Rabbit, the best-looking file. Its return was worked out before taxes and fees. Take them off and Rabbit loses money as early as step 4.',
  rong: 'You put the money on Dragon. It was the luckiest of 500 parameter sets, so it stopped looking good as soon as the data was new.',
  seu: 'You put the money on Crane. It held up all the way through paper trading, then lost real money because its orders filled at worse prices than it assumed.',
  rua: 'You put the money on Tortoise, and it is the one with a real edge. Nothing in its file that Monday could have told you so.',
  chia: 'You split the money four ways, so three quarters of it sat with algorithms that can’t make money.',
};

export default function Lesson06() {
  const v = useMemo(() => van(SEED), []);
  return (
    <LessonShell id={6}
      intro={
        <div class="prose">
          <p>Your desk has 100 million VND and four algorithms waiting to go live on Monday. Each one comes with a file of results, all worked out on the same stretch of past prices.</p>
          <div class="board small">
            <table class="quote">
              <caption class="sr">Results claimed by the four algorithms</caption>
              <thead><tr><th scope="col">Algorithm</th><th scope="col">Return per year</th><th scope="col" style={{ textAlign: 'left' }}>What the file says</th></tr></thead>
              <tbody>{IDS.map((id) => <tr key={id}><th scope="row">{CON[id].ten}</th><td class="up">{pt(laiNam(v[id].hoSo))}</td><td style={{ whiteSpace: 'normal', textAlign: 'left', fontWeight: 400, fontSize: '15.5px' }}>{CON[id].ghi}</td></tr>)}</tbody>
            </table>
          </div>
          <p>Testing them properly takes another four months. If you invest now, there’s nothing to wait for.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'If the money had to go in on Monday, who would get the 100 million?',
        options: [
          ...IDS.map((id) => ({ id, text: `All of it to ${CON[id].ten}` })),
          { id: 'chia', text: 'Split it evenly across all four' },
        ],
        say: (g) => (g === 'chia' ? 'an even split across all four' : `everything to ${CON[g].ten}`),
      }}
      sim={(p) => <BanDo {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{DAU[g]}</p>
          <p>Each step catches a different way of fooling yourself. Step 4 takes off every cost and asks for at least 300 trades (<Page n="17" />). Step 5 catches lucky parameters. You look for a stable area and stay away from <Term k="quakhop">overfitting</Term>, where a set only does well in the past (<Page n="18" />). Step 6 opens the 30% of data you set aside, and the result has to look like step 5 (<Page n="18" />).</p>
          <p>Step 7 runs on prices nobody has seen yet. Step 8 uses real money, but only a little, for about 2 months. That brings out technical bugs and <Term k="truotgia">slippage</Term> (<Page n="18" />).</p>
          <p>An algorithm that isn’t good enough goes back to step 1 (<Page n="16–17" />). One that passes everything is still watched closely at first. The book counts it as launched only after 3 stable months of real trading (<Page n="19" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Your desk now has a rule. The last 30% of your data stays closed until step 6, and you open it once. Your own algorithm will go through these same steps, starting with step 1 in <a href="#/bai/7">lesson 7</a>.</p>
          <p>You will find the same map on the <a href="#/ban">Desk page</a>. There the nine steps belong to your own algorithm, and clicking a step shows the lessons that teach it.</p>
        </>
      }
    />
  );
}
