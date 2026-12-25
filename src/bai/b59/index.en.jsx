import { useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num, pct, signed } from '../../core/format.js';
import { BAN_TIN, CUOI, DIEM, DUONG, gio, HOI, HOP_DONG, KHOP, MUC, mucPt, mucTy, quyDoi, ROI, SAN, THOA_THUAN, TONG } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b59.css';

const DOAN = { dong: 'close the contract', dao: 'close it and go short', giu: 'leave it alone', cho: 'wait until 11:30, then close if it’s still falling' };
const ty = (x, d = 0) => `${signed(x, d)} billion`;
const mau = (x) => (x > 0 ? 'up' : x < 0 ? 'down' : 'tc');
const taiRoi = DUONG[ROI][1], taiCuoi = DUONG[CUOI][1], taiTrua = DUONG[150][1], truocTrua = DUONG[148][1]; // 148 is 11:28
const TRUC_X = { min: 0, max: CUOI, ticks: [0, 60, 120, 180, 240], fmt: gio, label: 'Time, lunch break removed' };

const LEN_LAI = `By ${gio(HOI[0])} the line was back up at ${ty(HOI[1], 1)}.`;
const NHAC = {
  dong: `You closed your contract over ${num(-taiRoi, 1)} billion of net selling. ${LEN_LAI}`,
  dao: `You flipped to a short over ${num(-taiRoi, 1)} billion of net selling. ${LEN_LAI}`,
  giu: 'You left the contract alone, and a number this small was no reason to touch it.',
  cho: `You waited. At 11:30 the line stood at ${ty(taiTrua, 1)}, no lower than at 10:48 but ${num(truocTrua - taiTrua, 1)} billion lower than at 11:28. “Still falling” is too vague for an algorithm to follow. ${LEN_LAI}`,
};
const KIEM = ['Take out put-through trades', 'Compare with the whole exchange', 'Add their futures contracts'];
const LENH = { mua: ['Go long', 'You went long'], ngoai: ['Stay out', 'You stayed out'], ban: ['Go short', 'You went short'] };

function DocSo({ guess, play, keep, unlock, unlocked, read }) {
  const p = { thuoc: false, daThuoc: false, daChay: false, buoc: 0, lenh: null, luc: 0, san: 25000, ...play };
  const kq1 = useRef(null), kq2 = useRef(null);
  const xem = (r) => setTimeout(() => r.current?.focus({ preventScroll: true }), 0);
  const xong1 = p.daThuoc && p.daChay, hien = p.lenh ? 3 : p.buoc;
  const ve = DUONG.slice(0, (p.daChay ? CUOI : ROI) + 1);
  const chot = (l) => { keep({ lenh: l, luc: p.buoc }); unlock(); xem(kq2); };
  const phan = KHOP / p.san, coPhieu = quyDoi(KHOP, DIEM);
  const dong = [
    ['The headline', <b class={`b59-so ${mau(BAN_TIN)}`}>{ty(BAN_TIN)}</b>, MUC[mucTy(BAN_TIN)]],
    [`Without one put-through trade of ${num(THOA_THUAN)} billion`, <b class={`b59-so ${mau(KHOP)}`}>{ty(KHOP)}</b>, MUC[mucTy(KHOP)]],
    [`As a share of the whole exchange, ${num(p.san)} billion`, <b class="up">{pct(phan, 1)}</b>, MUC[mucPt(phan)]],
    [`Converted to ${num(coPhieu)} contracts, minus the ${num(-HOP_DONG)} they just sold`, <b class={mau(TONG)}>{signed(TONG)}</b>, 'Leaning toward selling'],
  ];

  return (
    <>
      <div class="lead">
        <h2>How big was that drop?</h2>
        <p>This is the line you just saw, now in billions of VND so it’s easier to read. Do two things: put it on the scale the book uses, then let the session run to the close.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Foreign investors on VN30, cumulative from 9:00</h3><span>Read off Figure 27, p. 223</span></div>
        <figure>
          <figcaption class="hint">Bought minus sold, in billion VND. {p.thuoc ? 'The frame covers 1,000 billion each way, the top threshold in the book’s table.' : 'The frame is zoomed in to fit the line.'} The yellow line marks zero.</figcaption>
          <LineChart height={230} label={`Cumulative line up to ${gio(ve.length - 1)}, now at ${ty(ve.at(-1)[1], 1)} VND.`} animateKey={p.thuoc}
            series={[{ id: 'l27', name: 'cumulative', tone: 'white', points: ve }]} tipX={(v) => <em>{gio(v)}</em>} x={TRUC_X}
            y={p.thuoc ? { min: -1000, max: 1000, ticks: [-1000, -500, 0, 500, 1000], fmt: (v) => num(v), tip: (v) => ty(v, 1) } : { min: -25, max: 12, ticks: [-20, -10, 0, 10], fmt: (v) => num(v), tip: (v) => ty(v, 1) }} refs={[0]} />
        </figure>
        <div class="b59-nut">
          <button type="button" class={p.daThuoc ? 'btn led' : 'btn led solid'} onClick={() => keep({ thuoc: !p.thuoc, daThuoc: true })}>{p.thuoc ? 'Zoom back in on the line' : 'Use the book’s scale'}</button>
          <button type="button" class={p.daChay ? 'btn led' : 'btn led solid'} disabled={p.daChay} onClick={() => { keep({ daChay: true }); xem(kq1); }}>{p.daChay ? 'The session is over' : 'Run to the close'}</button>
        </div>
        {p.daChay && (
          <div class="stats">
            <Stat label="At 10:48" value={ty(taiRoi, 1)} tone="down" />
            <Stat label={`At ${gio(HOI[0])}`} value={ty(HOI[1], 1)} tone="up" />
            <Stat label="At the close" value={ty(taiCuoi, 1)} tone="down" />
            <Stat label="In the book, under 50 billion is" value="no clear trend" note="p. 224, for end-of-day values" />
          </div>
        )}
        {xong1
          ? <div class="verdict b59-kq" ref={kq1} tabIndex={-1}><p><b>The line never got past 50 billion all day, on either side.</b> {NHAC[guess]} Figure 27 doesn’t show the futures price, so there’s no way to tell which choice made money. Going by the book’s thresholds, nobody had a reason to trade on it.</p></div>
          : <p class="hint" ref={kq1} tabIndex={-1}>{p.daThuoc ? 'On this scale the line barely moves. Now let the session run.' : p.daChay ? 'Now put it on the book’s scale.' : 'In the book, less than 50 billion means no clear trend. It takes more than 1,000 billion to call a trend very strong.'}</p>}
      </div>

      {xong1 && (
        <div class="board b59-sau">
          <div class="board-head"><h3>The close of another day</h3><span>Simulated, VN30 at {num(DIEM)} points</span></div>
          <p class="b59-chu">This time the number is big. The news says foreign investors were net buyers of {num(BAN_TIN)} billion VND of VN30 stocks. What should the algorithm do tomorrow morning? You can decide right away, or check the number one step at a time first.</p>
          <NhatKy label="The foreign trading figure after each check" cot={['Step', 'Figure', 'Meaning']} dong={dong.slice(0, hien + 1).map((o, i) => ({ id: i, o }))} />
          {!p.lenh && (
            <>
              {p.buoc < 3 && <div class="b59-nut"><button type="button" class="btn led solid" onClick={() => keep({ buoc: p.buoc + 1 })}>{KIEM[p.buoc]}</button></div>}
              <div class="b59-lenh" role="group" aria-label="Decision for tomorrow morning"><span>{p.buoc < 3 ? 'Or decide now:' : 'Your decision:'}</span>{Object.entries(LENH).map(([k, [t]]) => <button key={k} type="button" class="btn led" onClick={() => chot(k)}>{t}</button>)}</div>
            </>
          )}
          {p.lenh && (
            <div class="verdict b59-kq" ref={kq2} tabIndex={-1}>
              <p><b>{LENH[p.lenh][1]} {p.luc === 3 ? 'after all three checks' : p.luc ? `after ${p.luc} of the 3 checks` : 'straight from the headline'}.</b> {
                p.lenh === 'mua' ? `The stocks they bought are worth only ${num(coPhieu)} contracts, and they were net sellers of ${num(-HOP_DONG)} contracts on the futures side. Add the two and they sold ${num(-TONG)} contracts net, the opposite of your trade.`
                  : p.lenh === 'ngoai' ? `The table on p. 225 comes to the same answer: when foreign investors buy a lot of stock while their futures accumulation falls, the trend is neutral.${p.luc < 3 ? ' The checks you skipped show why.' : ''}`
                    : `The conversion on pp. 225–226 is on your side: add the two and they sold ${num(-TONG)} contracts net. The table on p. 225 is more careful and only calls a day like this neutral.${p.luc < 3 ? ' Still, you hadn’t seen the futures side when you decided, so it was luck that you ended up on the same side as they did.' : ''}`} {p.lenh !== 'mua' ? 'Nothing here tells you to go long.' : 'The table on p. 225 only calls a day like this neutral.'}</p>
              <div class="b59-sau"><Segments label="Suppose the whole exchange traded (billion VND)" value={p.san} onChange={(v) => keep({ san: v })} options={SAN.map((v) => ({ v, ten: num(v) }))} /></div>
              <p class="hint">It’s the same {num(KHOP)} billion. If the whole exchange traded {num(p.san)} billion that day, it’s {pct(phan, 1)}, and the book’s table says “{MUC[mucPt(phan)].toLowerCase()}.” The book doesn’t say what its percentages are taken from. Dividing by the whole exchange is how this site reads it.{phan < 0.008 && ' Below 0.8%, it isn’t even strong enough to use the table on p. 225.'}</p>
              {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>}
            </div>
          )}
        </div>
      )}
      {!unlocked && <p class="fine">{xong1 ? 'The explanation opens once you go long, go short or stay out.' : 'Press both buttons to get to the second day.'}</p>}
      <p class="fine">The first chart was read off the printed figure, so values may be off by a few hundred million VND. The second day is made up, so that it has all three things you need to check.</p>
    </>
  );
}

const DAY = 'at the morning low they had sold just 12.9 billion VND net, and the book sees no clear trend below 50 billion';
const MO_DAU = {
  dong: `You closed because the drop looked steep. But ${DAY}`,
  dao: `You flipped to a short because the drop looked steep. But ${DAY}`,
  giu: `You left the contract alone, and the number backs you up: ${DAY}`,
  cho: `You waited until 11:30, but that didn’t make anything clearer: ${DAY}`,
};

export default function Bai59() {
  return (
    <LessonShell id={59}
      intro={
        <>
          <div class="prose">
            <p>It’s 10:48. Your algorithm has been <Term k="vithemua">long</Term> one <Term k="vn30">VN30</Term> contract since the open. On your screen, what <Term k="khoingoai">foreign investors</Term> bought minus what they sold, <Term k="luyke">cumulative</Term> since the open, has just dropped to its low of the day. Your phone buzzes: “The foreigners are dumping!”</p>
          </div>
          <div class="board b59-sau">
            <div class="board-head"><h3>Foreign investors on VN30 up to 10:48</h3><span>million VND</span></div>
            <LineChart height={210} label="The cumulative line falls from more than 8,000 million VND at 10:00 to almost −13,000 million at 10:48."
              series={[{ id: 'mo', name: 'cumulative', tone: 'white', points: DUONG.slice(0, ROI + 1).map(([m, v]) => [m, v * 1000]) }]} tipX={(v) => <em>{gio(v)}</em>}
              x={{ min: 0, max: 120, ticks: [0, 30, 60, 90, 120], fmt: gio, label: 'Time' }}
              y={{ min: -15000, max: 10000, ticks: [-10000, -5000, 0, 5000, 10000], fmt: (v) => num(v), tip: (v) => `${signed(v)} million` }} refs={[0]} />
          </div>
        </>
      }
      slip={{
        kieu: 'chon', title: 'What do you do with your contract?',
        options: [
          { id: 'dong', text: 'Close it now, they’re selling hard' },
          { id: 'dao', text: 'Close it and short one contract to follow them' },
          { id: 'giu', text: 'Leave it alone, the number is too small to act on' },
          { id: 'cho', text: 'Wait until 11:30 and close if the line is still falling' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <DocSo {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]} (<Page n="224" />). A chart that zooms in to fit its line makes any number look steep.</p>
          <p>The book’s thresholds are for end-of-day totals. The ones in VND go stale as the market grows or shrinks, so the book adds a table in percentages. It doesn’t say percent of what. Divide one table by the other and every row gives 25,000 billion VND. This site takes that as one day of trading on the whole exchange.</p>
          <p>You take out <Term k="thoathuan">put-through trades</Term> because the two sides set the price privately, often just to move assets between legal entities. You add futures because foreign investors tend to trade them before the stocks (<Page n="225" />). With VN30 at 1,000 points, 200 billion VND of stocks equals 2,000 contracts (<Page n="225–226" />).</p>
          <p>Does the number predict the price? The book calls it especially important for intraday strategies (<Page n="223" />), while <Page n="84" /> says foreign data is “not as useful for short-term investments” (see the <a href="#/dinh-chinh">errata</a>). You’ll have to <Term k="kiemthu">backtest</Term> it yourself.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>If your desk wants to test this signal, set the threshold as a percentage. With the trading value below, 0.8% of the exchange is only about 120 billion VND, while the book’s table says 200 billion.</p>
          <HienNay k="thanh-khoan-hose" />
        </>
      }
    />
  );
}
