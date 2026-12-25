import { useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num, pct, signed } from '../../core/format.js';
import { CAT, CO_N, CO_TP, diemCua, hoaVon, ketQua, phanNgay, PHI, SO_NGAY, tongTruc, TRUC, VIEC, VONG } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b64.css';

const TEN_NGAY = { khong: 'No trend', co: 'Trending' };
const tone = (x) => (x > 0 ? 'up' : 'down');
const tienDong = (d) => `${num(Math.abs(d) / 10, 2)} million VND`;
const Diem = ({ v }) => <span class={v > 0 ? 'up' : v < 0 ? 'down' : 'tc'}>{signed(v, 1)}</span>;
const DAU = { bon: 4, nam: 5, muoi: 10, khong: 4 };
const NOI = { bon: 'a 4-point take-profit', nam: 'a 5-point take-profit', muoi: 'a 10-point take-profit', khong: 'no take-profit stops the losses without a trend' };

// One sentence or two on the run you’ve just made, depending on the kind of day and the settings.
function loiKetQua(kieu, n, tp, k, phan) {
  if (kieu === 'khong') return `You lose about 1 point a trade, which is roughly what you pay in fees and slippage. ${tp <= 4 ? 'With a take-profit this close you win more often but make less each time' : 'With a take-profit this far away you make more on each win but win less often'}, and the two cancel out.`;
  if (phan !== null) return `These settings make money, because an SMA of ${num(n)} ticks can stay with the long moves. But you don’t get to choose what kind of day it is. Mixed in with days that have no trend, about ${pct(phan)} of your days would need a trend this strong just to break even.${tp === 5 ? ` The profit is thin, too. Another ${num(k.moiVong, 2)} points of fees or slippage per trade would wipe it out.` : ''}`;
  if (n < 2000) return `There’s a trend and you still lose, even more than without one. An SMA of ${num(n)} ticks is too short, so the algorithm keeps turning around on small pullbacks, and the main move then takes it to the stop-loss.`;
  return 'You win more than half your trades and still lose money. The take-profit is so close that you get out when the move has barely started.';
}

function KetQua({ bo }) {
  const [kieu, n, tp] = [bo[0], +bo[1], +bo[2]], k = ketQua(kieu, n, tp), can = hoaVon(tp), phan = kieu === 'co' ? phanNgay(n, tp) : null;
  return (
    <>
      <div class="stats b64-ba">
        <Stat label="Break-even win rate" value={pct(can)} note={`(${CAT} + ${PHI}) ÷ (${CAT} + ${tp})`} />
        <Stat label="Actual win rate" value={pct(k.thang)} note={`over ${num(k.so)} trades`} />
        <Stat label="Average per trade" value={`${signed(k.moiVong, 2)} points`} tone={tone(k.moiVong)} note="after fees and slippage" />
      </div>
      <p class="b64-ke" aria-live="polite">{loiKetQua(kieu, n, tp, k, phan)}</p>
    </>
  );
}

function ThuThamSo({ guess, p, keep }) {
  const lan = p.lan, bo = `${p.kieu}-${p.n}-${p.tp}`, roi = lan.includes(bo), cuoi = lan.at(-1)?.split('-');
  const co = (k) => lan.filter((b) => b.startsWith(`${k}-`)).length;
  const lai = lan.some((b) => { const [k, n, t] = b.split('-'); return ketQua(k, +n, +t).moiVong > 0; });
  const du = co('khong') >= 2 && (lai || lan.length >= 8);
  const nhac = co('khong') < 2 ? 'Run at least two sets of parameters on days with no trend.' : !co('co') ? 'Now switch to trending days.' : lai ? 'You’ve found settings that make money. Try some more, or go on to monitoring.' : 'Nothing has made money yet. Try another SMA, or move the take-profit further away.';
  return (
    <>
      <div class="lead">
        <h2>Find settings that make money</h2>
        <p>{guess === 'khong' ? 'Your guess was that nothing stops the losses when the price has no trend.' : `You went for ${NOI[guess]}.`} The stop-loss stays at {CAT} points. Fees and <Term k="truotgia">slippage</Term> cost {PHI} point a trade, and the algorithm makes at most {VONG} trades a day. The other three settings are yours to change.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Run {SO_NGAY} days</h3><span>Simulated prices</span></div>
        <div class="controls b64-chinh">
          <Segments label="Kind of day" value={p.kieu} options={Object.entries(TEN_NGAY).map(([v, ten]) => ({ v, ten }))} onChange={(v) => keep({ kieu: v })} />
          <Segments label="SMA length in ticks" value={p.n} options={CO_N.map((v) => ({ v, ten: num(v) }))} onChange={(v) => keep({ n: v })} />
          <Segments label="Take-profit in points" value={p.tp} options={CO_TP.map((v) => ({ v, ten: String(v) }))} onChange={(v) => keep({ tp: v })} />
        </div>
        <div class="actions"><button type="button" class={`btn led ${roi ? '' : 'solid'}`} disabled={roi} onClick={() => keep({ lan: [...lan, bo] })}>{roi ? 'You’ve run this one, change a setting' : `Run ${SO_NGAY} days with these settings`}</button></div>
        {cuoi && <KetQua bo={cuoi} />}
        {lan.length > 0 && (
          <NhatKy label="Settings you have run" cao={250} cot={['Days', 'SMA', 'Take-profit', 'Win rate', 'Per trade']}
            dong={[...lan].reverse().map((b) => { const [k, n, t] = b.split('-'), r = ketQua(k, +n, +t); return { id: b, o: [TEN_NGAY[k], num(+n), t, pct(r.thang), <span class={tone(r.moiVong)}>{signed(r.moiVong, 2)}</span>] }; })} />
        )}
        {lan.length > 0 && !p.vao && (
          <div class="verdict">
            <p>{nhac}</p>
            {du && <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ vao: true })}>Go to monitoring</button></div>}
          </div>
        )}
      </div>
      <p class="fine">The trends in this simulation are fairly strong. Each one lasts 50 to 117 minutes and moves the price about 9 to 21 points on average before it turns around. That’s our assumption, not something measured from the market.</p>
    </>
  );
}

function GiamSat({ p, keep, unlock, unlocked, read }) {
  const truc = p.truc, i = Math.min(p.xem, TRUC.length - 1), t = TRUC[i], c = truc[i], het = p.xem >= TRUC.length;
  const dau = useRef(null);
  const chon = (v) => { const moi = [...truc, v]; keep({ truc: moi }); if (moi.length === TRUC.length) unlock(); };
  const sang = () => { keep({ xem: p.xem + 1 }); setTimeout(() => { dau.current?.focus({ preventScroll: true }); dau.current?.scrollIntoView({ block: 'start' }); }, 0); };
  const dung = truc.filter((v, k) => v === TRUC[k].dung).length;
  return (
    <>
      <div class="lead b64-truc" ref={dau} tabIndex={-1}>
        <h2>Watch the system for a day</h2>
        <p>The algorithm trades 1 <Term k="hopdongtuonglai">contract</Term>. Its log is on the left, and your account on the broker’s screen is on the right. One point is worth 100,000 VND.</p>
      </div>
      {!het ? (
        <div class="board">
          <div class="board-head"><h3>{t.gio}</h3><span>Situation {i + 1} of {TRUC.length}, simulated</span></div>
          <div class="b64-doi">
            <div><h4>Algorithm’s log</h4><ul>{t.log.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div><h4>Broker’s screen</h4><ul>{t.cty.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
          <p>{t.hoi} What do you do?</p>
          {!c ? (
            <div class="b64-viec">{Object.entries(VIEC).map(([v, ten]) => <button key={v} type="button" class="btn led" onClick={() => chon(v)}>{ten}</button>)}</div>
          ) : (
            <div class="verdict" aria-live="polite">
              <p><b>{VIEC[c]}: <Diem v={diemCua(i, c)} /> points. {c === t.dung ? 'Good call.' : `The better choice was to ${VIEC[t.dung].toLowerCase()}.`}</b> {t.kq[c][1]}</p>
              {c !== t.dung && <p class="b64-nen">That would have come to {signed(diemCua(i, t.dung), 1)} points. {t.kq[t.dung][1]}</p>}
              <div class="actions"><button type="button" class="btn led solid" onClick={sang}>{i + 1 < TRUC.length ? 'Next situation' : 'See the whole day'}</button></div>
            </div>
          )}
        </div>
      ) : (
        <div class="board">
          <div class="board-head"><h3>The whole day</h3><span>In points</span></div>
          <NhatKy label="The five situations" cot={['Time', 'You chose', 'Better choice', 'P&L']} dong={TRUC.map((x, k) => ({ id: x.id, o: [x.gio, `${truc[k] === x.dung ? '✓' : '✕'} ${VIEC[truc[k]]}`, VIEC[x.dung], <Diem v={diemCua(k, truc[k])} />] }))} />
          <p class="verdict"><b>You got {dung} of {TRUC.length} right and lost {tienDong(tongTruc(truc))} on the day.</b> {dung === TRUC.length ? 'You made the right choice all five times and still lost money. Good monitoring can’t make a losing algorithm profitable, but it does stop a loss from getting out of hand.' : `Five right choices would have lost ${tienDong(tongTruc(TRUC.map((x) => x.dung)))}. Good monitoring can prevent the big losses, but it can’t make a losing algorithm profitable.`} Leaving it alone every time loses {tienDong(tongTruc(TRUC.map(() => 'yen')))}. Closing by hand every time with the algorithm still on loses {tienDong(tongTruc(TRUC.map(() => 'tay')))}, and it was never the right choice.</p>
          {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>}
        </div>
      )}
      {!unlocked && <p class="fine">The explanation opens once you’ve dealt with all five situations. What happens after each choice is scripted.</p>}
    </>
  );
}

function CaHai({ guess, play, keep, unlock, unlocked, read }) {
  const p = { kieu: 'khong', n: 2000, tp: DAU[guess], lan: [], truc: [], xem: 0, ...play };
  return (
    <>
      <ThuThamSo guess={guess} p={p} keep={keep} />
      {p.vao && <GiamSat p={p} keep={keep} unlock={unlock} unlocked={unlocked} read={read} />}
    </>
  );
}

const MO_DAU = {
  bon: 'You did what the book says, and in the simulation it lost money on both kinds of day.',
  nam: 'You remembered that losing trades have costs too. The math works if you still win half the time, but a take-profit further away wins less often.',
  muoi: 'You wanted to let your profits run. That only helps when there’s a trend and the SMA is long enough.',
  khong: 'You guessed right. Without a trend, whatever you change, you lose roughly what you pay in costs.',
};

export default function Lesson64() {
  return (
    <LessonShell id={64}
      intro={
        <div class="prose">
          <p>It’s 8:40. Last week your desk’s <Term k="sma">SMA</Term> algorithm made 10 trades, 5 winners and 5 losers. The <Term k="chotloi">take-profit</Term> and the <Term k="catlo">stop-loss</Term> were both 3 points, and yet the week ended with a loss of 1 million VND.</p>
          <p>The money went to fees, taxes and slippage. They cost 1 point a trade, or 100,000 VND. A colleague says, “Just set the take-profit 1 point above the stop-loss and you’ve covered it.” You can still change the parameters until 9:00.</p>
        </div>
      }
      slip={{
        title: 'The stop-loss stays at 3 points. What take-profit stops the losses?',
        options: [
          { id: 'bon', text: '4 points, the stop-loss plus costs' },
          { id: 'nam', text: '5 points, to cover costs on winners and losers alike' },
          { id: 'muoi', text: '10 points, to let profits run' },
          { id: 'khong', text: 'None of them, if the price has no trend' },
        ],
        say: (g) => NOI[g],
      }}
      sim={(p) => <CaHai {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p>The book tells you to set the take-profit to the stop-loss plus costs (<Page n="246" />). With 3 points and 1 point, a win makes 3 and a loss costs 4, so you need to win 57.1% of your trades to break even (<a href="#/dinh-chinh">errata</a>). Without a <Term k="xuhuong">trend</Term> you win only 41–43%. Moving the take-profit further away lowers the win rate you need, but you also win less often.</p>
          <p>To make money you need a trend, and in the morning it’s hard to know whether you’ll get one. The book suggests choosing START_TRADING_TIME to avoid sideways hours, such as 10:00 to 11:00 (<Page n="247" />). But that’s only a start time. If you start at 9:00 and haven’t used up MAX_ROUND, the algorithm trades right through that hour.</p>
          <p>While you’re monitoring, leave the algorithm alone as long as the log keeps moving and matches your account. If it doesn’t, stop the system first and then close the position by hand. The book also tells you not to trade manually while the system is running (<Page n="250" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Here’s a quick check for when you’re watching an SMA algorithm. After a winning trade, the next position is normally on the opposite side, and after a losing trade it’s on the same side (<Page n="246–247" />). In the 480 simulated days of this lesson (SMA of 2,000 ticks, take-profit of 4 points) there wasn’t a single exception. If you see one, open the log and find out why.</p>
          <HienNay k="tong-phi-phai-sinh-mot-vong" />
        </>
      }
    />
  );
}
