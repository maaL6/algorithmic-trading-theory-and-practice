import { useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { Bars } from '../../ui/hinh.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { num, signed } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { banDuocTu, DICH, HAN_CS, motNam, NGAY, NGAY_NGAN, NHAT, PHI, PHI_NAY, PHIEU, tong, TT, tuan } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b10.css';

const TEN = { cs: 'in stocks', ps: 'in derivatives', bo: 'turned away' };
const SAY = { 'ca-ba': 'all three in derivatives', ab: 'A and B in derivatives, C in stocks', b: 'B in derivatives, C in stocks, A turned away', 'a-cs': 'A and C in stocks, B in derivatives' };
const tone = (x) => (x > 0.05 ? 'up' : x < -0.05 ? 'down' : 'tc');
const trieu = (x, d = 1) => `${signed(x, d)} million`;
const buoi = (i) => `${NGAY[i >> 1]} ${i % 2 ? 'afternoon' : 'morning'}`;
const giong = (a, b) => ['a', 'b', 'c'].every((k) => a[k] === b[k]);
const vong = (n) => `${num(n)} round ${n === 1 ? 'trip' : 'trips'}`;

const ViSao = (id, cho, k) => {
  if (k.vi === 'khong-nhan') return 'turned away';
  if (k.vi === 'khong-chon-duoc') return 'can’t run here';
  return `${vong(k.vong)} ${TEN[cho]}`;
};

function XepCho({ guess, play, keep }) {
  const xep = play?.xep ?? PHIEU[guess], lan = play?.lan ?? [];
  const nay = lan.at(-1), chay = nay && giong(nay, xep) ? nay : null;
  const t = chay ? tong(chay) : 0, p = useTien(nay && `${nay.a}/${nay.b}/${nay.c}`, 900); // vừa bấm chạy thì ba cột mọc dần
  return (
    <div class="board">
      <div class="board-head"><h3>Each algorithm gets 100 million VND</h3><span>Simulated algorithms, <Term k="truotgia">slippage</Term> not included</span></div>
      <div class="b10-xep">
        {TT.map((x) => <Segments key={x.id} label={`${x.ten}, ${x.lam}`} value={xep[x.id]} onChange={(v) => keep({ xep: { ...xep, [x.id]: v } })} options={['cs', 'ps', 'bo'].map((v) => ({ v, ten: { cs: 'Stocks', ps: 'Derivatives', bo: 'Turn away' }[v] }))} />)}
      </div>
      <div class="controls"><button type="button" class={`btn led ${chay ? '' : 'solid'}`} disabled={!!chay} onClick={() => keep({ xep, lan: [...lan.filter((l) => !giong(l, xep)), xep] })}>{chay ? 'Move an algorithm to run it again' : 'Run one year'}</button></div>
      {chay && (
        <div class="verdict">
          <Bars tien={p} label="Profit or loss of each algorithm after one year, in million VND" fmt={(v) => trieu(v)} rows={TT.map((x) => { const k = motNam(x.id, chay[x.id]); return { id: x.id, ten: x.ten, v: k.con, tone: tone(k.con), note: ViSao(x.id, chay[x.id], k) }; })} />
          <p class="hint">{TT.map((x) => [x, motNam(x.id, chay[x.id])]).filter(([, k]) => k.vong).map(([x, k]) => `${x.id.toUpperCase()} makes ${num(k.gop, 1)} million VND before costs and pays ${num(k.phi, 1)} million in taxes and fees${k.vi === 'cho-hang' ? `. Because it has to wait for the shares, it only manages ${vong(HAN_CS)}` : ''}.`).join(' ')}{chay.c === 'ps' && ' C has nothing to buy. A VN30 contract is the whole basket, so it can’t pick single companies.'}</p>
          <p class="b10-tong"><b>With {giong(chay, PHIEU[guess]) ? 'the setup you chose' : 'this setup'}, the desk {t < 0 ? 'loses' : 'makes'} {num(Math.abs(t), 1)} million VND.</b> {NHAT - t > 0.05 ? `The best setup beats it by ${num(NHAT - t, 1)} million.` : 'No other setup does better.'}{chay.a === 'ps' && ` A makes only ${num(TT[0].lai, 2)}% per round trip and pays ${num(PHI.ps, 2)}% in taxes and fees.`}</p>
        </div>
      )}
    </div>
  );
}

function TuanThu({ play, keep }) {
  const ban = play?.ban ?? [], hut = play?.hut ?? null, quay = play?.quay ?? 0;
  const w = tuan(ban), cuoi = ban.at(-1) ?? 0;
  const bam = (i) => (i >= w.tu ? keep({ ban: [...ban, i], hut: null }) : keep({ hut: i }));
  const loi = hut !== null ? `Your sell order on ${buoi(hut)} was rejected. The shares you bought on ${NGAY[w.muaNgay]} haven’t arrived yet.`
    : !ban.length ? 'You have just bought on Monday morning. Click the half-day when you want to sell.'
      : w.het ? `The week is over and you completed ${vong(w.vong)}. ${w.vong < 2 ? 'Selling earlier would have given you 2.' : 'That is the most a week allows.'}` : `Sold on ${buoi(cuoi)} and bought back right away. Click again to sell once more.`;
  return (
    <div class="board b10-cach">
      <div class="board-head"><h3>Try a week yourself: how many round trips fit?</h3><span>Taxes and fees from the book, on 100 million VND</span></div>
      <div class="two">
        <section>
          <h3>Stocks</h3>
          <div class="b10-tuan" role="group" aria-label="Ten half-days in the week, click one to place a sell order">
            {NGAY.map((d, i) => <span key={d} class="b10-ngay">{NGAY_NGAN[i]}</span>)}
            {[0, 1].flatMap((b) => NGAY.map((_, d) => {
              const i = d * 2 + b, daBan = ban.includes(i), mua = i === 0, qua = i <= cuoi;
              const chu = mua ? 'buy' : daBan ? (banDuocTu(d) > 9 ? 'sell' : 'sell, buy') : i === hut ? 'rejected' : b ? 'afternoon' : 'morning';
              return <button key={i} type="button" class={`b10-o ${daBan || mua ? 'xong' : ''} ${i === hut ? 'hut' : ''}`} disabled={qua || (w.het && !daBan)} aria-label={`Sell on ${buoi(i)}${daBan ? ', sold' : ''}`} onClick={() => bam(i)}>{chu}</button>;
            }))}
          </div>
          <p class="hint" aria-live="polite">{loi}</p>
          <div class="stats b10-hai"><Stat label="Round trips" value={num(w.vong)} /><Stat label="Taxes and fees" value={`${num(w.vong * PHI.cs, 2)} million`} note={`${num(PHI.cs, 2)}% per round trip`} /></div>
          {(ban.length > 0) && <button type="button" class="btn led" onClick={() => keep({ ban: [], hut: null })}>Start the week over</button>}
        </section>
        <section class="b10-ps">
          <h3>Futures contracts</h3>
          <p>You can open and close on Monday morning alone, as many times as you like.</p>
          <button type="button" class="btn led solid" disabled={quay >= 10} onClick={() => keep({ quay: quay + 1 })}>Make a round trip</button>
          <p class="hint" aria-live="polite">{quay < 3 ? `Make ${3 - quay} more, then look at the taxes and fees.` : `${num(quay)} round trips cost ${num(quay * PHI.ps, 2)} million VND. By the third one you had already paid more than for a round trip in stocks.`}{quay >= 10 && ' Ten is enough to make the point.'}</p>
          <div class="stats b10-hai"><Stat label="Round trips" value={num(quay)} /><Stat label="Taxes and fees" value={`${num(quay * PHI.ps, 2)} million`} note={`${num(PHI.ps, 2)}% per round trip`} /></div>
        </section>
      </div>
      {ban.length > 0 && quay >= 3 && <p class="lead-in">In stocks, even if you buy back the moment you sell, a round trip takes two sessions. With 250 sessions in a year, the same money can make at most {vong(HAN_CS)}. A needs 500, so stocks are no place for it.</p>}
    </div>
  );
}

function CuuA({ play, keep, unlock, unlocked, read }) {
  const v = play?.v ?? 500, l = play?.l ?? 0.08, cuu = play?.cuu ?? false;
  const [vv, setV] = useState(v), [ll, setL] = useState(l);
  const ref = useRef(null);
  const k = motNam('a', 'ps', { vong: vv, lai: ll }), duong = (x) => [[0, 0], [1000, 1000 * (x - PHI.ps)]];
  const tha = (p) => { const n = { v: vv, l: ll, ...p }, dat = n.v * (n.l - PHI.ps) >= DICH - 1e-9; keep({ ...n, cuu: cuu || dat }); if (dat) { unlock(); setTimeout(() => ref.current?.focus({ preventScroll: true }), 0); } };
  const am = ll <= PHI.ps + 1e-9;
  return (
    <div class="board b10-cach">
      <div class="board-head"><h3>Rescue algorithm A in derivatives</h3><span>Simulation, 100 million VND of margin</span></div>
      <p class="lead-in">A’s author pleads with you: “Just let it trade more and it’ll make money.” Use the two sliders to find a way for A to keep at least {DICH} million VND a year after taxes and fees.</p>
      <div class="two">
        <div class="b10-keo">
          <Slider label="Round trips a year" value={vv} min={50} max={1000} step={50} fmt={(x) => num(x)} onInput={setV} onChange={(x) => tha({ v: x })} />
          <Slider label="Profit per round trip, before costs" value={ll} min={0.04} max={0.3} step={0.01} fmt={(x) => `${num(x, 2)}%`} onInput={setL} onChange={(x) => tha({ l: x })} />
          <div class="stats b10-hai">
            <Stat label="Taxes and fees" value={`${num(k.phi, 0)} million`} note={`${num(vv)} × ${num(PHI.ps, 2)}%`} />
            <Stat label="What is left" value={trieu(k.con, 0)} tone={tone(k.con)} note={`${num(k.gop, 0)} million before costs`} />
          </div>
        </div>
        <figure>
          <figcaption>Profit or loss after one year, in million VND, by number of round trips. The faint line is A’s original {num(TT[0].lai, 2)}% per round trip. The yellow line is break-even.</figcaption>
          <LineChart height={250} label={`At ${num(ll, 2)}% per round trip before costs, the yearly result ${am ? 'never gets above break-even' : 'grows with the number of round trips'}.`}
            series={[{ id: 'goc', ghost: true, points: duong(0.08) }, { id: 'nay', name: `${num(ll, 2)}% per round trip`, tone: tone(ll - PHI.ps ? (ll - PHI.ps) * 100 : 0), points: duong(ll), end: false }]}
            dots={[{ x: vv, y: k.con, tone: tone(k.con), big: true }]} tipX={(x) => <em>{vong(x)}</em>}
            x={{ min: 0, max: 1000, ticks: [0, 250, 500, 750, 1000], fmt: (x) => num(x), label: 'Round trips a year' }}
            y={{ min: -90, max: 190, ticks: [-60, 0, 60, 120, 180], fmt: (x) => num(x), tip: (x) => trieu(x, 0) }} refs={[0]} />
        </figure>
      </div>
      <div class="verdict" tabIndex={-1} ref={ref}>
        {!cuu
          ? <p>{am ? (ll < PHI.ps - 1e-9 ? `A is losing ${num(PHI.ps - ll, 2)}% on every round trip, so the more it trades, the more it loses.` : 'Each round trip just covers its own cost, so A makes nothing however often it trades.') : `Each round trip now makes ${num(ll - PHI.ps, 2)}% after costs. You are still ${num(DICH - k.con, 0)} million VND short.`}</p>
          : <p><b>A survives only when each round trip earns more than 0.12% before costs.</b> Trading more multiplies the result of one round trip. It can’t turn a loss into a profit. A’s author has to find more profit per trade, or give up on A.</p>}
        {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>}
      </div>
    </div>
  );
}

function BanGiao(p) {
  const { play } = p;
  const da1 = (play?.lan ?? []).length > 0, da2 = da1 && ((play?.ban ?? []).length > 0 && (play?.quay ?? 0) >= 3 || play?.cuu);
  return (
    <>
      <div class="lead"><h2>Try out your setup</h2><p>The three algorithms are placed the way you chose. Run them for a year, then move them around and look for the setup that makes the most.</p></div>
      <XepCho {...p} />
      {da1 && <TuanThu {...p} />}
      {da2 && <CuuA {...p} />}
      <p class="fine">Every percentage here is measured on the money you put in, which is the price of the shares or the margin for the futures. Profits are not reinvested.</p>
      {!p.unlocked && <p class="fine">{!da1 ? 'Press “Run one year” to reach the next part.' : !da2 ? 'Sell your shares at least once and make three round trips in futures to reach the next part.' : 'Rescue A to open the explanation.'}</p>}
    </>
  );
}

const nay = Object.fromEntries([['a', 'ps'], ['b', 'ps'], ['c', 'cs']].map(([id, cho]) => [id, motNam(id, cho, { phi: PHI_NAY[cho] }).con]));
export default function Lesson10() {
  return (
    <LessonShell id={10}
      intro={
        <div class="prose">
          <p>Three <Term k="thuattoan">algorithms</Term> want a place on your desk. Each one gets 100 million VND and a single market. In <Term k="coso">stocks</Term>, a <Term k="vonggiaodich">round trip</Term> costs 0.35% in taxes and fees. In VN30 <Term k="hopdongtuonglai">futures</Term>, it costs 0.12% of the <Term k="kyquy">margin</Term> you put up.</p>
          <div class="board small">
            <table class="quote">
              <thead><tr><th scope="col">Algorithm</th><th scope="col">Round trips a year</th><th scope="col">Profit per round trip, before costs</th></tr></thead>
              <tbody>{TT.map((t) => <tr key={t.id}><th scope="row">{t.id.toUpperCase()}</th><td>{num(t.vong)}</td><td class="up">{num(t.lai, 2)}%</td></tr>)}</tbody>
            </table>
          </div>
          <p>A picks up small moves within the day. B follows price trends. C reads <Term k="baocaotaichinh">financial statements</Term> to pick companies.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Derivatives cost only about a third as much. Where does each algorithm go?',
        options: [
          { id: 'ca-ba', text: 'All three in derivatives, because it’s cheap' },
          { id: 'ab', text: 'A and B in derivatives, C in stocks' },
          { id: 'b', text: 'B in derivatives, C in stocks, turn A away' },
          { id: 'a-cs', text: 'A and C in stocks, B in derivatives' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <BanGiao {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 'b' && 'You chose the best setup, which makes 27.6 million VND. '}
            {g === 'ca-ba' && 'Each round trip was cheap, yet the desk lost 7 million VND. The best setup makes 27.6 million. '}
            {g === 'ab' && 'You placed B and C well and only missed on A, so the desk made 7.6 million VND instead of 27.6 million. '}
            {g === 'a-cs' && 'You sent A to stocks, where it pays more and has to wait for its shares, so the desk lost 6.2 million VND. '}
            What you pay in a year is the cost of one round trip times the number of round trips. Derivatives have no daily limit on trades, so in the long run frequent traders may pay more there (<Page n="31" />).
          </p>
          <p>Time is the main reason algorithms favor derivatives. Shares can only be sold after <Term k="t15">T+1.5</Term> (<Page n="30" />). The data is simpler too, mostly price and volume, while C has to collect the statements of every company (<Page n="30–31" />). The book estimates that 98% of systems in Vietnam run on derivatives (<Page n="30" />). Its authors work in both markets, because <Term k="phantichcoban">fundamental analysis</Term> has proved valuable and because combining the two makes <Term k="trunglap">market-neutral</Term> strategies possible (<Page n="32" />).</p>
          <p>The book prints 0.35% next to 0.12% (<Page n="31" />) without saying that they are percentages of different things. The first is a share of the stock’s value. The second only works out as a share of the margin. Measured on the contract value, derivatives cost about 0.025%. See the <a href="#/dinh-chinh">errata</a>.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Your desk will trade VN30 futures. Keep three things in mind for step 4: costs multiply with every round trip, you can get in and out on the same day, and your data is mostly price and volume.</p>
          <p>This lesson used the book’s fees. With today’s fees, shown below, that is {num(PHI_NAY.cs, 2)}% for stocks and {num(PHI_NAY.ps, 2)}% of the margin for derivatives. A would lose {num(-nay.a, 0)} million VND, B would still make {num(nay.b, 0)} million and C {num(nay.c, 1)} million. The best setup stays the same.</p>
          <HienNay k="tong-phi-co-phieu-mot-vong" />
          <HienNay k="tong-phi-phai-sinh-mot-vong" />
          <HienNay k="chu-ky-thanh-toan" />
        </>
      }
    />
  );
}
