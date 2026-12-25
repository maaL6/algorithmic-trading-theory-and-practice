import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { Bars } from '../../ui/hinh.jsx';
import { num, pct, signed } from '../../core/format.js';
import { E_BOT, GIA, KHOE, LAP, PHI, PHIEN, PHUT, SAU_PHIEU, SEED, SO_MO, VON, chay, chamMuc, coIt, haiTheGioi, hoa, matKhi, thi } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b24.css';

const tr = (v) => `${signed(v, 1)} million`;
const phut = (x) => `13:${String(7 + Math.round(x)).padStart(2, '0')}`;
const TIN = [
  '',
  'At 13:08 the bot did what you told it to, at −0.3%. No other news agency has reported anything yet, and sell orders are piling up.',
  'Still nobody has confirmed it, and nobody has denied it. The other bots keep selling.',
  'A reporter at the same agency writes that the account was hacked. There was no explosion.',
  'The White House confirms the tweet was fake. The price is back exactly where it started.',
];
const LAM = { ban: 'sell everything now', nua: 'sell half', cho: 'wait for a second source', mua: 'buy 50% more' };
const dien = (u) => (u === 0 ? 'all cash' : u < 1 ? `${num(u * VON)} million` : `${num(u, u % 1 ? 1 : 0)} billion`);

function DongTin({ guess, play, keep }) {
  const hd = play.hd ?? '', m = hd.length, xong = m === 3, kq = useRef(null);
  const v = chay(guess, hd), buoc = m + 1;
  const diem = GIA.filter(([t]) => t <= [1, 2, 3, 5, 10][buoc]);
  const lam = (h) => { keep({ ...play, hd: hd + h }); if (m === 2) setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };
  return (
    <div class="board">
      <div class="board-head"><h3>{PHUT[buoc].gio}, price {signed(PHUT[buoc].g, 1)}%</h3><span>Simulated price</span></div>
      <p class="b24-tin" aria-live="polite">{TIN[buoc]}</p>
      <LineChart height={210} label={`Price compared with just before the tweet, ${signed(PHUT[buoc].g, 1)}% at ${PHUT[buoc].gio}`}
        series={[{ id: 'gia', name: 'price', tone: 'white', points: diem }]} tipX={phut}
        x={{ min: 0, max: 10, ticks: [0, 5, 10], fmt: phut, label: '' }}
        y={{ min: -1.05, max: 0.15, ticks: [0, -0.3, -0.6, -0.9], fmt: (x) => `${signed(x, 1)}%` }} />
      <div class="stats b24-hai">
        <Stat label="The bot holds (VND)" value={dien(xong ? 1 : v.giu)} note={xong ? 'back to where it began' : v.giu ? 'in stocks, at 13:07 prices' : 'no stocks right now'} />
        <Stat label={xong ? 'Result after fees (VND)' : 'If it ended here (VND)'} value={tr(v.lai)} note={xong ? 'on the original 1 billion' : 'after fees, on 1 billion'} />
      </div>
      {!xong && (
        <div class="actions">
          <button type="button" class="btn led solid" onClick={() => lam('g')}>{v.giu ? 'Hold and wait for more news' : 'Stay out and wait for more news'}</button>
          <button type="button" class="btn led" onClick={() => lam('d')}>{v.giu ? 'Sell everything' : 'Buy back'} at {signed(PHUT[buoc].g, 1)}%</button>
        </div>
      )}
      {xong && (
        <div class="verdict" tabIndex={-1} ref={kq}>
          <p><b>{Math.abs(v.lai) < 0.05 ? 'You didn’t lose a thing.' : v.lai < 0 ? `You lost ${num(-v.lai, 1)} million VND to one false tweet.` : `You made ${num(v.lai, 1)} million VND.`}</b> This really happened. On 23 April 2013, someone hijacked the Associated Press Twitter account and posted exactly this. US stocks fell 0.9%, then recovered completely (<Page n="71" />).</p>
          <p class="b24-cach-nho">One time doesn’t tell you much, though. Suppose the same tweet had been true and the price had gone on to fall 3%. The results look very different:</p>
          <table class="quote b24-bang">
            <thead><tr><th scope="col">What the bot did at 13:08</th><th scope="col">Tweet is fake</th><th scope="col">Tweet is true</th></tr></thead>
            <tbody>{Object.keys(SAU_PHIEU).map((k) => { const h = haiTheGioi(k); return <tr key={k} class={k === guess ? 'b24-phieu' : ''}><th scope="row">{LAM[k]}{k === guess && <small>your choice</small>}</th><td>{signed(h.gia, 1)}</td><td>{signed(h.that, 1)}</td></tr>; })}</tbody>
          </table>
          <p class="hint">The table assumes you stick with the 13:08 decision to the end. Amounts are in millions of VND, after a fee of {num(PHI, 2)}% per <Term k="vonggiaodich">round trip</Term>. We assume that if the news is true, the price is already down 1.5% when a second source confirms it, and ends up down 3%.</p>
        </div>
      )}
    </div>
  );
}

const TEN = { ban: 'Sell now', cho: 'Wait for a second source', giu: 'Hold to the end' };
function KhiNao({ play, keep }) {
  const q = play.q ?? 10, e = play.e ?? 0.3, thay = play.thay ?? [];
  const [cham, setCham] = useState(null); // last missed answer: 'som' (selling isn't worth it yet) or 'muon' (it was worth it at a lower level)
  const mat = matKhi(q / 100, e), re = Object.keys(mat).reduce((a, k) => (mat[k] < mat[a] - 1e-9 ? k : a), 'giu');
  const dat = (p) => { setCham(null); keep({ ...play, q, e, ...p }); };
  const chot = () => { const k = chamMuc(q / 100, e); if (k === 'dung') dat({ thay: [...thay, e] }); else setCham(k); };
  const du = thay.includes(0.3) && thay.includes(0.9);
  return (
    <>
      <div class="lead b24-cach">
        <h2>How sure do you have to be to sell right away?</h2>
        <p>There will be plenty more tweets like this. Find the lowest level of confidence at which selling right away starts to cost less than waiting, then lock it in. Do it once for a fast bot that sells when the price is down 0.3%, and once for a slow one that only gets out at 0.9%.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Average loss each time news like this hits</h3><span>Holding 1 billion VND of stocks</span></div>
        <div class="controls">
          <Segments label="When the bot sells, the price is already down" value={e} options={E_BOT.map((x) => ({ v: x, ten: `${num(x, 1)}%` }))} onChange={(x) => dat({ e: x })} />
          <Slider label="Chance the news is true" value={q} min={0} max={100} step={1} fmt={(x) => `${x}%`} onInput={(x) => dat({ q: x })} />
        </div>
        <Bars label="Average loss in millions of VND" max={30} fmt={(x) => `${num(x, 1)} million`} rows={Object.keys(mat).map((k) => ({ id: k, ten: TEN[k], v: mat[k], tone: k === re ? 'white' : 'mo', note: k === re ? 'smallest loss' : '' }))} />
        <div class="actions"><button type="button" class="btn led solid" disabled={thay.includes(e)} onClick={chot}>{thay.includes(e) ? `Locked in for ${num(e, 1)}%` : `Lock in: sell right away from ${q}% up`}</button></div>
        <p class="hint" role="status">{du
          ? <>If the bot gets out at −0.3%, it should sell right away once you are more than {pct(hoa(0.3))} sure. If it only gets out at −0.9%, you need to be more than {pct(hoa(0.9))} sure, because selling that late no longer saves you much.</>
          : cham === 'som' ? `Not yet. At ${q}%, waiting for a second source still costs less. Go higher.` : cham === 'muon' ? 'That isn’t the lowest level. Move back a little and selling right away still costs less than waiting.'
            : thay.includes(e) ? `That’s the level. Now switch the price drop to ${thay.includes(0.3) ? '0.9' : '0.3'}% and find it again.` : 'Move the slider until the “Sell now” bar is just shorter than “Wait for a second source,” then lock it in.'}</p>
      </div>
    </>
  );
}

const Day = ({ day, ten }) => (
  <div class="b24-day" role="img" aria-label={`${ten}: ${day.filter(Boolean).length} of ${day.length} calls right`}>
    {day.map((x, i) => <span key={i} class={x ? 'dung' : ''}>{x ? '✓' : '✕'}</span>)}
  </div>
);

function BanHang({ play, keep, unlocked, unlock, read }) {
  const [keoToi, setKeo] = useState(15), kq = useRef(null);
  const v = useMemo(() => thi(SEED, 1000), []), doan = play.doan, n = play.n ?? 1000;
  const cuoc = useMemo(() => thi(SEED, n), [n]);
  const mo = () => { keep({ ...play, doan: keoToi, n: 1000 }); unlock(); setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };
  return (
    <>
      <div class="lead b24-cach">
        <h2>Someone wants to sell you an AI model</h2>
        <p>They say it can predict whether the market will go up or down, so you’ll never have to read the news yourself. It costs 100 million VND a year. The proof is how it did over the last 20 trading days.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Right on {v.dung} of {PHIEN} days</h3><span>Simulated</span></div>
        <Day day={v.day} ten="The twenty days in the sales pitch" />
        {doan === undefined ? (
          <>
            <Slider label="How many of the next 20 days will it get right?" value={keoToi} min={0} max={PHIEN} fmt={(x) => `${x} days`} onInput={setKeo} />
            <div class="actions"><button type="button" class="btn led solid" onClick={mo}>Run it for 20 new days</button></div>
          </>
        ) : (
          <div class="verdict" tabIndex={-1} ref={kq}>
            <p>Over 20 new days it got <b>{v.dungSau}</b> right. You guessed {doan}.</p>
            <Day day={v.sau} ten="Twenty new days" />
            <p class="b24-cach-nho">The model is a coin. The seller flipped 1,000 coins 20 times each, then brought you the one with the best record. Try other numbers of coins:</p>
            <Segments label="Coins in the contest" value={n} options={SO_MO.map((x) => ({ v: x, ten: num(x) }))} onChange={(x) => keep({ ...play, n: x })} />
            <div class="stats b24-hai">
              <Stat label="Best coin this time" value={`${cuoc.dung} of ${PHIEN}`} note="days right" />
              <Stat label={`Odds that at least one gets ${KHOE} or more`} value={pct(coIt(n), coIt(n) < 0.1 || coIt(n) > 0.99 ? 1 : 0)} note={n === 1 ? 'with 1 coin' : `with ${num(n)} coins`} />
            </div>
            <p class="hint">The 1,000-coin contest above was picked because it shows the problem clearly. Repeat it {LAP.so} times and {LAP.dat} of the contests have a coin with {KHOE} or more right. Over the next 20 days, the winning coin gets {num(LAP.sau, 1)} right on average.</p>
            {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>}
          </div>
        )}
      </div>
    </>
  );
}

function PhongTin(p) {
  const play = p.play ?? {}, q = { ...p, play }, du = [0.3, 0.9].every((x) => play.thay?.includes(x));
  return (
    <>
      <div class="lead">
        <h2>The bot has its instructions, and the news keeps coming</h2>
        <p>Every so often another piece of news arrives. You can still change your mind until everything is clear.</p>
      </div>
      <DongTin {...q} />
      {play.hd?.length === 3 && <KhiNao {...q} />}
      {(du || play.doan !== undefined) && <BanHang {...q} />}
      {!p.unlocked && <p class="fine">The explanation opens after three parts: the news feed, how sure you need to be to sell, and the AI model.</p>}
    </>
  );
}

const MO_DAU = {
  ban: 'You had the bot sell everything. If you don’t change your mind afterward, a fake tweet costs you 4.2 million VND, and a true one costs exactly the same.',
  nua: 'You had the bot sell half. With a fake tweet that costs half as much as selling everything, but with a true one the half you kept takes a beating.',
  cho: 'You had the bot wait for a second source. In 2013 that cost nothing, but if the tweet had been true it would have cost 16.2 million VND.',
  mua: 'You had the bot buy more. In 2013 that made a small profit, but if the tweet had been true it would have lost the most of all four.',
};

export default function Lesson24() {
  return (
    <LessonShell id={24}
      intro={
        <div class="prose">
          <p>It’s 13:07 in New York. A major news agency tweets that there has been an explosion at the White House and the president is injured. Your bot is holding 1 billion VND of US stocks. (The money is made up.)</p>
          <p>A minute later the price is down 0.3% and still falling. No other agency has reported it, and the bot needs your instructions right now.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'What do you tell the bot to do?',
        options: [
          { id: 'ban', text: 'Sell everything now, because every minute costs money' },
          { id: 'nua', text: 'Sell half, to be safe' },
          { id: 'cho', text: 'Wait until a second source confirms it, then sell' },
          { id: 'mua', text: 'Buy 50% more while it’s cheap' },
        ],
        say: (g) => LAM[g],
      }}
      sim={(p) => <PhongTin {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p>Selling right away always costs you the drop so far plus the fee. A faster bot loses less that way, so it can act on less certain news. A bot that gets there late has little left to save.</p>
          <p>The book covers three technologies here. The first is satellite images, a kind of <Term k="thaythe">alternative data</Term>. The most basic use is counting cars to see how a retailer is doing. The book calls this unfeasible in Vietnam for now because the market is so small (<Page n="70" />). The second, <Term k="camtinh">sentiment strategy</Term>, reads news and social media and opens positions by itself. When the book came out, there was no evidence that it gave anyone an edge in Vietnam (<Page n="71" />).</p>
          <p>The third is <Term k="hocmay">machine learning</Term>. It does well where the rules are clear. Prices are mostly <Term k="nhieu">noise</Term>, so what worked on past data often stops working (<Page n="71" />). Even so, the book expects AI to lead the markets once there is enough data (<Page n="71" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Two things to remember for your own algorithm. If news can trigger an order, make it wait for a second source or trade small. And whenever you see a great result, ask how many tries it was picked from.</p>
          <p class="fine">The book says the 2013 drop took just a few seconds. Most reports from that day put it at two to three minutes. See the <a href="#/dinh-chinh">errata</a>.</p>
          <HienNay k="du-lieu-ve-tinh" />
          <HienNay k="sentifi" />
        </>
      }
    />
  );
}
