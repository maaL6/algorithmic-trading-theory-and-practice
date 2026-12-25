import { useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { useWidth } from '../../core/app.jsx';
import { num } from '../../core/format.js';
import { em, giua, useTien } from '../../core/nhip.js';
import { cho } from './canh.js';
import { BANG, banKhop, biChe, catLoBat, doTruot, GIA_DINH, gop, LENH, lechXa, saiSo, SO_BAN, SO_LENH, TRUOT } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b48.css';

const g1 = (x) => num(x, 1), s2 = (x) => num(x, 2);
const TAB = [{ v: 1, ten: 'Real matches' }, { v: 2, ten: 'Aggregation' }, { v: 3, ten: 'Your fills' }];
const DUNG = {
  'bi-che': 'You guessed right. The order was filled, and your price data left it out.',
  'ghi-sai': 'Your broker had it right. The gap is in the price data you received.',
  'dong-ho': 'The clocks are fine. This match falls inside the two seconds covered by the 11:29:58 line.',
  'thao-tung': 'Nobody had to manipulate anything. Prices go up and back down within two seconds every day.',
};

const NhanDuoc = () => (
  <div class="b48-nhan"><span>What your system received</span><p><b>11:29:58</b><b>{g1(1082)}</b><b>820 contracts</b></p></div>
);

function BangThat({ guess, dong, keep }) {
  const [sai, setSai] = useState(null), xong = BANG.find((d) => d.id === dong)?.gia === LENH;
  const bam = (id) => { if (xong) return; const d = BANG.find((x) => x.id === id); if (d.gia === LENH) { setSai(null); keep({ dong: id }); } else setSai(d); };
  return (
    <>
      <p class="lead-in">The exchange keeps a record of every single match in those two seconds. Outsiders don’t normally get to see it, but here you can. <b>Which line includes your sell order?</b></p>
      <NhanDuoc />
      <NhatKy label="The ten real matches in those two seconds" cot={['Time', 'Price', 'Contracts']} picked={xong ? [dong] : sai ? [sai.id] : []} onPick={bam}
        dong={BANG.map((d) => ({ id: d.id, o: [d.gio, g1(d.gia), num(d.kl)] }))} />
      {!xong ? <p class="hint" aria-live="polite">{sai ? <><b>Not this one.</b> This line was matched at {g1(sai.gia)}, below your price. A <Term k="lenhlo">limit order</Term> to sell at {g1(LENH)} only fills at {g1(LENH)} or higher.</> : <>You had an order to sell 5 contracts at {g1(LENH)}, and your broker says all 5 were filled. The ten lines come from Table 05 of the book (<Page n="180" />). Your 5-contract order was added for this lesson.</>}</p> : (
        <div class="verdict" aria-live="polite">
          <p><b>That’s the one: 200 contracts changed hands at {g1(LENH)}, and 5 of them were yours.</b> {DUNG[guess]}</p>
          <p>Add up the ten volumes and you get exactly 820, so your data didn’t lose a single contract. What it lost is the prices. Out of ten matches, it kept only the price of the last one.</p>
          <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ mo: 2 })}>See what the backtest misses</button></div>
        </div>
      )}
    </>
  );
}

function HinhGop({ w, g, c }) {
  const [ref, wd] = useWidth(), W = Math.max(wd, 260), H = 280, m = { l: 62, r: 14, t: 14, b: 38 };
  const x = (t) => m.l + (t / 2) * (W - m.l - m.r), y = (v) => m.t + ((1082.75 - v) / 1.5) * (H - m.t - m.b);
  // Đổi cửa sổ gộp thì từng lần khớp trượt từ dòng cũ sang dòng mới của nó.
  const p = em(useTien(w, 700)), luot = useRef({ w, tu: w });
  if (luot.current.w !== w) luot.current = { w, tu: luot.current.w };
  const cu = cho[luot.current.tu], d = p === 1 ? gop(w) : cho[w].map((q, i) => ({ t: giua(cu[i].t, q.t, p), gia: giua(cu[i].gia, q.gia, p) })), lay = (ds) => ds.map((q, i) => `${i ? 'L' : 'M'}${x(q.t).toFixed(1)} ${y(q.gia).toFixed(1)}`).join('');
  return (
    <div class="chart" ref={ref}>
      {wd > 0 && (
        <svg width={W} height={H} role="img" aria-label={`Prices over two seconds. Real matches: ${BANG.map((q) => g1(q.gia)).join('; ')}. Left after aggregation: ${d.map((q) => g1(q.gia)).join('; ')}. Limit order to sell at ${g1(g)}, stop-loss at ${g1(c)}.`}>
          {[1081.5, 1082, 1082.5].map((t) => <g key={t}><line class="grid" x1={m.l} x2={W - m.r} y1={y(t)} y2={y(t)} /><text class="tick" x={m.l - 8} y={y(t) + 4} text-anchor="end">{g1(t)}</text></g>)}
          {[0, 1, 2].map((t) => <text key={t} class="tick" x={x(t)} y={H - m.b + 18} text-anchor={['start', 'middle', 'end'][t]}>11:29:{56 + t}</text>)}
          <line class="ref" x1={m.l} x2={W - m.r} y1={y(g)} y2={y(g)} /><line class="ref" x1={m.l} x2={W - m.r} y1={y(c)} y2={y(c)} />
          <text class="mark-label b48-chu" x={m.l + 4} y={y(g) - 6}>Sell {g1(g)}</text><text class="mark-label b48-chu" x={x(1)} y={y(c) + 16} text-anchor="middle">Stop-loss {g1(c)}</text>
          <path class="b48-that" d={lay(BANG)} />{BANG.map((q) => <circle key={q.id} class="b48-cham" cx={x(q.t)} cy={y(q.gia)} r="3.5" />)}
          <path class="line white" d={lay(d)} />{d.map((q, i) => <circle key={i} class="dot white" cx={x(q.t)} cy={y(q.gia)} r="7" />)}
        </svg>
      )}
    </div>
  );
}

function MayGop({ g0, c0, che, w0, hep, keep }) {
  const [g, setG] = useState(g0 ?? 1082), [c, setC] = useState(c0 ?? 1081.9), [w, setW] = useState(w0 ?? 2);
  const d = gop(w), b = biChe(g, c, w);
  const tha = (x) => { const n = { g, c, w, ...x }, q = biChe(n.g, n.c, 2); keep({ g: n.g, c: n.c, ...(n.w === 2 && q.ban && q.cat ? { che: true } : {}) }); };
  const doi = (v) => { setW(v); keep({ w: v, ...(v === 0.25 ? { hep: true } : {}) }); };
  const o = (co) => (co ? 'yes' : 'no');
  return (
    <>
      <p class="lead-in">{!che ? <>Say you hold some contracts and have two orders in place: a limit order to sell high, and a <Term k="catlo">stop-loss</Term> in case the price drops. The <Term k="kiemthu">backtest</Term> only sees the big white dot. <b>Move the two prices until the real market reaches both of your orders, while the backtest says it reached neither.</b></>
        : !hep ? <><b>The backtest missed both orders.</b> It thinks you’re still holding your contracts, when in reality you have already sold them. Would finer data help? <b>Try each setting, down to 0.25 seconds.</b></>
          : <>With 0.25-second lines you get 7 of them, and most of the movement is there. <b>But the highest price is still only {g1(1082.4)}. Your {g1(LENH)} is nowhere to be seen.</b></>}</p>
      {che && <Segments label="Time covered by each line of data" value={w} options={[2, 1, 0.5, 0.25].map((v) => ({ v, ten: `${num(v, v < 0.5 ? 2 : v < 1 ? 1 : 0)} sec` }))} onChange={doi} />}
      <figure class="solo">
        <figcaption>The contract’s price over two seconds. Small dots are the real matches. Big white dots are the lines of data you receive.</figcaption>
        <HinhGop w={w} g={g} c={c} />
      </figure>
      <div class="controls b48-hai">
        <Slider label="Limit order to sell" min={1081.3} max={1082.7} step={0.1} value={g} onInput={(v) => setG(Math.round(v * 10) / 10)} onChange={(v) => tha({ g: Math.round(v * 10) / 10 })} fmt={g1} />
        <Slider label="Stop-loss if the price falls" min={1081.3} max={1082.7} step={0.1} value={c} onInput={(v) => setC(Math.round(v * 10) / 10)} onChange={(v) => tha({ c: Math.round(v * 10) / 10 })} fmt={g1} />
      </div>
      <div class="table-scroll"><table class="quote">
        <thead><tr><th scope="col">Did the price reach it?</th><th scope="col">In reality</th><th scope="col">Backtest</th></tr></thead>
        <tbody>
          <tr><th scope="row">Sell at {g1(g)}</th><td>{o(banKhop(BANG, g))}</td><td class={b.ban ? 'b48-lech' : ''}>{o(banKhop(d, g))}</td></tr>
          <tr><th scope="row">Stop-loss at {g1(c)}</th><td>{o(catLoBat(BANG, c))}</td><td class={b.cat ? 'b48-lech' : ''}>{o(catLoBat(d, c))}</td></tr>
        </tbody>
      </table></div>
      <p class="hint" aria-live="polite">{b.ban && b.cat ? 'The backtest misses both orders.' : b.ban ? (w === 2 ? 'So far the backtest misses the sell order, but not the stop-loss.' : 'The backtest still misses the sell order.') : b.cat ? (w === 2 ? 'So far the backtest misses the stop-loss, but not the sell order.' : 'The backtest still misses the stop-loss.') : w === 2 ? 'The two columns agree, so the backtest isn’t missing anything yet.' : 'At this setting the backtest gets both orders right.'}</p>
      {hep && <div class="verdict">
        <p>Finer data helps a lot, but it still leaves things out. One source is never aggregated: your own fills, each with its exact price and time.</p>
        <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ mo: 3 })}>Use your own fills to fix the backtest</button></div>
      </div>}
    </>
  );
}

// 20 desks measure the same thing, one dot each. The more orders, the tighter the dots.
function HinhTruot({ ns }) {
  const [ref, wd] = useWidth(), W = Math.max(wd, 260), dong = 54, H = 34 + ns.length * dong + 40, m = 16;
  const x = (v) => m + ((v - 0) / 0.6) * (W - 2 * m);
  return (
    <div class="chart" ref={ref}>
      {wd > 0 && (
        <svg width={W} height={H} role="img" aria-label={ns.map((n) => { const a = doTruot(n); return `With ${num(n)} orders, the desks measure between ${s2(Math.min(...a))} and ${s2(Math.max(...a))} points`; }).join('. ')}>
          {[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6].map((t) => <text key={t} class="tick" x={x(t)} y={H - 24} text-anchor={t === 0 ? 'start' : t === 0.6 ? 'end' : 'middle'}>{g1(t)}</text>)}
          <text class="axis" x={W - m} y={H - 4} text-anchor="end">Measured slippage, points</text>
          <line class="mark" x1={x(GIA_DINH)} x2={x(GIA_DINH)} y1={20} y2={H - 40} /><text class="mark-label" x={x(GIA_DINH)} y={13} text-anchor="middle">Assumed</text>
          <line class="ref" x1={x(TRUOT)} x2={x(TRUOT)} y1={20} y2={H - 40} /><text class="mark-label" x={x(TRUOT)} y={13} text-anchor="middle">Real</text>
          {ns.map((n, i) => <g key={n}><text class="mark-label b48-chu" x={W - m} y={34 + i * dong + 8} text-anchor="end">{num(n)} orders</text>{doTruot(n).map((v, j) => <circle key={j} class="b48-ban" cx={x(v)} cy={34 + i * dong + 26 + ((j % 3) - 1) * 6} r="4.5" />)}</g>)}
        </svg>
      )}
    </div>
  );
}

function SoMinh({ n: da, keep, unlock, unlocked, read }) {
  const [chon, setChon] = useState(da.at(-1));
  const doi = (v) => { setChon(v); const moi = da.includes(v) ? da : [...da, v]; keep({ n: moi }); if (moi.length >= 2) unlock(); };
  const ns = SO_LENH.filter((v) => da.includes(v));
  return (
    <>
      <p class="lead-in">Your backtest assumes every <Term k="lenhthitruong">market order</Term> loses {g1(GIA_DINH)} points to <Term k="truotgia">slippage</Term>. Your real fills disagree, but each one is off by a different amount. <b>How many orders do you need before you can correct that number?</b></p>
      <Segments label="Orders collected" value={chon} options={SO_LENH.map((v) => ({ v, ten: num(v) }))} onChange={doi} />
      {ns.length > 0 && <>
        <div class="stats b48-ba">
          <Stat label="Margin of error" value={`±${s2(saiSo(chon))}`} note="points, 95% of the time" />
          <Stat label="Off by over 0.05" value={`${lechXa(chon)}`} note={`of ${SO_BAN} desks`} />
          <Stat label="Real slippage" value={g1(TRUOT)} note="points per order" />
        </div>
        <figure class="solo">
          <figcaption>{SO_BAN} simulated desks all measure the same slippage. Each dot is one desk’s result, and the yellow line is the real figure.</figcaption>
          <HinhTruot ns={ns} />
        </figure>
      </>}
      {!unlocked ? <p class="hint">{ns.length ? 'Pick one more number to compare.' : 'Pick a number to see what the desks measure.'}</p> : (
        <div class="verdict">
          <p><b>30 orders are enough to doubt the {g1(GIA_DINH)}, but not enough to replace it.</b> With 30, all {SO_BAN} desks measure more than {g1(GIA_DINH)}, yet one gets {s2(Math.min(...doTruot(30)))} and another {s2(Math.max(...doTruot(30)))}. With 1,000 orders they all land on nearly the same number.</p>
          <p>Being off by 0.2 points sounds harmless. But if the algorithm places 2,000 orders a year, one contract each, the backtest has left out 2,000 × 0.2 × 100,000 = 40 million VND of costs.</p>
          <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
        </div>
      )}
    </>
  );
}

function Choi({ guess, play = {}, keep, unlock, unlocked, read }) {
  const mo = play.mo ?? 1, [xem, setXem] = useState(null), o = Math.min(xem ?? mo, mo), dau = useRef(null);
  const ghi = (x) => { keep(x); if (x.mo) { setXem(null); setTimeout(() => { dau.current?.focus({ preventScroll: true }); dau.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }, 0); } };
  return (
    <section class="board b48-hoi" ref={dau} tabIndex={-1}>
      <div class="board-head"><h3>{['Two seconds, ten matches', 'What gets lost in aggregation?', 'How many orders are enough?'][o - 1]}</h3><span>Part {o} of 3</span></div>
      {mo > 1 && <Segments label="Go back to" value={o} options={TAB.slice(0, mo)} onChange={setXem} />}
      {o === 1 && <BangThat guess={guess} dong={play.dong} keep={ghi} />}
      {o === 2 && <MayGop g0={play.g} c0={play.c} che={play.che} w0={play.w} hep={play.hep} keep={ghi} />}
      {o === 3 && <SoMinh n={play.n ?? []} keep={ghi} unlock={unlock} unlocked={unlocked} read={read} />}
    </section>
  );
}

const MO = {
  'ghi-sai': 'You suspected the broker, but their record was the correct one.',
  'bi-che': 'You were right: the order was filled, and the price data left it out.',
  'dong-ho': 'You suspected the clocks, but the match falls inside the two seconds covered by the 11:29:58 line.',
  'thao-tung': 'You suspected manipulation, but a 1-point swing within two seconds is perfectly ordinary.',
};
export default function Bai48() {
  return (
    <LessonShell id={48}
      intro={
        <div class="prose">
          <p>It’s 11:30 and the market has just closed for lunch when your partner calls you over. Your broker says the desk’s limit order to sell at {g1(LENH)} points was filled. But nothing in the price data your system received ever got as high as {g1(LENH)}.</p>
          <p>For the two seconds around that fill, all you have is one line: 11:29:58, price {g1(1082)}, volume 820 contracts.</p>
        </div>
      }
      slip={{
        title: 'What do you suspect first?',
        options: [
          { id: 'ghi-sai', text: 'The broker made a mistake, so file a complaint' },
          { id: 'bi-che', text: 'The order was filled, and the price data left it out' },
          { id: 'dong-ho', text: 'The two clocks don’t agree' },
          { id: 'thao-tung', text: 'Someone is manipulating the price' },
        ],
        say: (g) => ({ 'ghi-sai': 'a mistake by the broker', 'bi-che': 'a gap in the price data', 'dong-ho': 'clocks that don’t agree', 'thao-tung': 'price manipulation' })[g],
      }}
      sim={(x) => <Choi {...x} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO[g]} The cause is <Term k="goptick">tick aggregation</Term>: all the matches in a window of about 2 seconds are added up and sent to you as one line (<Page n="179–180" />).</p>
          <p>The book puts the usual error at about 0.3 points when the market is calm and several points when it’s volatile. During a wave of <Term k="callmargin">margin calls</Term> it can reach 30 to 40 points (<Page n="179" />). The data is at its worst just when you need it most.</p>
          <p>Your own fills can make up for what’s missing. But they only cover orders you have placed, so you need to trade often, with several algorithms and different types of order (<Page n="180–181" />).</p>
          <p>The first thing to do with them is measure slippage and correct your backtest. High slippage hurts market orders and helps limit orders. Your fills also show you when the market heats up, because trading can then run at up to 10 times its normal pace (<Page n="181" />).</p>
          <p>When price boards and market data across Vietnam froze during Covid-19, the authors’ system kept running, because it had both sources to work with (<Page n="181" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>The book names two more uses for your fills. They hint at whether the market currently suits momentum or mean reversion, so you can shift capital between the two. They also show you odd trades, and an oddity that keeps coming back may be a signal (<Page n="181" />).</p>
          <p>From your very first real order, save three things each time: the price when you decided, the price you got, and the time of the fill to the millisecond. Without the first one, you can’t work out your slippage later.</p>
          <HienNay k="nhip-du-lieu" />
          <HienNay k="he-so-nhan-vn30" />
        </>
      }
    />
  );
}
