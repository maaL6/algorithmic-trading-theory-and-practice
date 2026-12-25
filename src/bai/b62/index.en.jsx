import { useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num } from '../../core/format.js';
import { ConDung } from '../b60/con-dung.jsx';
import { dienBien, gio, lamDuoc, LUC_DAU, MOI_PHUT, PHIEU, sachSe, TEP, TOT_NHAT, TRONG, VIEC } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b62.css';

const tr = (nghin) => `${num(nghin / 1000, 1)} million`;
const Ma = ({ children, ten }) => <code class={ten ? 'b62-ma b62-ten' : 'b62-ma'}>{children}</code>;

// What someone holding the file can do. The rows follow the two halves of the API in the book, p. 234.
function LamDuoc({ gui }) {
  const q = lamDuoc(gui);
  const dong = [
    ['Download prices', q.gia, 'data side of the API'], ['See your money and positions', q.xem, 'trading side of the API'], ['Place, change and cancel orders on your account', q.dat, 'trading side of the API'],
    ['Call you, pose as your broker and quote your account number', q.lua, 'no API needed'],
  ];
  return (
    <table class="quote b62-quyen">
      <caption class="sr">What someone with this file can do</caption>
      <thead><tr><th scope="col">Someone with this file can</th><th scope="col">Result</th></tr></thead>
      <tbody>{dong.map(([t, co, y]) => <tr key={t}><th scope="row">{t}<small>{y}</small></th><td>{co ? 'Yes' : 'No'}</td></tr>)}</tbody>
    </table>
  );
}

const KE_1 = {
  ca: 'The freelancer copied your file into the shared repo so it would be easier to run. That repo is public.',
  'bo-secret': 'You took out API_SECRET and thought that covered everything sensitive. The freelancer copied the file into the shared repo. The repo is public, and the ACCESS_TOKEN line is still in the file.',
  'tu-xoa': 'The message deleted itself after a minute. By then the file was already on the freelancer’s laptop, and he copied it into the shared repo. That repo is public.',
  mau: 'There was nothing to leak in your template. But this morning someone else on the team pushed the desk’s real file to the shared repo, and that repo is public.',
};
function BuocMot({ guess, tiep }) {
  const gui = guess === 'mau' ? PHIEU.ca : PHIEU[guess];
  return (
    <>
      <div class="lead"><h2>The file gets out</h2><p>{KE_1[guess]}</p></div>
      <div class="board">
        <div class="board-head"><h3>Config file in the repo, 10:02</h3><span>Simulated file, every key is fake</span></div>
        <NhatKy label="Lines in the file" cot={['Line', 'What anyone can read']} dong={TEP.map((d) => ({ id: d.id, tone: gui.includes(d.id) ? undefined : 'mo', o: [<Ma ten>{d.ten}</Ma>, <Ma>{gui.includes(d.id) ? d.gia : 'deleted'}</Ma>] }))} />
        <LamDuoc gui={gui} />
        <p class="verdict"><b>10:04. Your account is placing orders you never sent.</b> Bots scan public repos for keys day and night. Someone is making your account buy high and sell low, and their own account is on the other side of every trade. You are losing {num(MOI_PHUT * 1000)} VND a minute.</p>
        <div class="actions"><button type="button" class="btn led solid" onClick={tiep}>Deal with it now</button></div>
      </div>
    </>
  );
}

function BuocHai({ p, keep, tiep, dau }) {
  const viec = p.viec ?? [], d = dienBien(viec), cuoi = d.dong.at(-1);
  return (
    <>
      <div class="lead" ref={dau} tabIndex={-1}><h2>Stop the orders: every minute costs you {num(MOI_PHUT * 1000)} VND</h2><p>You can only do one thing at a time, and everything takes a while. What do you do first?</p></div>
      <div class="board">
        <div class="board-head"><h3>{gio(LUC_DAU + d.phut)}, {d.xong ? 'all under control' : d.chan ? 'the orders have stopped' : 'orders still coming in'}</h3><span>Simulated scenario</span></div>
        <div class="stats b62-hai">
          <Stat label="Lost so far" value={d.mat ? `${tr(d.mat)} VND` : '0 VND'} tone={d.mat ? 'down' : undefined} />
          <Stat label="The leaked key" value={d.chan ? 'is dead' : 'still works'} />
        </div>
        {d.dong.length > 0 && <NhatKy label="What you have done so far" cot={['Time', 'Action', 'Total lost (VND)']} dong={d.dong.map((x) => ({ id: x.id, o: [gio(x.gio), VIEC[x.k].ten, tr(x.mat)] }))} />}
        {cuoi && <p aria-live="polite">{cuoi.y}{d.chan && !d.xong ? ' Now check whether they left a position behind.' : ''}</p>}
        {!d.xong && (
          <div class="b62-viec" role="group" aria-label="Choose what to do next">
            {Object.entries(VIEC).filter(([k, v]) => !viec.includes(k) && !(d.chan && v.dung)).map(([k, v]) => <button key={k} type="button" class="btn led" onClick={() => keep({ viec: [...viec, k] })}><span>{v.ten}</span><small>{v.phut} min</small></button>)}
            {d.chan && viec.includes('soLenh') && <button type="button" class="btn led" onClick={() => keep({ viec: [...viec, 'soLenh'] })}><span>{VIEC.soLenh.ten}, once more</span><small>1 min</small></button>}
          </div>
        )}
        {d.xong && (
          <div class="verdict">
            <p><b>You lost {tr(d.mat)} VND.</b> {d.mat === TOT_NHAT ? 'It couldn’t have been less, because you revoked the key before doing anything else.' : `If you revoke the key first, you lose only ${tr(TOT_NHAT)}. Once a key has been copied, you can delete the file, change your password or shut down your laptop, and the thief’s copy still works.`}</p>
            <div class="actions"><button type="button" class="btn led solid" onClick={tiep}>Redo the file for the freelancer</button></div>
          </div>
        )}
      </div>
      <p class="fine">In this simulation, revoking the key also kills the access token that came from it. Ask your own broker how that works before you ever need to know. The loss per minute is a number we made up.</p>
    </>
  );
}

function BuocBa({ p, keep, unlock, unlocked, read, dau }) {
  const gui = p.gui ?? TEP.map((d) => d.id), cham = !!p.cham, dung = sachSe(gui), q = lamDuoc(gui);
  const doi = (id) => keep({ gui: gui.includes(id) ? gui.filter((x) => x !== id) : [...gui, id], cham: false });
  const sai = TEP.filter((d) => gui.includes(d.id) !== (d.nhom === 'chung'));
  return (
    <>
      <div class="lead" ref={dau} tabIndex={-1}><h2>Which lines do you send, and which do you blank out?</h2><p>The freelancer has to get the same results as you, and that’s all he needs. Tap a line to send it as it is or to blank it out. A blank line reads “changeme”, as in the book’s own template (<Page n="237" />).</p></div>
      <div class="board">
        <div class="board-head"><h3>Template</h3><span>Every key here is fake</span></div>
        <div class="b62-tep"><NhatKy label="Choose the lines to send as they are" cot={['Line', 'What he will see']} picked={gui} onPick={unlocked ? undefined : doi} dong={TEP.map((d) => ({ id: d.id, o: [d.ten, gui.includes(d.id) ? d.gia : TRONG] }))} /></div>
        {!unlocked && <div class="actions"><button type="button" class="btn led solid" disabled={cham} onClick={() => { keep({ cham: true, lan: Math.min(999, (p.lan ?? 0) + 1) }); if (dung) unlock(); }}>{cham ? 'Sent. Change a line to try again' : 'Try sending this file'}</button></div>}
        {cham && !dung && (
          <div class="verdict" aria-live="polite">
            <p><b>{sai.length} {sai.length === 1 ? 'line still needs' : 'lines still need'} fixing.</b> {q.dat ? 'Anyone with this file can place orders for you.' : q.xem ? 'Anyone with this file can see your money and positions.' : q.lua ? 'The key is safe now, but your account number is still in the file.' : ''} {q.chay ? '' : 'The freelancer can’t get the same results as you yet.'}</p>
            <ul class="b62-sai">{sai.slice(0, 3).map((d) => <li key={d.id}><Ma>{d.ten}</Ma> {d.y}</li>)}</ul>
          </div>
        )}
        {unlocked && (
          <div class="verdict">
            <p><b>You sent five lines and blanked out four.</b> The freelancer can run the algorithm with exactly your parameters, and everyone creates their own key and fills it in on their own machine. Those four lines shouldn’t be in your own code either. Keep them in environment variables, away from the parameter file.</p>
            <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
          </div>
        )}
      </div>
      {!unlocked && <p class="fine">The explanation opens when your file gives nothing away and the freelancer can still run it.</p>}
    </>
  );
}

function LoKhoa({ guess, play, keep, unlock, unlocked, read }) {
  const p = { chang: 1, ...play }, dau = useRef(null);
  const sang = (n) => { keep({ chang: n }); setTimeout(() => { dau.current?.focus({ preventScroll: true }); dau.current?.scrollIntoView({ block: 'start' }); }, 0); };
  if (p.chang === 1) return <BuocMot guess={guess} tiep={() => sang(2)} />;
  if (p.chang === 2) return <BuocHai p={p} keep={keep} tiep={() => sang(3)} dau={dau} />;
  return <BuocBa p={p} keep={keep} unlock={unlock} unlocked={unlocked} read={read} dau={dau} />;
}

const NOI = { ca: 'send the whole file', 'bo-secret': 'send it without the API_SECRET line', 'tu-xoa': 'send it in a message that deletes itself', mau: 'send a template with the private lines blank' };
const MO_DAU = {
  ca: 'You sent the whole file. However decent the person at the other end is, the key has left your hands.',
  'bo-secret': 'You removed one dangerous line and missed a more dangerous one. The access token you got with the OTP is what places orders.',
  'tu-xoa': 'The message deleted itself, but the copy on the freelancer’s laptop didn’t.',
  mau: 'That was the right choice. A template keeps the parameters, and whoever runs it fills in their own key.',
};
const CON = [
  { ten: 'The API has two sides, data and trading, p. 234', con: true, y: 'Still true, and a sensible way to split access between your programs.' },
  { ten: 'Confirming with an OTP, p. 235', con: true, y: 'Still needed, but now for permission to place orders.' },
  { ten: 'Signing up at a branch office, p. 234', con: false, y: 'SSI now has an online registration page, though two of its own guides say different things.' },
  { ten: 'Clicking the “key” icon in iBoard to get four strings, pp. 234–235', con: false, y: 'You now create the key on the developer site and get two strings.' },
];

export default function Lesson62() {
  return (
    <LessonShell id={62}
      intro={
        <div class="prose">
          <p>It’s 9:40. You’ve just created an <Term k="khoaapi">API key</Term> at your broker and entered an <Term k="otp">OTP</Term> to get an access token, the string that lets your program place orders. There is 40 million VND in the account. The key, the token and the parameters of your <Term k="thuattoan">algorithm</Term> are all in one config file.</p>
          <p>A freelancer who works for your desk sends you a message: “Can I have your config file? I’ll do a test run for you. I have to push the code to our shared repo before 10:00.”</p>
          <p class="fine">The keys in this lesson are fake. This site will never ask for your real key or password.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'What do you send him?',
        options: [
          { id: 'ca', text: 'The whole file. I know him, and it’s only one test run' },
          { id: 'bo-secret', text: 'The file without the API_SECRET line, everything else unchanged' },
          { id: 'tu-xoa', text: 'The whole file, in a message that deletes itself after a minute' },
          { id: 'mau', text: 'A template: parameters filled in, private lines left blank' },
        ],
        say: (g) => NOI[g],
      }}
      sim={(p) => <LoKhoa {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p>The book lists what SSI’s <Term k="api">API</Term> offered as of 31 March 2023, in two parts (<Page n="234" />). Fast Connect Data gives you live prices, past <Term k="ohlcv">OHLC</Term> data and index data. Fast Connect Trading places, changes and cancels orders, shows your account and portfolio, and streams the status of your orders. A leak on the data side is a nuisance. A leak on the trading side costs you money. So give each program only the access it needs.</p>
          <p>The access key in the book is made of four strings. You create it in iBoard and confirm with an OTP. The book tells you to save it (<Page n="235" />), but not that ConsumerSecret and PrivateKey have to stay secret, or what to do if they leak. Before you create a key, find out how to revoke it.</p>
          <p>A thief doesn’t have to withdraw anything. Making your account trade at bad prices against theirs is enough to take your money.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <ConDung dong={CON} />
          <HienNay k="ssi-api-dang-ky" />
          <HienNay k="ssi-api-khoa" />
          <HienNay k="ssi-api-v2-ngung" />
        </>
      }
    />
  );
}
