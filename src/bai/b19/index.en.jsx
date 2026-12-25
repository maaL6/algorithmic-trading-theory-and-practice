import { useMemo, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { DataAge, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { Bars, NhatKy } from '../../ui/hinh.jsx';
import { money, num, pct, signedPct } from '../../core/format.js';
import { giua, useTien } from '../../core/nhip.js';
import { cacKy, canMua, dapAn, DAY, DIEU_KIEN, G_MAU, ketQua, LUC, MA, PE_BQ, phanDaVao, QUY, SO_HD, SO_KY, theoThiTruong, tomTat, VON } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b19.css';

const mau = (x) => (x > 0.0005 ? 'up' : x < -0.0005 ? 'down' : 'tc');
const trieu = (x) => money(Math.round((x * VON) / 1e5) * 1e5);
const laiLo = (x) => `${x < 0 ? 'a loss' : 'a gain'} of ${trieu(Math.abs(x))}`;
const lyDo = (id) => DIEU_KIEN.find((k) => k.id === id).loai;
const soLe = (x) => num(x, x % 1 ? 1 : 0);
const TERM_DK = { fol: 'roomngoai', pe: 'pe', von: 'freefloat', thang: 'niemyet' };
const ke = (a) => (a.length < 3 ? a.join(' and ') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);

function Quy({ guess, play, keep, unlock, unlocked, read }) {
  const { dau = {}, nop, lan = [], g = G_MAU, ho, xemHo } = play ?? {};
  return (
    <>
      <div class="lead">
        <h2>Work out what the fund has to buy, then pick your moment</h2>
        <p>Here are the index rules and the numbers for six made-up <Term k="cophieu">stocks</Term>. Three are already in the index. The other three are waiting to get in.</p>
      </div>
      <LocMa dau={dau} nop={nop} keep={keep} />
      {nop && <ChonLuc guess={guess} lan={lan} g={g} keep={keep} />}
      {lan.length >= 2 && <Hedge ho={ho} xemHo={xemHo ?? ho} keep={keep} unlock={unlock} unlocked={unlocked} read={read} />}
      <p class="fine">The rules come from the 2022 VNDiamond index as printed in the book (<Page n="57" />). We left out the two that apply to the index as a whole: at least 10 stocks, and at most 40% in any one industry. The six stocks, the size of the fund, the price path and the odds are all assumptions made for teaching. None of them was measured in the market.</p>
    </>
  );
}

function LocMa({ dau, nop, keep }) {
  const [id, setId] = useState(MA.find((m) => !dau[m.id])?.id ?? MA[0].id);
  const m = MA.find((x) => x.id === id), con = MA.filter((x) => !dau[x.id]).length;
  const dong = (v) => {
    const moi = { ...dau, [id]: v };
    keep({ dau: moi });
    const sau = MA.find((x) => !moi[x.id]);
    if (sau) setId(sau.id);
  };
  const dungHet = MA.filter((x) => dau[x.id] === dapAn(x)).length, them = MA.filter((x) => !x.cu && dau[x.id] === 'dat');
  return (
    <div class="board">
      <div class="board-head"><h3>Task 1: screen six stocks</h3><span>Average P/E this period: {PE_BQ}</span></div>
      <Segments label="Stock" value={id} onChange={setId} options={MA.map((x) => ({ v: x.id, ten: x.ten }))} />
      <p><b>{m.ten}</b> {m.cu ? 'has been in the index since the last review' : 'is new and not in the index yet'}. {dau[id] === 'dat' ? 'You passed it.' : dau[id] ? `You rejected it because ${lyDo(dau[id])}.` : 'You haven’t judged it yet.'}</p>
      <table class="b19-bang">
        <caption class="sr">Index rules and the numbers for {m.ten}</caption>
        <thead><tr><th scope="col">Condition</th><th scope="col">In the index</th><th scope="col">New stock</th><th scope="col">{m.ten}</th></tr></thead>
        <tbody>
          {DIEU_KIEN.map((k) => (
            <tr key={k.id}>
              <th scope="row">{TERM_DK[k.id] ? <Term k={TERM_DK[k.id]}>{k.ten}</Term> : k.ten}<small>{k.donVi}</small></th>
              <td>{k.chu(num(k.cu))}</td>
              <td>{k.moi === null ? 'not in the book' : k.chu(num(k.moi))}</td>
              <td><button type="button" class="b19-o" disabled={nop} aria-pressed={dau[id] === k.id} aria-label={`Reject ${m.ten} because ${k.loai}: ${soLe(m.so[k.id])} ${k.donVi}`} onClick={() => dong(k.id)}>{soLe(m.so[k.id])}</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      {!nop && <>
        <p class="hint">If a row fails, tap its number in the last column to reject the stock. If every row is fine, use the button below.</p>
        <div class="actions">
          <button type="button" class="btn led" onClick={() => dong('dat')}>{m.ten} meets every condition</button>
          <button type="button" class="btn led solid" disabled={con > 0} onClick={() => keep({ nop: true })}>{con ? `Submit the list (${con} left)` : 'Submit the list'}</button>
        </div>
      </>}
      {nop && <div class="verdict">
        <p><b>You got {dungHet} of {MA.length} stocks right.</b> {them.length === 0 ? 'You didn’t expect any new stock to be added, so you would have bought nothing and missed Ocean.' : them.length === 1 && them[0].id === 'bien' ? 'You got the one that matters most: Ocean is the only stock being added.' : `You expected the fund to add ${ke(them.map((x) => x.ten))}. ${them.some((x) => x.id === 'bien') ? 'It will only buy Ocean. If you buy the rest ahead of time' : 'It won’t buy any of them. If you buy them ahead of time'}, nobody will be there to take them off your hands on rebalancing day.`}</p>
        <ul class="b19-ds">{MA.map((x) => <li key={x.id}><span class="q-mark" aria-hidden="true">{dau[x.id] === dapAn(x) ? '✓' : '✕'}</span><span><b>{x.ten} {dapAn(x) === 'dat' ? (x.cu ? 'stays in' : 'is added') : x.cu ? 'is removed' : 'is not added'}.</b> {dau[x.id] !== dapAn(x) && `You ${dau[x.id] === 'dat' ? 'passed it' : `rejected it because ${lyDo(dau[x.id])}`}. `}{x.y}</span></li>)}</ul>
      </div>}
    </div>
  );
}

function ChonLuc({ guess, lan, g, keep }) {
  const [luc, setLuc] = useState(lan[lan.length - 1] ?? guess);
  const da = lan.includes(luc), k = ketQua(luc, g), l = LUC[luc];
  const duong = useMemo(() => Array.from({ length: 71 }, (_, i) => { const t = -25 + i / 2; return [t, phanDaVao(t, g) * DAY * 100]; }), [g]);
  const cao = (t) => phanDaVao(t, g) * DAY * 100;
  const p = useTien(lan.length, 900), den = p === 1 ? undefined : giua(-25, 10, p); // vừa bấm mua thì giá chạy dần ra
  const mo = lan.length >= 2, tot = Object.keys(LUC).reduce((a, b) => (ketQua(b, g).tb > ketQua(a, g).tb ? b : a));
  return (
    <div class="board b19-viec">
      <div class="board-head"><h3>Task 2: choose when to buy Ocean</h3><span>Simulated prices</span></div>
      <p class="lead-in">The fund holds {num(QUY.quyMo)} billion VND and puts {pct(QUY.tyTrong)} of it into Ocean. That means buying {num(canMua)} billion of a stock that trades only {num(QUY.khop)} billion a day, so the price gets pushed up. You have {money(VON)}. {lan.length === 0 && 'The moment you guessed is already selected.'}</p>
      <div class="controls"><Segments label="When to buy" value={luc} onChange={setLuc} options={Object.entries(LUC).map(([v, x]) => ({ v, ten: x.ten }))} /></div>
      <div class="actions"><button type="button" class={`btn led ${da ? '' : 'solid'}`} disabled={da} onClick={() => keep({ lan: [...lan, luc] })}>{da ? 'You’ve run this one' : `Buy ${l.khi}`}</button>
        {da && !mo && <span class="hint">Pick another moment and run it to compare.</span>}</div>
      {da && <>
        <div class="stats">
          <Stat label="Chance it’s the right stock" value={pct(l.chac)} note={`buying ${l.khi}`} />
          <Stat label="If you’re right" value={signedPct(k.dung, 1)} tone={mau(k.dung)} note={trieu(k.dung)} />
          <Stat label="If you’re wrong" value={l.chac < 1 ? signedPct(k.sai, 1) : 'can’t happen'} tone={l.chac < 1 ? 'down' : ''} note={l.chac < 1 ? trieu(k.sai) : 'the list is already out'} />
          <Stat label="Average over many tries" value={signedPct(k.tb, 1)} tone={mau(k.tb)} note={`${trieu(k.tb)}, after taxes and fees`} />
        </div>
        <figure class="solo">
          <figcaption>How far Ocean’s price is above where it started, leaving out the ups and downs of the whole market. The yellow dot is where you buy, and the other dot is where you sell. The official list comes out with 10 days to go.</figcaption>
          <LineChart height={250} label={`The price climbs to ${pct(DAY, 1)} above the start on the day the fund buys, then falls back. You buy when it is up ${num(cao(l.mua), 1)}% and sell when it is up ${num(cao(l.ban), 1)}%.`}
            series={[{ id: 'g', name: 'above the start', tone: 'white', points: duong, end: false }]}
            dots={[{ x: l.mua, y: cao(l.mua), tone: 'tc', big: true }, { x: l.ban, y: cao(l.ban), tone: mau(k.dung), big: true }].filter((d) => den === undefined || d.x <= den)} den={den}
            marks={[{ x: -16, label: 'reports' }, { x: 0, label: 'fund buys' }]} tipX={(t) => <em>{t < 0 ? `${num(-t, 0)} days to go` : t > 0 ? `${num(t, 0)} days after` : 'The fund buys'}</em>}
            x={{ min: -25, max: 10, ticks: [-25, -10, 0, 10], fmt: (v) => num(v), label: 'Trading days from the day the fund buys' }}
            y={{ min: 0, max: 6, ticks: [0, 2, 4, 6], fmt: (v) => `${num(v)}%`, tip: (v) => `+${num(v, 1)}%` }} />
        </figure>
      </>}
      {mo && <div class="verdict">
        <p>You guessed that the best time to buy was <b>{LUC[guess].ten.toLowerCase()}</b>. That averages {signedPct(ketQua(guess).tb, 1)} per rebalance. The longer you wait, the surer you are of the stock, but the more of the rise has already happened.</p>
        <div class="b19-cot"><Bars label="Average profit per rebalance, by when you buy" fmt={(v) => signedPct(v, 1)} rows={Object.entries(LUC).map(([v, x]) => { const t = ketQua(v, g).tb; return { id: v, ten: x.ten, v: t, tone: mau(t), note: `${pct(x.chac)} sure` }; })} /></div>
        <Slider label="How much of the rise is already in the price once the reports are out" min={0.1} max={0.9} step={0.05} value={g} fmt={(v) => pct(v)} onInput={(v) => keep({ g: v })} />
        <p class="hint">The {pct(G_MAU)} we started with is an assumption. {tot === 'som' ? 'At this setting, buying early still wins. Drag it all the way down to see what happens when few people act on the reports.' : 'When few people act on the reports, the price is still low after they come out, so waiting until you’re surer beats buying early.'}</p>
      </div>}
    </div>
  );
}

function Hedge({ ho, xemHo, keep, unlock, unlocked, read }) {
  const K = useMemo(() => { const a = cacKy(); return { co: tomTat(a.map((x) => x.ho)), khong: tomTat(a.map((x) => x.tran)) }; }, []);
  const chon = (v) => { keep({ ho: v, xemHo: v }); unlock(); };
  const co = xemHo === 'co', giam = theoThiTruong(-0.08, co), cua = theoThiTruong(-0.08, ho === 'co');
  return (
    <div class="board b19-viec">
      <div class="board-head"><h3>Task 3: hold for 25 days, hedged or not?</h3><span>Simulated prices</span></div>
      <p class="lead-in">This time you bought early and picked the right stock, but you have to hold {money(VON)} of it for 25 trading days. That is worth the same as {SO_HD} VN30 contracts with the index at 1,700 points. Suppose Ocean moves by exactly the same percentage as the market (a <Term k="beta">beta</Term> of 1). Do you <Term k="phongho">hedge</Term> by <Term k="vitheban">shorting</Term> {SO_HD} contracts? Decide before you know which way the market goes.</p>
      {!ho && <div class="actions"><button type="button" class="btn led solid" onClick={() => chon('khong')}>Buy the stock only</button><button type="button" class="btn led solid" onClick={() => chon('co')}>Buy the stock and short {SO_HD} contracts</button></div>}
      {ho && <>
        <p>Over those 25 days the whole market fell 8%. {ho === 'co' ? 'You had shorted the contracts' : 'You had only bought the stock'}, so you ended up at <b class={mau(cua)}>{signedPct(cua, 1)}</b>, {laiLo(cua)}{ho === 'co' ? '. The contracts made up for the fall in the market.' : ', even though you picked the right stock.'}</p>
        <div class="controls"><Segments label="Compare both ways" value={xemHo} options={[{ v: 'khong', ten: 'Stock only' }, { v: 'co', ten: 'Hedged' }]} onChange={(v) => keep({ xemHo: v })} /></div>
        <div class="stats">
          <Stat label="If the market falls 8%" value={signedPct(giam, 1)} tone={mau(giam)} note={trieu(giam)} />
          <Stat label="If the market rises 8%" value={signedPct(theoThiTruong(0.08, co), 1)} tone="up" note={co ? 'the contracts cancel the market’s rise' : 'you also get the market’s rise'} />
        </div>
        <NhatKy label={`Results over ${SO_KY} rebalances`} cot={['Method', 'Average', 'Losing rebalances', 'Worst']} dong={[['khong', 'Stock only'], ['co', 'Hedged']].map(([v, t]) => ({ id: v, o: [t, signedPct(K[v].tb, 1), `${num(K[v].lo)} of ${SO_KY}`, signedPct(K[v].te, 1)] }))} />
      </>}
      {unlocked && ho && <div class="verdict">
        <p><b>Over {SO_KY} simulated rebalances, hedging cut the number of losses by about 40% and left the average profit almost unchanged.</b> Most of the losses that remain come from picking the wrong stock. The simulated market rises as often as it falls. In a market that keeps rising, the hedge would cost you some of the profit.</p>
        <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
      </div>}
    </div>
  );
}

const DOAN = { som: 'buy right now, using the rules yourself', baocao: 'wait for the brokers’ reports', congbo: 'wait for the official list', cungquy: 'buy on the same day as the fund' };
const KE = { som: 'buying right away', baocao: 'waiting for the brokers’ reports', congbo: 'waiting for the official list', cungquy: 'buying on the same day as the fund' };
export default function Lesson19() {
  return (
    <LessonShell id={19}
      intro={
        <div class="prose">
          <p>An <Term k="etf">ETF</Term> tracks the Gemstone index, which we made up for this lesson. In 25 trading days the fund will <Term k="taicanbang">rebalance</Term>. Whatever stock has just joined the index, the fund has to buy it that day, no matter the price.</p>
          <p>The rules for choosing stocks are printed in the fund’s <Term k="bancaobach">prospectus</Term>. If you apply them yourself today, you’ll name the right stock about 70% of the time, because the numbers can still change before the cutoff date. With 16 days to go, the big brokers publish their forecasts. With 10 days to go, the official list comes out.</p>
          <p>You have 850 million VND. You want to buy before the fund does, then sell on the very day it buys.</p>
        </div>
      }
      slip={{
        title: 'When should you buy to make the most on average?',
        options: [
          { id: 'som', text: 'Right now, using the rules yourself, and accept being wrong 3 times out of 10' },
          { id: 'baocao', text: 'After the brokers’ reports, when you’re 90% sure' },
          { id: 'congbo', text: 'After the official list, when you’re 100% sure' },
          { id: 'cungquy', text: 'On the same day as the fund, to follow the big money, then hold for 10 more days' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <Quy {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>In the simulation, {KE[g]} averages {signedPct(ketQua(g).tb, 1)} per rebalance. {g === 'som' ? 'That’s the best of the four.' : `Buying early averages ${signedPct(ketQua('som').tb, 1)}, even though 3 picks in 10 are wrong.`}</p>
          <p>This is ETF <Term k="frontrunning">front-running</Term>. Index funds have to publish their rebalancing rules, so anyone who follows those rules can tell what a fund will do next. Most US index funds even announce their plans, then trade at the closing price on rebalancing day to keep <Term k="sailechtheodoi">tracking error</Term> small. The book says investors who get in ahead of them make about $4 billion a year (<Page n="56" />).</p>
          <p>The list is easy to get wrong, because existing members and new stocks face different limits. You also have to beat the big brokers, who make the same forecast (<Page n="57" />).</p>
          <p>The book promises large profits “without much risk” (<Page n="57" />). You’ve just seen two risks: picking the wrong stock, and picking the right one after the price has moved (<a href="#/dinh-chinh">errata</a>).</p>
          <p>In a falling market you can be right and still lose, which is why some investors hedge with futures. Each trade lasts only a few weeks, so your money needs other strategies in between, and frequent trading multiplies fees and taxes (<Page n="56" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>This lesson gives you an example of a good hypothesis. It says who is forced to buy, why, and when. If you backtest an idea like this, your data must record the exact day each piece of information was published. Otherwise you’ll run into <Term k="nhintruoc">look-ahead bias</Term>.</p>
          <DataAge chuDe="How full a stock’s foreign room must be to stay in VNDiamond" book="In 2022, a stock already in VNDiamond had to have at least 80% of its foreign room filled" page="57"
            now={<>The minimum is now 65%. HOSE published a full new set of index rules on 29 September 2026. VNDiamond is reviewed in April and October, and the list comes out two weeks before it takes effect (<a href="https://acbs.com.vn/acbsmedia/2026/10/HOSE_Cap-nhat-thay-doi-quy-tac-chi-so.pdf" target="_blank" rel="noreferrer">ACBS, 13 October 2026, in Vietnamese</a>). We couldn’t find the new values of the other limits, so don’t use the numbers in this lesson for real trades.</>}
            source="Thoi bao Tai chinh Viet Nam, 6 October 2026" href="https://thoibaotaichinhvietnam.vn/danh-muc-chi-so-vndiamond-quy-iv-co-the-giam-con-17-co-phieu-204925.html" seen="23 Dec 2026" />
        </>
      }
    />
  );
}
