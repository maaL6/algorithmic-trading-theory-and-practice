import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider, Switch } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num, pct, signed } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { chay, CON, DIEM_SACH, DIEM_THAT, GIU, HAT, HOP_DONG, LUAT, PHI_DIEM, PHI_VONG, PHIEN, TB, uocTinh } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b58.css';

const TEN = { ngay: 'Same day', mai: 'Next morning', ba: 'After 3 sessions' };
const SAY = { ngay: 'follow them on the same day', mai: 'follow them the next morning', ba: 'wait for three sessions in a row, then follow', khong: 'don’t follow them' };
const TEN_CON = { 0: 'Not at all', 0.05: 'A little', 0.15: 'Quite a lot' };
const trieu = (x) => signed(x);
const mau = (x) => (x > 0 ? 'up' : x < 0 ? 'down' : 'tc');

const NHAC = {
  ngay: 'The same-day rule is the one you picked at the start.',
  mai: 'You picked the next-morning rule. You can actually place its orders, but by then that profit belongs to the day before.',
  ba: 'You picked the three-session rule. It trades less and pays less in costs, but that profit is gone by then too.',
  khong: 'You picked not following them, and under this assumption that’s the best choice. At least you lose nothing.',
};

function TheoTay({ guess, play, keep, unlock, unlocked, read }) {
  const p = { luat: LUAT.includes(guess) ? guess : 'mai', da: [], con: 0, thuCon: [0], h: 0.7, that: false, cham: false, ...play };
  const kq = useRef(null);
  const nam = useMemo(() => Object.fromEntries(LUAT.map((l) => [l, chay(HAT, p.con, l)])), [p.con]);
  const roi = p.da.includes(p.luat), duSo = p.da.includes('ngay') && p.da.length > 1, duCon = p.thuCon.length > 1;
  const kia = p.da.includes('mai') ? 'mai' : 'ba', tenKia = kia === 'mai' ? 'next-morning' : 'three-session'; // a rule whose orders can really be placed
  const cham = (l) => nam[l].duong.map((v, i) => [i, v]);
  const daChay = useTien(p.da.length, 900);
  const chayLuat = () => { keep({ luat: p.luat, da: [...p.da, p.luat] }); setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };
  const doiCon = (v) => keep({ con: v, thuCon: p.thuCon.includes(v) ? p.thuCon : [...p.thuCon, v] });
  const uoc = (patch) => { keep({ ...patch, cham: true }); unlock(); };
  const diem = p.that ? DIEM_THAT : DIEM_SACH;

  return (
    <>
      <div class="lead">
        <h2>Run your rule for a year</h2>
        <p>Every time it trades, the algorithm takes {HOP_DONG} contracts worth 1 billion VND and closes them all at the end of the session. It goes long when foreign investors are net buyers and short when they are net sellers. The only difference between the three rules is which day’s number they use. “After 3 sessions” waits for three in a row in the same direction and trades the next morning.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Following foreign investors for {PHIEN} sessions</h3><span>Money flow and prices are simulated</span></div>
        <div class="controls">
          <Segments label="When does the algorithm act on the number?" value={p.luat} onChange={(v) => keep({ luat: v })} options={LUAT.map((l) => ({ v: l, ten: TEN[l] }))} />
          <button type="button" class="btn led solid b58-nut" disabled={roi} onClick={chayLuat}>{roi ? 'You’ve run this rule' : `Run ${PHIEN} sessions`}</button>
        </div>
        {p.da.length > 0 && (
          <>
            <figure class="solo">
              <figcaption>Cumulative profit or loss in million VND, after fees and slippage. The yellow line is break-even.{p.da.includes('ngay') && ' The dashed line is the same-day rule.'}{p.da.some((l) => l !== 'ngay' && l !== p.luat) && ' The thin gray line is another rule you’ve run.'}</figcaption>
              <LineChart height={220} den={daChay === 1 ? undefined : daChay * PHIEN} label={p.da.map((l) => `${TEN[l]}: ${trieu(nam[l].lai)} million VND at the end of the year`).join('. ')}
                series={LUAT.filter((l) => p.da.includes(l)).map((l) => ({ id: l, name: TEN[l].toLowerCase(), tone: l === 'ngay' ? 'dash' : mau(nam[l].lai), ghost: l !== p.luat && l !== 'ngay', points: cham(l) }))}
                tipX={(v) => <em>Session {num(v)}</em>}
                x={{ min: 0, max: PHIEN, ticks: [0, 125, 250], fmt: (v) => num(v), label: 'Session' }}
                y={{ min: -400, max: 1000, ticks: [-400, 0, 400, 800], fmt: (v) => num(v), tip: (v) => `${trieu(v)} million` }} refs={[0]} />
            </figure>
            <NhatKy label="Results of the rules you’ve run" cot={['Rule', 'This year', '1,000 years', 'Possible?']}
              dong={LUAT.filter((l) => p.da.includes(l)).map((l) => ({ id: l, tone: l === 'ngay' ? 'mo' : undefined, o: [TEN[l], <span class={l === 'ngay' ? '' : mau(nam[l].lai)}>{trieu(nam[l].lai)}</span>, <span class={l === 'ngay' ? '' : mau(TB[p.con][l][0])}>{trieu(TB[p.con][l][0])}</span>, l === 'ngay' ? 'No' : 'Yes'] }))} />
            <p class="hint">In million VND a year. “1,000 years” is the average over 1,000 other simulated years, and “Possible?” says whether the orders can really be placed. Each session with a trade costs {num(PHI_VONG)} VND, or {num(PHI_DIEM, 2)} points per contract: 0.25 points for fees and tax, which is this site’s estimate, plus the book’s 0.7 points of <Term k="truotgia">slippage</Term> (<Page n="107" />).</p>
          </>
        )}
        {roi && !duSo && (
          <div class="verdict b58-kq" ref={kq} tabIndex={-1}>
            {p.luat === 'ngay'
              ? <p><b>A profit of {num(nam.ngay.lai)} million, from orders nobody could have placed.</b> The algorithm trades at 9:00 using the number for the whole day, and that number only comes out at 15:00. This is <Term k="nhintruoc">look-ahead bias</Term>. Now run a rule whose orders you could really place, and compare.</p>
              : <p><b>{nam[p.luat].lai < 0 ? `A loss of ${num(-nam[p.luat].lai)} million for the year.` : `A profit of ${num(nam[p.luat].lai)} million for the year.`}</b> The algorithm traded in {num(nam[p.luat].vao)} sessions, and fees and slippage alone came to {num(nam[p.luat].phi)} million. {p.da.includes('ngay') ? '' : 'Now run the same-day rule and see if it does any better.'}</p>}
          </div>
        )}
        {duSo && (
          <div class="verdict b58-kq" ref={kq} tabIndex={-1}>
            {p.con === 0 && <p><b>The money flow is the same. What differs is when you know the number.</b> The same-day rule made {num(nam.ngay.lai)} million by knowing the 15:00 number in advance. The {tenKia} rule uses only what is already out, and on average it loses {num(-TB[0][kia][0])} million, about the same as its {num(nam[kia].phi)} million of fees and slippage. {NHAC[guess]}</p>}
            {p.con === 0.05 && <p><b>The effect is real, and you still lose.</b> Today’s money now moves tomorrow’s price a little, which makes the {tenKia} rule {num(TB[0.05][kia][0] - TB[0][kia][0])} million better off. But fees and slippage come to {num(nam[kia].phi)} million a year, so on average it still loses {num(-TB[0.05][kia][0])} million.</p>}
            {p.con === 0.15 && <p><b>At this level, following them makes money.</b> The {tenKia} rule makes {num(TB[0.15][kia][0])} million a year on average, and about {num(TB[0.15][kia][1] * 10)} years out of 10 end in profit. {guess === 'khong' ? 'If the real market works like this, not following them means missing out. ' : ''}But this site hasn’t measured where the real market sits.</p>}
            <div class="b58-sau"><Segments label="Assumption: does today’s money still move tomorrow’s price?" value={p.con} onChange={doiCon} options={CON.map((c) => ({ v: c, ten: TEN_CON[c] }))} /></div>
            <p class="hint">The <Term k="tuongquan">correlation</Term> between today’s money flow and tomorrow’s price is set to {num(p.con, 2)}.{!duCon && ' Change it and look at the table again.'}</p>
          </div>
        )}
      </div>

      {duSo && duCon && (
        <div class="board b58-sau">
          <div class="board-head"><h3>The book’s 965 billion estimate</h3><span>As of 9 September 2022, p. 220</span></div>
          <p class="b58-chu">When foreign investors want a lot of stock, they can buy futures first as a <Term k="phongho">hedge</Term>, in case the price runs away while they are still buying. So the book uses the futures they hold to estimate how much stock they are about to buy. One of the numbers in that calculation is something nobody can count. Try moving it.</p>
          <div class="controls"><Slider label="What share of the contracts is a hedge?" min={0} max={1} step={0.05} value={p.h} fmt={(v) => pct(v)} onInput={(v) => uoc({ h: v })} /></div>
          <div class="stats b58-hai">
            <Stat label="Futures held (counted)" value={`${num(GIU)} contracts`} note={`${num(diem / 10, 1).replace('.0', '')} million each`} />
            <Stat label="Stock to come (guessed)" value={`${num(uocTinh(p.h, diem))} billion`} note={`${pct(p.h)} × ${num(GIU)} × ${num(diem)} points`} />
          </div>
          <Switch label="Use that session’s real price" note={`The book uses ${num(DIEM_SACH)} points. The contract actually closed at ${num(DIEM_THAT)} that day.`} checked={p.that} onChange={(v) => uoc({ that: v })} />
          {p.cham && (
            <div class="verdict">
              <p>Go from 0% to 100% and the result runs from 0 to {num(uocTinh(1, diem))} billion VND. Of the numbers being multiplied, only {num(GIU)} was counted. The 70% is the book’s assumption, and the {num(DIEM_SACH)} points is a mistake in the book (see the <a href="#/dinh-chinh">errata</a>).</p>
              {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>}
            </div>
          )}
        </div>
      )}
      {!unlocked && <p class="fine">{!duSo ? 'Run the same-day rule and at least one other to go on.' : !duCon ? 'Change the assumption once to get to the last part.' : 'Move the slider under the 965 billion estimate to open the explanation.'}</p>}
      <p class="fine">This site made up the same-day effect on the price, how long the money keeps flowing one way, and the three levels of the assumption. None of them was measured on the real market. The year in the chart was picked to be close to the average.</p>
    </>
  );
}

const MO_DAU = {
  ngay: 'Your rule makes the most in a backtest, but in real life you couldn’t place its orders. The number for the whole day isn’t out until 15:00.',
  mai: 'You can place your rule’s orders. Whether they make money depends on how much today’s money still moves tomorrow’s price, and whether that is enough to cover the costs.',
  ba: 'Waiting for three sessions means fewer trades and lower costs. To make money, though, today’s money still has to move tomorrow’s price.',
  khong: 'You were right to be suspicious. But “the price has already moved” is only a guess too: under the strongest assumption in this lesson, following them does make money.',
};

export default function Lesson58() {
  return (
    <LessonShell id={58}
      intro={
        <div class="prose">
          <p>It’s 15:00 and the news says <Term k="khoingoai">foreign investors</Term> were <Term k="muarong">net buyers</Term> of 800 billion VND in VN30 stocks today. <Term k="vn30">VN30</Term> futures rose 1.1%. In the group chat, everyone says the same thing: “Just do what the foreigners do.”</p>
          <p>Your desk has 1 billion VND. Your algorithm trades futures, so it can go <Term k="vithemua">long</Term> or <Term k="vitheban">short</Term>. You have to finish writing its rule tonight.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Which rule do you write?',
        options: [
          { id: 'ngay', text: 'Be long on days when they are net buyers, short when they are net sellers' },
          { id: 'mai', text: 'If they were net buyers today, buy tomorrow morning and hold to the close' },
          { id: 'ba', text: 'Wait for three sessions of net buying in a row, then buy the next morning' },
          { id: 'khong', text: 'Don’t follow them. By the time the number is out, the price has moved' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <TheoTay {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p>The book believes foreign investors do move prices. Their money is large, slow and long-term, and some local investors copy them (<Page n="218–219" />). When they switch from net selling to strong net buying, it expects them to go on for many months if prices stay stable (<Page n="221" />). But more buying and higher prices are two different things, and the book gives no figures. To find out, <Term k="kiemthu">backtest</Term> it, using only the previous day’s number.</p>
          <p>Read the 965 billion the same way (<Page n="220" />). The number of contracts was counted and the rest is assumed, so write it down as a range.</p>
          <p>Intel Center charts both the futures they hold and their trading in VN30 stocks day by day (<Page n="219–221" />). It also ranks stocks by their net buying divided by <Term k="roomngoai">foreign ownership room</Term>, which lets you compare a big company with a small one. The book finds the ranking most useful over a week or a month (<Page n="222" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>How much of the market is foreign money? The book describes it in words only, so here are some recent figures to go with it.</p>
          <HienNay k="ty-trong-khoi-ngoai" />
          <HienNay k="phan-loai-ftse" />
        </>
      }
    />
  );
}
