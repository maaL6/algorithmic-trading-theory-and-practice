import { useId, useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { HIEN_NAY } from '../../data/hien-nay.js';
import { money, num, pct, signedPct } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { CACH, GAP, GIA, KHUNG, LENH, LENH_LA, SEED, SO_NGAY, THUONG, cham, ngay, nhieuNgay } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b41.css';

const HOM_NAY = ngay(SEED);
const TEN = { dau: 'All early', deu: 'Even split', kl: 'By volume', cuoi: 'All late' };
const bang = (a, b) => a.every((x, i) => x === b[i]);
const tenCach = (q) => { const k = Object.keys(CACH).find((c) => bang(CACH[c], q)); return k ? TEN[k] : `${q.join('/')} thousand`; };
const d2 = (x) => signedPct(x, 2);
const tone = (x) => (x > 0.00005 ? 'down' : x < -0.00005 ? 'up' : 'tc');
const tong = (q) => q.reduce((s, x) => s + x, 0);

function DongKhung({ i, v, onInput }) {
  const id = useId();
  return (
    <li>
      <label for={id}>{KHUNG[i]}<small>others usually trade {num(THUONG[i] * 1000)}</small></label>
      <input id={id} type="range" min={0} max={LENH} step={1} value={v} aria-valuetext={`${num(v * 1000)} shares`} onInput={(e) => onInput(Number(e.currentTarget.value))} />
      <output for={id}>{num(v * 1000)}</output>
    </li>
  );
}

function ChiaLenh({ guess, play, keep, unlock, unlocked, read }) {
  const q = play?.q ?? CACH[guess], thu = play?.thu ?? [], dai = play?.dai, xem = play?.xem ?? [];
  const con = LENH - tong(q), moi = thu[thu.length - 1], daThu = thu.some((x) => bang(x, q));
  const kq = useRef(null), sau = useRef(null), p = useTien(thu.length, 900);
  const dat = () => { keep({ q, thu: [...thu, q] }); setTimeout(() => { kq.current?.focus({ preventScroll: true }); kq.current?.scrollIntoView({ block: 'nearest' }); }, 0); };
  const nhieu = () => { keep({ dai: true, la: 'thuong', xem: ['thuong'] }); setTimeout(() => sau.current?.focus({ preventScroll: true }), 0); };
  const doi = (la) => { const x = [...new Set([...xem, la])]; keep({ la, xem: x }); if (x.includes('la') && x.includes('to')) unlock(); };

  return (
    <>
      <div class="lead">
        <h2>Split the order yourself, then compare it with VWAP</h2>
        <p>Move the five sliders until they add up to {num(LENH * 1000)} shares, or pick one of the ready-made splits. The sliders start at the split you guessed. The more you buy compared with everyone else in the same time slot, the more your own order pushes the price up. That push is called <Term k="tacdonggia">market impact</Term>.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Buy {num(LENH * 1000)} shares in one day</h3><span>Simulated prices and volume</span></div>
        <div class="btn-row" role="group" aria-label="Ready-made splits">
          {Object.keys(CACH).map((k) => <button key={k} type="button" class="btn led" aria-pressed={bang(CACH[k], q)} disabled={bang(CACH[k], q)} onClick={() => keep({ q: CACH[k] })}>{TEN[k]}</button>)}
        </div>
        <ul class="b41-chia">{q.map((v, i) => <DongKhung key={i} i={i} v={v} onInput={(x) => keep({ q: q.map((y, j) => (j === i ? x : y)) })} />)}</ul>
        <div class="controls">
          <button type="button" class="btn led solid" disabled={con !== 0 || daThu} onClick={dat}>Buy with this split</button>
          <p class="hint b41-con" role="status">{con > 0 ? `${num(con * 1000)} shares still to assign.` : con < 0 ? `That’s ${num(-con * 1000)} shares too many. Take some off.` : daThu ? 'You have already tried this split. Change it to try another.' : `All ${num(LENH * 1000)} shares are assigned.`}</p>
        </div>
        {moi && <KetNgay q={moi} thu={thu} guess={guess} r={kq} p={p} />}
        {thu.length === 1 && <p class="hint">Now you know how prices moved that day. Try a different split on the same day and compare.</p>}
        {thu.length >= 2 && !dai && <button type="button" class="btn led solid" onClick={nhieu}>Run {num(SO_NGAY)} other days</button>}
      </div>
      {dai && (
        <>
          <NhieuNgay guess={guess} q={moi} r={sau} />
          <div class="board b41-ke">
            <div class="board-head"><h3>When VWAP and TWAP mislead you</h3><span>The first day again, split by volume</span></div>
            <div class="controls"><Segments label="What else happened that day?" value={play.la} onChange={doi} options={[{ v: 'thuong', ten: 'Normal day' }, { v: 'la', ten: 'Outlier trade' }, { v: 'to', ten: '10x order' }]} /></div>
            <BaThuoc la={play.la} />
            {unlocked ? <button type="button" class="btn led solid" onClick={read}>See why</button> : <p class="hint">Look at the other two cases to open the explanation.</p>}
          </div>
        </>
      )}
      {!dai && <p class="fine">The volume and the market impact here are assumptions made for this lesson.{thu.length > 0 && ' The first day was picked on purpose, to show you how misleading a single day can be.'}</p>}
    </>
  );
}

function KetNgay({ q, thu, guess, r, p }) {
  const c = cham(HOM_NAY, q), mucY = [19_800, 20_000, 20_200, 20_400, 20_600, 20_800];
  const khop = c.khop.map((f, i) => (f === null ? null : { x: i + 1, y: f, big: q[i] >= 20 })).filter(Boolean);
  const lan = [...thu].reverse().filter((x, i, a) => a.findIndex((y) => bang(x, y)) === i);
  return (
    <div class="verdict" tabIndex={-1} ref={r}>
      <div class="stats b41-ba">
        <Stat label={<Term k="giakhoptb">Average fill price</Term>} value={num(c.tb)} note={`the day started at ${num(GIA)}`} />
        <Stat label="Against VWAP" value={d2(c.soV)} tone={tone(c.soV)} note={`VWAP ${num(c.vwap)}, ${c.soV > 0 ? 'cost you' : 'saved you'} ${money(Math.abs(c.soV) * c.vwap * LENH * 1000)}`} />
        <Stat label={<>Against <Term k="twap">TWAP</Term></>} value={d2(c.soT)} tone={tone(c.soT)} note={`TWAP ${num(c.twap)}`} />
      </div>
      <figure class="solo">
        <figcaption>The white line is the price everyone else traded at in each time slot. The dots are your fills, and the yellow line is VWAP for the day.</figcaption>
        <LineChart height={210} label={`Prices in the five time slots: ${HOM_NAY.gia.map((g) => num(g)).join('; ')}. Your average fill price is ${num(c.tb)}, VWAP is ${num(c.vwap)}.`}
          series={[{ id: 'g', name: 'market price', tone: 'white', end: false, points: HOM_NAY.gia.map((g, i) => [i + 1, g]) }]} dots={khop.filter((d) => d.x <= 1 + 4 * p)} den={p === 1 ? undefined : 1 + 4 * p} refs={[c.vwap]}
          tipX={(v) => <em>{KHUNG[v - 1]}{c.khop[v - 1] ? `, you paid ${num(c.khop[v - 1])}` : ''}</em>}
          x={{ min: 1, max: 5, ticks: [1, 2, 3, 4, 5], fmt: (v) => String(v), label: 'Time slot' }} y={{ min: 19_800, max: 20_850, ticks: mucY, fmt: (v) => num(v) }} />
      </figure>
      <p><b>{c.soV <= 0 ? 'You bought below VWAP.' : `You paid ${pct(c.soV, 2)} more than VWAP.`}</b> {bang(q, CACH[guess]) ? 'This is the split you guessed. ' : ''}{c.soV <= 0 ? 'Prices were lowest at the start of that day, so anyone who bought early looks good.' : bang(q, CACH.cuoi) ? 'Prices were highest at the end of that day. You bought right then, and by buying everything in one slot you pushed the price up even more.' : c.day > c.tb - c.vwap - c.day ? `That’s mainly market impact: your own order pushed the price up by an average of ${num(c.day)} VND per share.` : `Of that, ${num(c.day)} VND per share is your own order pushing the price up. The rest comes from buying a lot in the slots where prices were high.`}</p>
      <NhatKy label="Splits you have tried on the same day" cot={['Split', 'Average price', 'Against VWAP', 'Against TWAP']}
        dong={lan.slice(0, 8).map((x) => { const k = cham(HOM_NAY, x); return { id: x.join('-'), o: [`${tenCach(x)}${bang(x, CACH[guess]) ? ' (your guess)' : ''}`, num(k.tb), <span class={tone(k.soV)}>{d2(k.soV)}</span>, <span class={tone(k.soT)}>{d2(k.soT)}</span>] }; })} />
    </div>
  );
}

const LO = -0.01, HI = 0.025, vt = (x) => `${Math.max(0, Math.min(100, ((x - LO) / (HI - LO)) * 100))}%`;
function NhieuNgay({ guess, q, r }) {
  const rieng = !Object.values(CACH).some((c) => bang(c, q));
  const tk = useMemo(() => nhieuNgay(rieng ? { ...CACH, ban: q } : CACH), [q.join()]);
  const goc = useMemo(() => nhieuNgay(CACH), []);
  const ten = (k) => (k === 'ban' ? 'Your own split' : TEN[k]);
  return (
    <div class="board b41-ke">
      <div class="board-head"><h3 tabIndex={-1} ref={r}>Every split over {num(SO_NGAY)} days</h3><span>Simulated, with random price moves</span></div>
      <p class="hint">This shows how far each split ended up from VWAP. The gray band covers 8 days out of 10, the white dot is the average and the yellow line is zero. The further right, the more you overpaid.</p>
      <ul class="b41-dai">
        {Object.entries(tk).map(([k, x]) => (
          <li key={k}>
            <span>{ten(k)}{k === guess && <small>your guess</small>}</span>
            <span class="b41-ray" role="img" aria-label={`${ten(k)}: ${d2(x.tb)} on average, 8 days out of 10 between ${d2(x.dep)} and ${d2(x.xau)}`}><s style={{ left: vt(0) }} /><i style={{ left: vt(x.dep), width: `calc(${vt(x.xau)} - ${vt(x.dep)})` }} /><b style={{ left: vt(x.tb) }} /></span>
            <span class="b41-so"><b>{d2(x.tb)}</b><small>{d2(x.dep)} to {d2(x.xau)}</small></span>
          </li>
        ))}
      </ul>
      <p class="verdict">On average, splitting by volume costs the least, {pct(goc.kl.tb, 2)} above VWAP, with the even split right behind at {pct(goc.deu.tb, 2)}. Buying everything in one slot costs {pct(goc.dau.tb, 2)} to {pct(goc.cuoi.tb, 2)}. Look at single days, though, and splitting by volume came first on only {num(goc.kl.nhat)} of them, while buying early came first on {num(goc.dau.nhat)}. One good day doesn’t tell you which method is good.</p>
    </div>
  );
}

function BaThuoc({ la }) {
  const c = cham(HOM_NAY, la === 'to' ? CACH.kl.map((x) => x * GAP) : CACH.kl, la === 'la' ? LENH_LA : null);
  const thuong = cham(HOM_NAY, CACH.kl);
  const dong = [
    ['VWAP, your order included', c.vwap, c.soV], ['TWAP, average of the five slots', c.twap, c.soT],
    ...(la === 'to' ? [['VWAP of everyone else', c.ngoai, c.soN]] : []),
  ];
  return (
    <>
      <NhatKy label="The same buy order against different benchmarks" cot={['Benchmark', 'Price', 'You paid more by']} dong={dong.map(([t, g, s], i) => ({ id: i, o: [t, num(g), <span class={tone(s)}>{d2(s)}</span>] }))} />
      <p class="verdict" aria-live="polite">{{
        thuong: <>Your average fill price is {num(c.tb)} VND. VWAP and TWAP give similar answers, because nobody traded at a strange price that day.</>,
        la: <>Someone sold {num(LENH_LA.kl * 1000)} shares at {num(LENH_LA.gia)} VND. Your own fills are exactly the same as before, yet against VWAP you suddenly look like a poor buyer, going from {d2(thuong.soV)} to {d2(c.soV)}. TWAP gets pulled down too, but less: you are at {d2(c.soT)}, because that trade only affects one of the five slots.</>,
        to: <>You bought {num(LENH * GAP * 1000)} shares, almost four fifths of what everyone else traded put together. Against VWAP you overpaid by just {pct(c.soV, 2)}, which still looks fine, but only because your own order dragged VWAP up with it. Compared with what other people paid, you overpaid by {pct(c.soN, 2)}, or {money(c.soN * c.ngoai * LENH * GAP * 1000)}. Your order dragged TWAP up in the same way.</>,
      }[la]}</p>
    </>
  );
}

const PHI = HIEN_NAY['tong-phi-co-phieu-mot-vong'].so;

export default function Lesson41() {
  const tk = useMemo(() => nhieuNgay(CACH), []);
  const hom = (k) => cham(HOM_NAY, CACH[k]).soV;
  return (
    <LessonShell id={41}
      intro={
        <div class="prose">
          <p>It’s 8:50 and the market hasn’t opened yet. A fund asks you to buy 60,000 <Term k="cophieu">shares</Term> of a stock today. The price is 20,000 VND, so the whole order is worth about 1.2 billion VND. On a normal day 600,000 of these shares change hands, mostly at the start and at the end of the session.</p>
          <p>Tonight the fund will measure you against <Term k="vwap">VWAP</Term>, the average price the whole market paid during the day. If you paid more than that, they’ll say you handled the order badly.</p>
        </div>
      }
      slip={{
        title: 'Averaged over many days, which way of buying does best against VWAP?',
        options: [
          { id: 'dau', text: 'Buy everything in the first slot, when the most sellers are around' },
          { id: 'deu', text: 'Split it evenly: 12,000 shares in each of the five time slots' },
          { id: 'kl', text: 'Split it by volume: buy more in the slots that are usually busy' },
          { id: 'cuoi', text: 'Watch the price all day, then buy everything in the last slot' },
        ],
        say: (g) => ({ dau: 'buy everything in the first slot', deu: 'split it evenly over five slots', kl: 'split it by volume', cuoi: 'buy everything in the last slot' })[g],
      }}
      sim={(p) => <ChiaLenh {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{{
            dau: `On the first day your guess beat the other three splits, at ${d2(hom('dau'))} against VWAP, because prices drifted up. Over 1,000 days it cost ${pct(tk.dau.tb, 2)}, while splitting by volume cost only ${pct(tk.kl.tb, 2)}.`,
            deu: `The even split cost ${pct(tk.deu.tb, 2)} on average, just behind the best method, splitting by volume, at ${pct(tk.kl.tb, 2)}.`,
            kl: `You guessed right: splitting by volume cost ${pct(tk.kl.tb, 2)} on average, the lowest of the four, even though it lost to buying early on the first day.`,
            cuoi: `Buying everything in the last slot cost ${pct(tk.cuoi.tb, 2)} on average, the most of the four. Waiting all day doesn’t help you predict the price. It only leaves you with an order that is too big for one slot.`,
          }[g]} When you split by volume, you are only about a tenth of the trading in every slot, so you push the price the least.</p>
          <p>In VWAP, a trade counts for more when more shares change hands (<Page n="147" />). Your VWAP cost is your average fill price minus VWAP, divided by VWAP. Buy at 20,500 when VWAP is 20,000 and you paid 2.5% too much. For a sell order, flip the sign (<Page n="148" />).</p>
          <p><Term k="twap">TWAP</Term> ignores volume, so it’s useful on days with an <Term k="lenhla">outlier trade</Term> (<Page n="148–149" />). The book averages every trade price. This lesson averages by time slot instead, for the reason given in the <a href="#/dinh-chinh">errata</a>.</p>
          <p>Execution is worth real money. In the book’s example, two index funds both make 9% on paper. After costs, the one with poor execution keeps 6.2% and the other keeps 8.2% (<Page n="149" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>The book also looks at individual investors who turn over their whole account twice a month. That is 24 round trips a year, and at an execution cost of 0.5% each, it adds up to 12% a year (<Page n="150" />). At today’s rates, taxes and fees alone come to about {pct(24 * PHI, 1)} for 24 round trips, before you count anything you overpaid against VWAP.</p>
          <HienNay k="tong-phi-co-phieu-mot-vong" />
        </>
      }
    />
  );
}
