import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { Bars, XepThe } from '../../ui/hinh.jsx';
import { GhiBan } from '../../ban/ban.jsx';
import { num, pct, signed } from '../../core/format.js';
import { BANG, DAO, DUNG, LECH, MOC, NGUOC, PHI, SEED, SO_TT, THE, congDon, quanSat, tb, tienLuat } from './mo-phong.js';
import Canh from './canh.jsx';
import { useTien, useTron } from '../../core/nhip.js';
import ND from './noi-dung.js';
import './b25.css';

const PHIA = { q: 'keeps rising', h: 'turns back down' };
const CHUYEN = {
  q: 'It makes sense, too. Everyone remembers the last five days, and people who haven’t bought are afraid of missing out, so money keeps coming in.',
  h: 'It makes sense, too. People who already bought are overconfident and borrowing to buy more, so it only takes a few of them cashing out for the price to drop.',
};
const LAM = { da: 'buy into the rise', nguoc: 'bet against the rise', haimuoi: 'follow the majority of 20 past cases', chat: 'go with the bigger camp in the chat' };
const PHIEU = {
  da: 'You chose to buy into the rise, which is wrong for this market. The first 20 cases still backed you up.',
  nguoc: 'You chose to bet against the rise, which is right for this market. If you had trusted the first 20 cases, though, you would probably have dropped the idea.',
  haimuoi: 'You chose to look at 20 cases and follow the majority. Here the price kept rising in 13 of the first 20, so the majority pointed the wrong way.',
  chat: 'You chose to follow the group chat. But everyone in it saw the same five days you did. Asking more people doesn’t give you more data.',
};

const ghiSau = (tin, k) => { const m = MOC.filter((_, i) => tin[i] === k); return m.length === MOC.length ? 'your choice all four times' : m.length ? `your choice at ${m.map((x) => num(x)).join(', ')} cases` : 'you never chose this'; };

function DuLieu({ guess, play, keep }) {
  const tin = play.tin ?? '', b = tin.length, xong = b === 4, i = Math.min(b, 3), n = MOC[i], kq = useRef(null);
  const d = useMemo(() => quanSat(SEED, -LECH), []);
  // Mở thêm dữ liệu thì đường trung bình chạy tiếp từ mốc cũ, và các thanh ở phần kết dài dần ra.
  const denN = Math.exp(useTron(Math.log(n), b, 900)), p = useTien(b, 900);
  const m = tb(d, n), tang = d.slice(0, n).filter((x) => x > 0).length, truoc = tin[b - 1];
  const chon = (k) => { keep({ ...play, tin: tin + k }); if (b === 3) setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };
  const doi = [...tin].filter((x, j) => j && x !== tin[j - 1]).length;
  return (
    <div class="board">
      <div class="board-head"><h3>{num(n)} earlier cases like this one</h3><span>Simulated data</span></div>
      <div class="stats b25-hai">
        <Stat label="Average over the next five days" value={`${signed(m, 1)}%`} note={`single cases swing by about ${DAO}%`} />
        <Stat label="Cases that kept rising" value={`${num(tang)} of ${num(n)}`} note={pct(tang / n)} />
      </div>
      <figure class="solo">
        <figcaption>Running average as each case is added. The yellow line is zero.</figcaption>
        <LineChart height={220} label={`After ${n} cases, the average is ${signed(m, 1)}%`} refs={[0]}
          series={[{ id: 'tb', name: 'average', tone: 'white', points: congDon(d, n) }]} den={denN < n - 0.5 ? denN : undefined} tipX={(x) => <em>{num(x)} cases</em>}
          x={{ min: 3, max: 500, log: true, ticks: [5, 20, 100, 500], fmt: num, label: 'Cases seen' }}
          y={{ min: -2.4, max: 6, ticks: [-2, 0, 2, 4, 6], fmt: (x) => `${signed(x, 0)}%`, tip: (x) => `${signed(x, 1)}%` }} />
      </figure>
      {truoc && !xong && <p class="b25-chuyen">After {num(MOC[b - 1])} cases you decided that <b>the price {PHIA[truoc]}</b>. {CHUYEN[truoc]} Now you have {num(n)} cases.</p>}
      {!xong && (
        <>
          <p class="b25-hoi">Going by the numbers so far, what does the price do after five up days in a row?</p>
          <div class="actions">
            <button type="button" class="btn led solid" onClick={() => chon('q')}>Keep rising</button>
            <button type="button" class="btn led solid" onClick={() => chon('h')}>Turn back down</button>
          </div>
        </>
      )}
      {xong && (
        <div class="verdict" tabIndex={-1} ref={kq}>
          <p><b>The truth about this market: after five up days the price turns back down, by {num(LECH, 1)}% on average.</b> {doi ? `You changed your mind ${doi === 1 ? 'once, and for both answers' : doi === 2 ? 'twice, and every time' : `${doi} times, and every time`} there was a sensible psychological story ready to back you up.` : tin[0] === 'h' ? 'You stuck to one answer throughout, even though the first 20 cases pointed the other way.' : 'You stuck to one answer throughout, even after the numbers had changed direction.'}</p>
          <p class="b25-cach-nho">{PHIEU[guess]}</p>
          <p class="b25-cach-nho">Suppose you turned one of the two answers into a rule and ran it 100 times, with 100 million VND each time. On average you would make or lose:</p>
          <Bars label="Profit or loss of each rule, in millions of VND" max={100} tien={p} fmt={(v) => `${signed(v)} million`} rows={['q', 'h'].map((k) => ({ id: k, ten: k === 'q' ? 'Buy in' : 'Bet against it', note: ghiSau(tin, k), v: tienLuat(k), tone: tienLuat(k) > 0 ? 'up' : 'down' }))} />
          <p class="hint">The right rule earns {num(LECH, 1)}% each time. Take away {num(PHI, 2)}% in taxes and fees for a <Term k="vonggiaodich">round trip</Term> (<Page n="31" />) and {num(LECH - PHI, 2)}% is left. The wrong rule loses both amounts. We pretend here that you can sell first and buy back later, which you can’t yet do with Vietnamese stocks.</p>
          <p class="b25-cach-nho">This market was picked because its first 20 cases point the wrong way. How unusual is that? Here are {num(SO_TT)} randomly generated markets. In half of them the price keeps rising, and in the other half it turns back. This is how many lead you to the wrong answer:</p>
          <Bars label="Share of markets that point to the wrong answer" max={0.5} tien={p} fmt={(v) => pct(v, v < 0.01 ? 1 : 0)} rows={MOC.map((x) => ({ id: x, ten: `${num(x)} cases`, v: NGUOC[x] / SO_TT, tone: 'white' }))} />
          <p class="hint">The {num(LECH, 1)}% average move and the {DAO}% swings are made-up numbers.</p>
        </div>
      )}
    </div>
  );
}

const NHOM = [
  { id: 'nt', ten: 'More data would fix it', y: 'The reasoning is wrong' },
  { id: 'cx', ten: 'Needs a rule to stop it', y: 'They know better and do it anyway' },
];
function Loi({ play, keep, unlock, unlocked, read }) {
  const xep = play.xep ?? {}, cham = play.cham, du = THE.every((t) => xep[t.id]), kq = useRef(null);
  const dung = THE.filter((t) => xep[t.id] === DUNG[t.id]).length;
  const chamDi = () => { keep({ ...play, cham: true }); unlock(); setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };
  return (
    <>
      <div class="lead b25-cach">
        <h2>So what is psychology good for?</h2>
        <p>It tells you who is making a mistake and how to fix it. Sort the eight quotes below. Which ones just need more data, and which ones need a rule to stop them?</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Eight quotes from the group chat</h3><span>{cham ? `${dung} of ${THE.length} correct` : 'Pick a group for each one'}</span></div>
        <XepThe the={THE} nhom={NHOM} xep={xep} khoa={cham} onXep={(t, g) => keep({ ...play, xep: { ...xep, [t]: g } })}
          dung={cham ? DUNG : undefined} loi={Object.fromEntries(THE.map((t) => [t.id, t.loi]))} />
        {!cham && <div class="actions"><button type="button" class="btn led solid" disabled={!du} onClick={chamDi}>Check my answers</button></div>}
        {cham && (
          <div class="verdict" tabIndex={-1} ref={kq}>
            <p>You got {dung} of {THE.length} right. Data fixes the first group. The second group needs a rule written in advance and an algorithm to carry it out, because nobody listens to numbers when emotions run high. In the table below, belief perseverance (clinging to what you already believe) and processing errors (handling information badly) are the two kinds of <Term k="nhanthuc">cognitive error</Term>.</p>
            {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>}
            <div class="b25-bang">
              <TableView title="See all 14 biases in the book" head={['Bias', 'Type', 'What it looks like', 'Page']} rows={BANG} />
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function Phong(p) {
  const play = p.play ?? {}, q = { ...p, play };
  return (
    <>
      <div class="lead">
        <h2>Look at what happened before</h2>
        <p>This stock has risen five days in a row many times. You’ll see what the next five days brought, a few cases at first and then more. At each stop you have to commit to an answer.</p>
      </div>
      <DuLieu {...q} />
      {play.tin?.length === 4 && <Loi {...q} />}
      {!p.unlocked && <p class="fine">The explanation opens once you’ve been through all four stops and sorted the eight quotes.</p>}
    </>
  );
}

const MO_DAU = {
  da: 'You chose to buy into the rise. The book calls this the price momentum hypothesis.',
  nguoc: 'You chose to bet against the rise. The book calls this the mean-reversion hypothesis.',
  haimuoi: 'You chose to ask the data. That’s the right idea, but 20 cases are too few: in three markets out of ten they mislead you.',
  chat: 'You chose to follow the group chat. Going with the crowd because it feels safe is a form of regret aversion.',
};

export default function Lesson25() {
  return (
    <LessonShell id={25}
      intro={
        <div class="prose">
          <p>A stock has just gone up five days in a row, and your group chat is buzzing. Some say buy now before you miss out. Others say it has gone too far and is about to drop. Both sides back it up with crowd psychology.</p>
          <p>You have to write a rule for your algorithm, so it knows what to do the next time a stock rises five days in a row.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Which rule do you write?',
        options: [
          { id: 'da', text: 'Buy in: everyone fears missing out, so it keeps rising' },
          { id: 'nguoc', text: 'Bet against it: the excitement is overdone, so it must fall' },
          { id: 'haimuoi', text: 'Look at 20 earlier cases and follow the majority' },
          { id: 'chat', text: 'Go with the bigger camp in the group chat' },
        ],
        say: (g) => LAM[g],
      }}
      sim={(p) => <Phong {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p><Term k="hanhvi">Behavioral finance</Term> starts from the fact that few people can weigh all the information, so most settle for a choice that is good enough (<Page n="72" />). Here it can explain either side. People easily remember the recent rise (<Term k="sanco">availability bias</Term>) and would regret missing out, which feeds <Term k="quantinh">price momentum</Term> (<Page n="80" />). Then the same people get overconfident and buy on <Term k="marginvay">margin</Term>. The price overshoots, and that opens the door to <Term k="hoiquy">mean reversion</Term> (<Page n="80–81" />).</p>
          <p>A story like that is only a starting point. The book is clear that it can’t predict the future. It just helps you form a more reasonable hypothesis (<Page n="79" />). Choosing the direction is a job for data, and lots of it.</p>
          <p>The book sorts biases into two groups. Better information can fix <Term k="nhanthuc">cognitive errors</Term> (<Page n="73" />). With <Term k="camxuc">emotional biases</Term>, people can usually only notice them and learn to live with them (<Page n="77" />). This lesson adds one more remedy: write the rule in advance and give it to an algorithm, which has no feelings to get in the way.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>That’s the end of Chapter II. Before you move on to data, add one more entry to your desk log: whose mistakes does your algorithm make money from?</p>
          <GhiBan k="aiTra"><p class="hint">Think about the rule you’re using now. You don’t have to be sure yet.</p></GhiBan>
          <p class="fine">The book’s table says regret aversion leads people to “engage in hedging behaviors” (<Page n="79" />). It should say herding, which means doing what everyone else does because it feels safer.</p>
          <HienNay k="ban-khong" gon />
        </>
      }
    />
  );
}
