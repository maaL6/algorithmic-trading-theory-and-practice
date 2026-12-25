import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Slider, Switch } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num, signed } from '../../core/format.js';
import { chayNgay, duongTB, hetLai, MAY, ngay, SEED, TAY, tayLam, trungBinh, tungLenh, vongLap } from './mo-phong.js';
import { useTien } from '../../core/nhip.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b01.css';

const DS = { mot: ngay(SEED, 'mot'), hai: ngay(SEED, 'hai') };
const LAM = tayLam(SEED);
const TAY_KQ = { mot: chayNgay(DS.mot, TAY, LAM), hai: chayNgay(DS.hai, TAY, LAM) };
const MAY_KQ = { mot: chayNgay(DS.mot, MAY), hai: chayNgay(DS.hai, MAY) };
const TB = { mot: duongTB(DS.mot), hai: duongTB(DS.hai) };
const HET = hetLai(DS.mot);
const TEN = { mot: 'A', hai: 'B' };
const tien = (x) => `${signed(x / 1e6, 1)} million`;
const mau = (x) => (x > 0 ? 'up' : 'down');
const giay = (s) => `${num(s, Number.isInteger(s) ? 0 : 1)} ${s === 1 ? 'second' : 'seconds'}`;

const NHO = {
  mot: 'You picked rule A. Yesterday it only lost because your orders were late.',
  hai: 'You picked rule B. It lost less yesterday, but it lost because its signal points the wrong way, so the more faithfully the computer follows it, the more it loses.',
  'ca-hai': 'You expected both to improve. Rule A did, but rule B lost even more.',
  khong: 'You expected both to keep losing, but rule A now makes money.',
};

// Một ô là một lệnh, theo thứ tự trong ngày. Vừa bấm nút thì các ô sáng dần như đang chạy lại ngày hôm qua.
function BonMuoiLenh({ q, tienDo }) {
  const lai = tungLenh(DS[q], MAY), n = lai.filter((x) => x > 0).length;
  return (
    <figure class="b01-lenh">
      <figcaption>Rule {TEN[q]}’s 40 trades, one square each: {n} made money, {lai.length - n} lost.</figcaption>
      <div aria-hidden="true">{lai.map((x, i) => <i key={i} class={i < tienDo * lai.length ? (x > 0 ? 'b01-lai' : 'b01-lo') : ''} />)}</div>
    </figure>
  );
}

function BanChay({ guess, play, keep, unlock, unlocked, read }) {
  const chay = play?.chay ?? [], du = chay.length === 2;
  const [tre, setTre] = useState(play?.tre ?? MAY);
  const xong = play?.cham && play?.nhanh;
  const kq = useRef(null), tienDo = useTien(chay.length, 900);
  const cho = (q) => { keep({ chay: [...chay, q] }); setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };
  const cuoi = chay[chay.length - 1];
  const L = { mot: chayNgay(DS.mot, tre), hai: chayNgay(DS.hai, tre) };
  const tha = (v) => keep({ tre: v, ...(v >= HET ? { cham: true } : {}), ...(v <= 1 ? { nhanh: true } : {}) });
  const quen = !!play?.quen;
  const rut = (v) => { keep({ quen: v, daRut: true }); unlock(); };

  return (
    <>
      <div class="lead">
        <h2>Replay yesterday, with the computer placing the orders</h2>
        <p>Same 40 signals per rule, same prices. The computer gets filled 2.5 seconds after each signal and never misses one. Run the rules one at a time.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Yesterday’s results</h3><span>Simulated, in VND, 1 contract per trade, after a fee of 0.5 points per trade</span></div>
        <div class="table-scroll">
          <table class="quote">
            <caption class="sr">Results of the two rules when you trade by hand and when the computer trades</caption>
            <thead><tr><th scope="col">Rule</th><th scope="col">By hand, 28 trades</th><th scope="col">Computer, 40 trades</th></tr></thead>
            <tbody>
              {['mot', 'hai'].map((q) => (
                <tr key={q}><th scope="row">{TEN[q]}</th>
                  <td class="down">{tien(TAY_KQ[q].tien)}</td>
                  <td class={chay.includes(q) ? mau(MAY_KQ[q].tien) : 'b01-o'}>{chay.includes(q) ? tien(MAY_KQ[q].tien) : 'not run yet'}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div class="actions">
          {['mot', 'hai'].map((q) => <button key={q} type="button" class={`btn led ${!chay.includes(q) && (guess === q || !['mot', 'hai'].includes(guess) || chay.length) ? 'solid' : ''}`} disabled={chay.includes(q)} onClick={() => cho(q)}>{chay.includes(q) ? `Rule ${TEN[q]} done` : `Let the computer run rule ${TEN[q]}`}</button>)}
        </div>
        {cuoi && <BonMuoiLenh q={cuoi} tienDo={tienDo} />}
        {cuoi && (
          <div class="verdict" tabIndex={-1} ref={kq}>
            {!du && <p><b>Rule {TEN[cuoi]} went from {tien(TAY_KQ[cuoi].tien)} to <span class={mau(MAY_KQ[cuoi].tien)}>{tien(MAY_KQ[cuoi].tien)} VND</span>.</b> {cuoi === 'mot' ? 'It was the same day. Only the speed of the orders changed.' : 'The computer did exactly what the rule says, traded more often, and lost more.'} Now run the other rule to compare.</p>}
            {du && <p><b>With the same program, rule A ends the day at <span class="up">{tien(MAY_KQ.mot.tien)}</span> and rule B at <span class="down">{tien(MAY_KQ.hai.tien)} VND</span>.</b> {NHO[guess]}</p>}
          </div>
        )}

        {du && (
          <section class="b01-buoc" aria-label="Change the entry time">
            <h3>What does a late order cost you?</h3>
            <p class="lead-in">The two lines show the average price during the first minute after a signal. Move the slider to change when you buy, and look for two things: how late you can be before rule A stops making money, and how fast you have to be before rule B starts to.</p>
            <div class="controls"><Slider id="b01-tre" label="Delay after the signal" value={tre} min={0.5} max={60} step={0.5} fmt={giay} onInput={setTre} onChange={tha} /></div>
            <figure class="solo">
              <figcaption>Price change since the signal, in points, averaged over 40 signals. The yellow line is the price at the signal.</figcaption>
              <LineChart height={230} label={`Price after the signal. Buying after ${giay(tre)}, rule A pays ${num(L.mot.giaTre, 1)} points more and rule B’s price is ${signed(L.hai.giaTre, 1)} points away from the signal.`}
                series={[{ id: 'mot', name: 'Rule A', tone: 'white', points: TB.mot }, { id: 'hai', name: 'Rule B', tone: 'dash', points: TB.hai }]}
                tipX={(v) => <em>After {giay(v)}</em>} marks={[{ x: tre, label: 'you buy here' }]}
                x={{ min: 0, max: 60, ticks: [0, 15, 30, 45, 60], fmt: (v) => num(v), label: 'Seconds after the signal' }}
                y={{ min: -1, max: 2, ticks: [-1, 0, 1, 2], fmt: (v) => signed(v), tip: (v) => signed(v, 2) }} refs={[0]} />
              <ul class="legend"><li><i class="key white" />Rule A</li><li><i class="key dash" />Rule B</li></ul>
            </figure>
            <div class="stats">
              <Stat label="Rule A’s entry" value={`${signed(L.mot.giaTre, 1)} points`} note="versus the signal price" />
              <Stat label="Rule A’s day" value={tien(L.mot.tien)} tone={mau(L.mot.tien)} note="VND, 40 trades" />
              <Stat label="Rule B’s entry" value={`${signed(L.hai.giaTre, 1)} points`} note="versus the signal price" />
              <Stat label="Rule B’s day" value={tien(L.hai.tien)} tone={mau(L.hai.tien)} note="VND, 40 trades" />
            </div>
            <p class="hint" role="status">
              {play?.cham ? `Buy about ${giay(HET)} late or more and rule A no longer makes money. ` : 'You haven’t found the point where rule A stops making money. Try buying later. '}
              {play?.nhanh ? `Even half a second after the signal, rule B still loses ${num(-chayNgay(DS.hai, 0.5).tien / 1e6, 1)} million VND, so more speed won’t help it.` : 'You haven’t tried rule B at full speed. Go down to 1 second or less.'}
            </p>
            <TableView head={['Buy after', 'Rule A', 'Rule B']} rows={[0.5, 2.5, 5, 10, 20, 30, 60].map((s) => [giay(s), tien(chayNgay(DS.mot, s).tien), tien(chayNgay(DS.hai, s).tien)])} />
          </section>
        )}

        {xong && (
          <section class="b01-buoc" aria-label="The system’s loop">
            <h3>What’s inside the system? Take out one variable</h3>
            <p class="lead-in">This is the loop from Figure 01 of the book, written in Python. The buy signal is on and will stay on for several more price updates. Remove the <Term k="vithe">position</Term> from the decision function and see what the system does.</p>
            <div class="b01-doi">
              <div>
                <pre class="b01-ma" tabIndex={0} aria-label="Python code of the loop">{'while market_is_open():\n    price = get_data()\n    order = decide(price'}{quen ? <s>{', position'}</s> : <>, <b>position</b></>}{')\n    if order:\n        fill = place(order)\n        position = update(position, fill)'}{'\n    '}<i>{'# no order or no fill:'}</i>{'\n    '}<i>{'# go back for a new price'}</i></pre>
                <Switch label="Hide the position from the decision" note={quen ? 'The system doesn’t know what it holds.' : 'The system knows what it holds.'} checked={quen} onChange={rut} />
              </div>
              <NhatKy label="System log over eight price updates" cot={['Second', 'Price', 'Action', 'Held']}
                dong={vongLap(quen).map((v) => ({ id: v.giay, o: [num(v.giay), num(v.gia, 1), v.lam, num(v.giu)] }))} />
            </div>
            {play?.daRut
              ? (
                <div class="verdict">
                  <p>{quen ? <><b>In six seconds the system bought four contracts and used up all your money.</b> You have 100 million VND, and each contract ties up 25 million of <Term k="kyquy">margin</Term>. It followed the rule to the letter. It just didn’t know it had already bought.</> : <><b>The position is back.</b> The system buys once and stops, because at the next decision it knows it already holds 1 contract.</>}</p>
                  <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
                </div>
              ) : <p class="hint">Flip the switch to open the explanation.</p>}
          </section>
        )}
      </div>
      <p class="fine">{!xong ? 'All prices here are simulated. You’ll see the full assumptions once you’ve played.' : <>All prices here are simulated. The lesson assumes that rule A correctly calls a rise of 1.6 points, half of which is gone after only 15 seconds, while after rule B’s signal the price falls by 0.5 points. This day was picked because it is misleading. Averaged over many days, trading by hand loses {num(-trungBinh('mot', TAY, 28), 1)} points a day with rule A and {num(-trungBinh('hai', TAY, 28), 1)} with rule B. Only about one day in 6 does A lose more than B. The 0.5-point fee is a round number. Lesson 32 works out the real cost.</>}</p>
      {!unlocked && <p class="fine">{!du ? 'Run both rules to move on.' : !xong ? 'Find both points on the slider to open the last part.' : 'One more switch to flip before the explanation.'}</p>}
    </>
  );
}

const SAY = { mot: 'rule A', hai: 'rule B', 'ca-hai': 'either rule would do', khong: 'neither rule' };

export default function Bai01() {
  const bang = useMemo(() => ['mot', 'hai'].map((q) => ({ q, ...TAY_KQ[q] })), []);
  return (
    <LessonShell id={1}
      intro={
        <div class="prose">
          <p>You have 100 million <Term k="vnd">VND</Term> and two rules for trading <Term k="vn30">VN30</Term> <Term k="hopdongtuonglai">futures</Term>. Yesterday you watched the screen and traded both by hand. Each rule gave 40 buy <Term k="tinhieu">signals</Term>, and each time the plan was to buy, hold for ten minutes and sell. For each rule you only managed to <Term k="datlenh">place an order</Term> on 28 signals, and it always took about 30 seconds from seeing the signal to getting <Term k="khoplenh">filled</Term>. By the end of the day, both rules had lost money.</p>
          <div class="board small">
            <table class="quote">
              <thead><tr><th scope="col">Rule</th><th scope="col">Price by the time you bought</th><th scope="col">Day’s result, VND</th></tr></thead>
              <tbody>{bang.map((b) => <tr key={b.q}><th scope="row">{TEN[b.q]}</th><td>{num(Math.abs(b.giaTre), 1)} points {b.giaTre > 0 ? 'higher' : 'lower'}</td><td class="down">{tien(b.tien)}</td></tr>)}</tbody>
            </table>
          </div>
          <p>Each <Term k="diem">point</Term> is worth 100,000 VND per contract. You have just written a program that places orders for you, but this week there is only time to code one of the rules.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Which rule do you hand to the computer?',
        options: [
          { id: 'mot', text: 'Rule A, even though it lost more yesterday' },
          { id: 'hai', text: 'Rule B, because it lost less and bought at better prices' },
          { id: 'ca-hai', text: 'Either one. A fast computer will improve both' },
          { id: 'khong', text: 'Neither. If they lose by hand, they’ll lose on a computer too' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <BanChay {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 'mot' && 'You handed over rule A, and the computer turned its loss into a profit. '}
            {g === 'hai' && 'You handed over rule B because it lost less, and the computer made it lose more. '}
            {g === 'ca-hai' && 'You expected both rules to improve, but speed only helped one of them. '}
            {g === 'khong' && 'You handed over neither, so you missed rule A’s profit. The two losses looked alike but had different causes. '}
            If buying late means paying more, the signal was right and you were slow. If buying late gets you a cheaper price, the market is moving against the signal. Put a poor strategy into a good system and all you get is automatic losses (<Page n="4" />).
          </p>
          <p>Three terms are easy to mix up (<Page n="2" />). A <Term k="thuattoan">trading algorithm</Term> is the set of rules: what to buy or sell, when, at what price and how much. Algorithmic trading is letting a computer trade by those rules on its own. The system is everything around them, and it runs in a loop (<Page n="3" />): the position you just opened feeds into the next decision.</p>
          <p>The book estimates that a computer finishes the whole loop in 2.5 seconds if orders fill without delay, while doing it by hand can take over 30 seconds (<Page n="4" />). Because it treats every trade the same way, a few hundred trades will show you whether the rule is any good. Trade by hand, and the result also includes the days you were tired.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>This is where your own desk begins. Open your <a href="#/ban">desk log</a> to give it a name. You’ll choose its algorithm in lesson 12.</p>
          <HienNay k="nhip-du-lieu" />
        </>
      }
    />
  );
}
