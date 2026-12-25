import { useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider, Switch } from '../../ui/dieu-khien.jsx';
import { Bars, NhatKy, XepThe } from '../../ui/hinh.jsx';
import { num } from '../../core/format.js';
import { CACH, demHoi, demMu, du, HAN_MUC, hoiGia, KET_CUC, MA_THAT, NGHI, nghiItNhat, SO_MA, SU_THAT, TONG, TRA_LOI, tronVen, VIEC } from './mo-phong.js';
import Canh from './canh.jsx';
import { useTien } from '../../core/nhip.js';
import ND from './noi-dung.js';
import './b29.css';

const DOAN = { 'gui-lai': 'send it again right away', hoi: 'ask where the order is', thoi: 'assume nothing was placed', 'huy-gui': 'cancel it, then send it again' };
const giay = (s) => `${num(s, Number.isInteger(s) ? 0 : 1)} ${s === 1 ? 'second' : 'seconds'}`;
const phut = (s) => { const m = Math.round(s / 60); return `${num(m)} ${m === 1 ? 'minute' : 'minutes'}`; };

function KetCuc({ d, ten, tien }) {
  return <Bars label={ten} tien={tien} max={TONG} fmt={(v) => num(v)} rows={Object.entries(KET_CUC).map(([k, t]) => ({ id: k, ten: t.ten, note: t.y, v: d[k] }))} />;
}

const CHE = {
  doi: (n) => `In ${num(n)} cases you end up with twice what you wanted, so a 10-point drop costs you 2 million VND instead of 1 million.`,
  lech: (n) => `In ${num(n)} cases the program’s records don’t match your real account. If it doesn’t know about a position, it won’t cut that position’s losses either.`,
  lo: (n) => `In ${num(n)} cases there was a signal but the order never went through.`,
};
const cheBai = (d) => ['doi', 'lech', 'lo'].filter((k) => d[k]).map((k) => CHE[k](d[k])).join(' ');

function GuiLenh({ guess, play, keep, unlock, unlocked, read }) {
  const cach = play?.cach ?? (guess === 'hoi' ? 'gui-lai' : guess), xep = play?.xep ?? {}, chay = play?.chay, lan = play?.lan ?? 0;
  const C = CACH[cach], d = demMu(cach), dHoi = chay && demHoi(chay), xong = chay && tronVen(chay);
  const doi = chay && TRA_LOI.some((t) => chay[t.id] !== xep[t.id]);
  const kq = useRef(null), tien = useTien(lan, 900);
  const chayThu = () => { keep({ chay: xep, lan: lan + 1 }); setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };

  return (
    <>
      <div class="lead">
        <h2>One timeout, three possible situations</h2>
        <p>All you have in your log is the two lines below. The order itself is in one of three states, and the log can’t tell you which.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Log at 9:41</h3><span>Simulated. How often each state occurs is an assumption</span></div>
        <div class="b29-may"><p>09:41:07 sent buy order, 1 contract, request ID B-0417</p><p>09:41:09 timed out after 2 seconds, no response</p></div>
        <Segments label="If your program acts right away, without asking" value={cach} onChange={(v) => keep({ cach: v })} options={Object.entries(CACH).map(([v, c]) => ({ v, ten: c.ten }))} />
        <NhatKy label={`Outcomes when the program picks: ${C.ten}`} cot={['What really happened', 'Times', 'Your account has', 'The program thinks it has']}
          dong={MA_THAT.map((t) => ({ id: t, o: [SU_THAT[t].ten, num(SU_THAT[t].lan), C.kq[t][2] === 'dung' ? C.kq[t][0] : <b>{C.kq[t][0]}</b>, C.kq[t][1]] }))} />
        <p class="b29-chu">{guess !== 'hoi' && cach === guess ? <b>This was your choice. </b> : ''}Out of {num(TONG)} timeouts, {d.dung ? `only ${num(d.dung)} end the way you wanted.` : 'none end the way you wanted.'} {cheBai(d)}</p>
      </div>
      <div class="board b29-hai">
        <div class="board-head"><h3>The other option: ask about B-0417</h3><span>{guess === 'hoi' ? 'This was your choice' : 'Finish the except block'}</span></div>
        <p class="b29-chu">When you ask, one of four things comes back. What should the program do in each case? Place all four cards, then run {num(TONG)} timeouts.</p>
        <XepThe the={TRA_LOI} nhom={VIEC} xep={xep} onXep={(t, n) => keep({ xep: { ...xep, [t]: n } })} khoa={xong} />
        {!xong && <button type="button" class="btn led solid" disabled={!du(xep) || (chay && !doi)} onClick={chayThu}>{chay && !doi ? 'Move a card, then run again' : `Run ${num(TONG)} timeouts`}</button>}
        {dHoi && (
          <div class="verdict" ref={kq} tabIndex={-1}>
            <KetCuc tien={tien} d={dHoi} ten="Outcomes of the except block you built" />
            <p>{xong ? <><b>All {num(TONG)} times, you end up with exactly 1 order and the program knows it.</b> This except block only resends when the broker says for certain that it has no order with that ID.</> : <><b>This except block still has a hole.</b> {cheBai(dHoi)}</>}{doi && ' (These numbers are from your previous arrangement.)'}</p>
            {!xong && lan > 2 && <p class="hint">Hint: only one of the four results makes it safe to send the order again. When the question times out too, you know no more than you did at the start.</p>}
          </div>
        )}
      </div>
      {xong ? <HoiGia play={play} keep={keep} unlock={unlock} unlocked={unlocked} read={read} /> : <p class="fine">Once all {num(TONG)} timeouts end well, you move on to the second job: following prices.</p>}
    </>
  );
}

function HoiGia({ play, keep, unlock, unlocked, read }) {
  const [i, setI] = useState(play?.nghi ?? 2), thu = play?.thu ?? [2], day = !!play?.day;
  const p = NGHI[i], k = hoiGia(p), song = k.het === null ? 60 : Math.round(k.het / 60);
  const tha = (v) => keep({ nghi: v, thu: thu.includes(v) ? thu : [...thu, v] });
  return (
    <div class="board b29-hai">
      <div class="board-head"><h3>The second job: following {SO_MA} stocks</h3><span>Limit of {num(HAN_MUC)} calls an hour, as at DNSE</span></div>
      <p class="b29-chu">The program asks for prices over REST, one stock at a time. After all {SO_MA} it pauses, then starts again. Find a pace where no price is ever more than 5 seconds old, for a whole hour.</p>
      <div class="controls"><Slider label="Ask about each stock every" value={i} min={0} max={NGHI.length - 1} fmt={(v) => giay(NGHI[v])} disabled={day} onInput={setI} onChange={tha} /></div>
      <div class="stats">
        <Stat label="Calls per hour" value={day ? '0' : num(k.luot)} note={day ? 'no need to ask' : k.het === null ? 'within the limit' : 'over the limit'} />
        <Stat label="Limit used up after" value={day || k.het === null ? 'never' : phut(k.het)} />
        <Stat label="Time without new prices" value={day || k.het === null ? '0 minutes' : phut(k.mu)} note="in every hour" />
        <Stat label="Oldest price" value={day ? 'under 1 second' : k.het === null ? giay(k.cuNhat) : phut(k.cuNhat)} note={day ? 'only network latency is left' : 'before it gets updated'} />
      </div>
      <figure>
        <figcaption class="hint">One hour, one box per minute. In an empty box, your calls were rejected because the limit was used up.</figcaption>
        <div class="b29-gio" role="img" aria-label={day ? 'Prices arrive in all 60 minutes.' : `Prices arrive for the first ${song} minutes. Calls are rejected for the other ${60 - song}.`}>{Array.from({ length: 60 }, (_, m) => <i key={m} class={!day && m >= song ? 'mu' : ''} />)}</div>
        <p class="b29-moc" aria-hidden="true"><span>minute 0</span><span>30</span><span>60</span></p>
      </figure>
      <p class="b29-chu" aria-live="polite">{day ? <>Whenever a price changes, the broker sends it to you. You make no calls at all and still find out right away. In return, your program has to keep the connection open and reconnect by itself when it drops.</>
        : k.het !== null ? <>At this pace the prices are fresh, but the limit is gone after {phut(k.het)}. For the rest of the hour the program gets no prices at all.</>
          : <>This pace stays within the limit, but a price can be {giay(k.cuNhat)} old, past the 5 seconds you wanted.</>}</p>
      {thu.length < 3 && !day ? <p class="hint">Try {3 - thu.length} more {3 - thu.length === 1 ? 'setting' : 'settings'}, faster or slower.</p> : (
        <div class="verdict">
          {!day && <p>Split across {SO_MA} stocks, the limit lets you ask about each one only every {num(nghiItNhat, 1)} seconds. As long as you keep asking over REST, no pace is good enough.</p>}
          <Switch label="Stop asking and switch to streaming" note="New prices are sent to you as they change, over FIX or WebSocket" checked={day} onChange={(v) => { keep({ day: v }); if (v) unlock(); }} />
          {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>}
        </div>
      )}
    </div>
  );
}

const MO_DAU = {
  'gui-lai': 'If you send it again right away, you end up with twice the position in 850 of 1,000 cases, because the first order did get there.',
  'huy-gui': 'Cancel and resend, and you still end up with twice the position in 600 of 1,000 cases. Once an order is filled, it can’t be canceled.',
  thoi: 'If you assume nothing was placed, then in 850 of 1,000 cases the order got there and your program has no idea.',
  hoi: 'Asking is the right first step. Each of the three ways to act right away goes wrong in at least 600 of 1,000 cases.',
};

export default function Lesson29() {
  return (
    <LessonShell id={29}
      intro={
        <div class="prose">
          <p>At 9:41:07 your Python code sends an order to buy 1 VN30 <Term k="hopdongtuonglai">futures contract</Term> through your <Term k="congtychungkhoan">broker’s</Term> <Term k="api">API</Term>. Two seconds later the library raises a timeout. No response ever arrived.</p>
          <p>The price keeps moving. Your cursor is inside the <code>except TimeoutError:</code> block, and you have to write the next line.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'What does the next line do?',
        options: [
          { id: 'gui-lai', text: 'Sends the same order again, since it’s probably just a bad connection' },
          { id: 'huy-gui', text: 'Sends a cancel to be safe, then sends the order again' },
          { id: 'thoi', text: 'Assumes nothing was placed and waits for the next signal' },
          { id: 'hoi', text: 'Asks the broker where that order is' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <GuiLenh {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p>A timeout only means you don’t know yet. To be able to ask, you need to give every order a <Term k="matudat">request ID</Term> before you send it (this part isn’t in the book).</p>
          <p>The book lists three types of API (<Page n="94" />). They’re easier to remember by who starts. With <Term k="rest">REST</Term>, you get data only when you ask. With <Term k="fix">FIX</Term>, the other side sends it as soon as it changes, which is called <Term k="streaming">streaming</Term>. The book says RPC does this too, which isn’t right (see the <a href="#/dinh-chinh">errata</a>). If you need something once, ask for it. Prices change all the time, so stream them.</p>
          <p>In Vietnam, one cycle of getting prices, checking <Term k="vithe">positions</Term> and placing orders takes about 2 seconds. In developed markets the same cycle can run thousands of times faster. Before your first order you also have to handle authentication, get an API key, and test for speed and security (<Page n="94" />). Beginners should pick a stable, simple API with good support. Costs matter most once you trade large volumes (<Page n="95" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>From now on, every order your algorithm sends carries a request ID, and after a timeout it asks first and resends second. In 2023 the book suggested SSI and BSC for beginners and DNSE for large volumes (<Page n="95" />). This is how things look now:</p>
          <HienNay k="api-noi-nao-mo" />
          <HienNay k="dnse-api-han-muc" />
          <HienNay k="ssi-api-v2-ngung" />
        </>
      }
    />
  );
}
