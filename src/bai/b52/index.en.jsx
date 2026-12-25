import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { money, num, signed } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { BUOC, DIEM, gio, GIU, NGUOI, PHI, PHIEN_1, SO, SO_NGUOI, SO_PHIEN, TIN, TIN_MAU } from './mo-phong.js';
import { BOM, batNham, CAU, CHAT, DAU_HIEU, dongHien, LUOT, timDuoc } from './ho-so.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b52.css';

const MOI = { hoi: [], danh: [] };
const diem = (x) => `${signed(x, 1)} points`;
const tien = (x) => `${x < 0 ? 'lost' : 'made'} ${money(Math.abs(x) * DIEM)}`;
const PHIEU = { nhu: 'up by about as much as theirs', it: 'up, but less than theirs', hoa: 'around break-even', lo: 'down' };

function Phien({ den, p }) {
  const T = TIN_MAU, pts = PHIEN_1.gia.slice(0, den + 1).map((v, i) => [i, v]);
  return (
    <figure class="solo">
      <figcaption>Price of the VN30 contract during the day, in points. The yellow line is {num(T.khoe, 1)}, the price in the alert.</figcaption>
      <LineChart height={220} den={p === 1 ? undefined : T.t + GIU * p} label={`Price from the open until ${gio(den)}. At ${gio(T.t)} it is ${num(T.gia, 1)} points.`} series={[{ id: 'g', name: 'points', tone: 'white', points: pts }]}
        marks={[{ x: T.t, label: 'alert' }]} tipX={(v) => <em>{gio(v)}</em>}
        x={{ min: 0, max: 240, ticks: [0, 60, 150, 240], fmt: gio, label: 'Time' }} y={{ min: 1685, max: 1705, ticks: [1685, 1690, 1695, 1700, 1705], fmt: (v) => num(v), tip: (v) => num(v, 1) }} refs={[T.khoe]} />
    </figure>
  );
}

function HaiSo({ p }) {
  const ho = [[0, 0]], ban = [[0, 0]];
  let b = 0;
  TIN.forEach((x, i) => { b += x.ban; ho.push([i + 1, (i + 1) * BUOC]); ban.push([i + 1, b]); });
  return (
    <figure class="solo">
      <figcaption>Running total over {SO.tin} alerts, in points. <i class="key dash" />what the group posts, <i class="key" />your account. The yellow line is break-even.</figcaption>
      <LineChart height={220} den={p === 1 ? undefined : p * SO.tin} label={`After ${SO.tin} alerts, the group posts ${diem(SO.nhom)} and your account is at ${diem(SO.ban)}.`}
        series={[{ id: 'b', name: 'your account', tone: 'white', points: ban }, { id: 'h', name: 'the group', tone: 'dash', points: ho }]} tipX={(v) => <em>After {num(v)} alerts</em>}
        x={{ min: 0, max: SO.tin, ticks: [0, 20, 40, 60], fmt: (v) => num(v), label: 'Alerts' }} y={{ min: -60, max: 400, ticks: [0, 100, 200, 300, 400], fmt: (v) => signed(v), tip: (v) => signed(v, 1) }} refs={[0]} />
    </figure>
  );
}

const MA = `if price - mark >= 5:
    post(f"BOUGHT at {price - 5}!")
    mark = price
elif mark - price >= 5:
    post(f"SHORTED at {price + 5}!")
    mark = price`;

function TheoTin({ guess, p, keep }) {
  const T = TIN_MAU, ve = useTien(`${p.gia}/${p.chay}`, 900);
  return (
    <div class="board">
      <div class="board-head"><h3>{p.chay ? `All ${SO_PHIEN} days, one contract per alert` : 'Day one, the fourth alert of the day'}</h3><span>Simulation, the price moves at random</span></div>
      {!p.chay && <>
        <div class="b52-tin"><b>{gio(T.t)}, Master Cuoi</b>BOUGHT at {num(T.khoe, 1)}! Already up {BUOC} points, and there’s still time to get in.</div>
        <Phien den={p.gia ? T.t + GIU : T.t} p={ve} />
        {!p.gia ? <><p>You hit buy the moment your phone buzzes. What price do you get?</p><div class="actions"><button type="button" class="btn led" onClick={() => keep({ ...p, gia: 'cu' })}>{num(T.khoe, 1)}, as in the alert</button><button type="button" class="btn led" onClick={() => keep({ ...p, gia: 'nay' })}>{num(T.gia, 1)}, the price right now</button></div></>
          : <><p><b>{p.gia === 'nay' ? 'That’s right.' : 'That price is gone.'}</b> Your order is filled at {num(T.gia, 1)}. Fifteen minutes later the price is {num(T.ra, 1)}. You get out, having {tien(T.ban)} after fees. In the group, that trade still goes down as a {BUOC}-point win.</p>
            <button type="button" class="btn led solid" onClick={() => keep({ ...p, chay: true })}>Follow all {SO_PHIEN} days</button></>}
      </>}
      {p.chay && <>
        <div class="stats b52-ba">
          <Stat label="What the group posts" value={`${SO.tin} of ${SO.tin} won`} note={`${signed(SO.nhom)} points`} />
          <Stat label="Your account" value={tien(SO.ban)} tone="down" note={`won ${SO.thang} of ${SO.tin} trades`} />
          <Stat label={`${num(SO_NGUOI)} other followers`} value={`${num(NGUOI.lo)} lost money`} note={`average result ${money(NGUOI.tb * DIEM)}`} />
        </div>
        <HaiSo p={ve} />
        <p>You guessed: <b>{PHIEU[guess]}</b>. Every alert is “right” because they wait until the price has moved {BUOC} points and only then post. The whole AI bot is no more than this:</p>
        <pre class="b52-ma" aria-label="The bot’s code">{MA}</pre>
        {!p.tra && <button type="button" class="btn led solid" onClick={() => keep({ ...p, tra: true })}>Open the chat and investigate</button>}
      </>}
    </div>
  );
}

function DieuTra({ p, keep }) {
  const { hoi, danh, nop } = p, r = useRef(null);
  const dong = dongHien(hoi), con = LUOT - hoi.length, thay = timDuoc(danh), nham = batNham(danh);
  const bam = (id) => keep({ ...p, danh: danh.includes(id) ? danh.filter((x) => x !== id) : [...danh, id] });
  const Dong = (d) => {
    const on = danh.includes(d.id), The = nop ? 'div' : 'button', nut = nop ? {} : { type: 'button', 'aria-pressed': on, onClick: () => bam(d.id) };
    return (
      <The class={`b52-dong ${on ? 'b52-chon' : ''}`} {...nut}>
        <small>{d.gio ? `${d.gio}, ` : ''}{d.ai}</small><small>{on ? (nop ? (d.so || d.dang ? '✓ you flagged this' : '✕ you flagged this') : '✓ flagged') : nop && d.so ? `sign ${d.so}` : ''}</small><span>{d.chu}</span>
      </The>
    );
  };
  // After the report, show only the lines that need explaining: wrongly flagged ones, or answers that reveal no sign.
  const giai = dong.filter((d) => !d.so && (danh.includes(d.id) || d.id.startsWith('a-')));
  const doan = (
    <div class="b52-chat">
      {dong.slice(0, CHAT.length).map((d) => <Dong key={d.id} {...d} />)}
      {hoi.map((k) => [<p key={k} class="b52-toi">{CAU[k].hoi}</p>, ...CAU[k].dap.map((d) => <Dong key={d.id} {...d} />)])}
    </div>
  );
  const nopBai = () => { keep({ ...p, nop: true }); setTimeout(() => { r.current?.focus({ preventScroll: true }); r.current?.scrollIntoView({ block: 'start' }); }, 0); };
  return (
    <div class="board b52-dau">
      <div class="board-head"><h3>The “Cay Da AI” chat group</h3><span>Invented scenario, names from Vietnamese folk tales</span></div>
      {!nop && <p class="lead-in">The book lists seven signs of a scam. Four of them are already in this chat, and three only show up if you ask the right questions. Tap the lines you find suspicious, and ask {LUOT} questions.</p>}
      {nop && (
        <div class="b52-ket" tabIndex={-1} ref={r}>
          <p><b>You found {thay.length} of 7 signs{nham ? ` and flagged ${nham} harmless ${nham === 1 ? 'line' : 'lines'}` : ''}.</b> {thay.length < 7 ? 'The ones marked ✕ are the ones you missed.' : nham ? 'That’s all seven, but you suspected innocent people too.' : 'And you didn’t flag anyone innocent.'}</p>
          <ul class="b52-bay">{DAU_HIEU.map((d) => { const co = thay.includes(d.so); return <li key={d.so}><span aria-hidden="true">{co ? '✓' : '✕'}</span><span>{d.so}. {d.ten}</span><Page n={d.trang} /><small>{co || !d.cau || hoi.includes(d.cau) ? d.y : `To see this one, you had to ask: “${CAU[d.cau].hoi}”`}</small></li>; })}</ul>
          {giai.length > 0 && <div class="b52-chat">{giai.map((d) => [<Dong key={d.id} {...d} />, <p key={`l${d.id}`} class="b52-loi">{d.loi}</p>])}</div>}
          <details><summary>Read the whole chat again</summary>{doan}</details>
          {!p.bom && <div class="actions"><button type="button" class="btn led" onClick={() => keep({ ...p, hoi: [], danh: [], nop: undefined })}>Start the investigation over</button></div>}
        </div>
      )}
      {!nop && doan}
      {!nop && <>
        {con > 0 && <><p><b>Ask Master Cuoi. {con} {con === 1 ? 'question' : 'questions'} left.</b> The right question gets an answer that gives him away.</p>
          <div class="b52-cau">{Object.entries(CAU).filter(([k]) => !hoi.includes(k)).map(([k, c]) => <button key={k} type="button" class="btn led" onClick={() => keep({ ...p, hoi: [...hoi, k] })}>{c.hoi}</button>)}</div></>}
        <button type="button" class="btn led solid" disabled={con > 0 || !danh.length} onClick={nopBai}>{con > 0 ? `Ask ${con} more ${con === 1 ? 'question' : 'questions'} before you report` : danh.length ? `Submit your report, ${danh.length} ${danh.length === 1 ? 'line' : 'lines'} flagged` : 'Tap at least one suspicious line'}</button>
      </>}
    </div>
  );
}

const XEP = {
  lua: ['Another scam, because last month was a loss', 'You ruled out the wrong person. Anyone who really trades has losing months. Bom shared his full statement, admitted a mistake when it was pointed out, and didn’t ask anyone for money. None of the seven signs shows up here.'],
  tin: ['Trustworthy, so send him 200 million to trade', 'Not so fast. Being honest doesn’t make him good at this, and Bom isn’t allowed to trade other people’s money. He turned it down himself. Seeing no signs of a scam only means you have no reason to rule him out yet.'],
  chua: ['No signs so far, but still no money for him', 'That makes sense. Bom shows his losing trades and his full statement, and he fixes his mistakes, so nothing looks suspicious. But learning to write code from him is different from giving him money. He lost money last month, and he’d need a license to trade for others.'],
};
function NhomBom({ p, keep, unlock, unlocked, read }) {
  const r = useRef(null);
  const chon = (k) => { keep({ ...p, bom: k }); unlock(); setTimeout(() => r.current?.focus({ preventScroll: true }), 0); };
  return (
    <div class="board b52-dau">
      <div class="board-head"><h3>The second group: “Bom’s Notebook”</h3><span>Also an invented scenario</span></div>
      <div class="b52-chat">{BOM.map((d) => <div key={d.chu} class="b52-tin"><b>{d.ai}</b>{d.chu}</div>)}</div>
      {!p.bom ? <><p>What do you make of this group?</p><div class="b52-cau">{Object.entries(XEP).map(([k, [chu]]) => <button key={k} type="button" class="btn led" onClick={() => chon(k)}>{chu}</button>)}</div></>
        : <div class="verdict" tabIndex={-1} ref={r}><p><b>You chose: {XEP[p.bom][0].charAt(0).toLowerCase() + XEP[p.bom][0].slice(1)}.</b> {XEP[p.bom][1]}</p>
          {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>}</div>}
    </div>
  );
}

function VuAn({ guess, play, keep, unlock, unlocked, read }) {
  const p = useMemo(() => ({ ...MOI, ...play }), [play]);
  return (
    <>
      <div class="lead"><h2>Follow the alerts, then investigate</h2><p>First, follow the group’s alerts as planned. After that, open the chat and find out how they do it.</p></div>
      <TheoTin {...{ guess, p, keep }} />
      {p.tra && <DieuTra p={p} keep={keep} />}
      {p.nop && <NhomBom {...{ p, keep, unlock, unlocked, read }} />}
      <p class="fine">The groups, people and messages are all made up and don’t refer to any real person or organization. Prices are simulated. Each trade is held for {GIU} minutes, and fees are {num(PHI, 2)} points per round trip, at late-2026 rates.{!p.nop && ' The explanation opens after you’ve looked at the second group.'}</p>
    </>
  );
}

export default function Lesson52() {
  return (
    <LessonShell id={52}
      intro={
        <div class="prose">
          <p>A friend adds you to a chat group called “Cay Da AI”. The owner goes by Master Cuoi and has an AI bot that trades the VN30 contract. This week the bot won 23 out of 23 <Term k="lenh">trades</Term>, with a screenshot for every one of them.</p>
          <p>The group invites you to put in 200 million VND. If you’re not convinced yet, you can follow the alerts for free for {SO_PHIEN} trading days. Whenever an alert comes in, you trade one <Term k="hopdongtuonglai">futures contract</Term> right away and get out 15 minutes later.</p>
        </div>
      }
      slip={{
        title: `After ${SO_PHIEN} days of following the alerts, how does your account look?`,
        options: [
          { id: 'it', text: 'Up, but less than theirs, because you get in a little later' },
          { id: 'nhu', text: 'Up by about as much as theirs, since every alert wins' },
          { id: 'lo', text: 'Down, even though every one of their alerts wins' },
          { id: 'hoa', text: 'Around break-even, so no harm in having a look' },
        ],
        say: (g) => PHIEU[g],
      }}
      sim={(p) => <VuAn {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{{ it: 'You guessed your account would be up, but less than theirs.', nhu: 'You guessed your account would be up about as much as theirs.', lo: 'You guessed right.', hoa: 'You guessed break-even, and before fees that’s almost true.' }[g]} You {tien(SO.ban)}, while the group brags about winning {SO.tin} out of {SO.tin}. By the time an alert arrives, the move is already over. What you actually trade is the random stretch after it, minus fees.</p>
          <p>The book calls these people “time machine” traders, because they can buy and sell in the past. Once the price is up 5 points, they announce that they bought at the old price. Once it’s down 5, they announce that they shorted (<Page n="197" />). So the two best questions to ask are whether they can tell you before they get in, and where the full <Term k="saoke">statement</Term> is (<Page n="196" />).</p>
          <p>The seven signs help you rule people out quickly, but they don’t prove that anyone is trustworthy. Scammers usually can’t program (<Page n="198–199" />), yet someone who can may still cheat you. Terms like AI and machine learning are often used to deceive naive investors too (<Page n="196" />). In the end, every one of these scams rests on the same promise of quick money without any risk (<Page n="199" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Check your own algorithm too. If its backtest fills orders at the very price that gave the <Term k="tinhieu">signal</Term>, it is buying in the past just like Master Cuoi. The fill has to happen at a price that comes after the signal.</p>
          <HienNay k="canh-bao-nhom-kin" />
          <HienNay k="giay-phep-tu-van" />
          <HienNay k="canh-bao-robot-ai" />
        </>
      }
    />
  );
}
