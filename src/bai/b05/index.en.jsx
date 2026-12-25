import { useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Slider } from '../../ui/dieu-khien.jsx';
import { NhatKy, XepThe } from '../../ui/hinh.jsx';
import { GhiBan } from '../../ban/ban.jsx';
import { num, signed } from '../../core/format.js';
import { batNgo, cuaBan, DE_XUAT, DIEM, DUNG, MAY, MAY_MOT_MINH, NHOM, SO_GUI } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b05.css';

const mau = (x) => (x > 0 ? 'up' : x < 0 ? 'down' : '');
const diem = (x) => `${signed(x)} ${Math.abs(x) === 1 ? 'point' : 'points'}`;
const NGO = {
  gui: 'You thought it would wait for you. It sent orders with real money.',
  im: 'You thought it had things covered. It did nothing.',
  nham: 'You were right about whether it sends orders, but wrong about who makes the decision.',
};

function SapXep({ guess, play, keep }) {
  const xep = play?.xep ?? {}, vang = !!play?.vang, du = MAY.every((m) => xep[m.id]);
  const kq = useRef(null);
  const di = () => { keep({ vang: true }); setTimeout(() => { kq.current?.focus({ preventScroll: true }); kq.current?.scrollIntoView({ block: 'start' }); }, 0); };
  const ngo = MAY.filter((m) => batNgo(m.id, xep[m.id]));
  return (
    <>
      <div class="board-head"><h3>Read the manual, then sort</h3><span>Simulated</span></div>
      <p class="lead-in">Ask two questions about each one. Who decides on the trade, and who places the order?</p>
      <XepThe the={MAY} nhom={NHOM} xep={xep} khoa={vang} dung={vang ? DUNG : undefined} onXep={(t, n) => keep({ xep: { ...xep, [t]: n } })} />
      {!vang && (
        <div>
          <div class="actions"><button type="button" class="btn led solid" disabled={!du} onClick={di}>Leave from 9:00 to 11:00</button></div>
          {!du && <p class="hint" style={{ marginTop: '8px' }}>Sort all seven before you go.</p>}
        </div>
      )}
      {vang && (
        <section class="b05-phan" ref={kq} tabIndex={-1} aria-label="The two hours you were away">
          <h3>It’s 11:00 and you’re back</h3>
          <p class="lead-in"><b>{SO_GUI} of them sent orders with real money.</b> You guessed {guess}{guess === SO_GUI ? ', which is exactly right' : ''}. {ngo.length ? `You had ${ngo.length} of the seven in the wrong group.` : 'You had all seven in the right group.'}</p>
          <ul class="b05-sang">
            {MAY.map((m) => {
              const b = batNgo(m.id, xep[m.id]);
              return (
                <li key={m.id} class={b ? 'b05-ngo' : ''}>
                  <b>{m.ten}</b>
                  <span>{m.gui ? <b>Sent real orders</b> : 'Sent nothing'}</span>
                  <div><p>{m.sang}</p>{b && <p><b>{NGO[b]}</b> The right group is “{NHOM.find((n) => n.id === m.nhom).ten}.”</p>}<small>The book calls this type: {m.sach.toLowerCase()}.</small></div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}

function Duyet({ play, keep, unlock, read }) {
  const duyet = play?.duyet ?? [], i = duyet.length, xong = i === DE_XUAT.length;
  const kq = useRef(null), truoc = i ? DE_XUAT[i - 1] : null;
  const chon = (v) => {
    keep({ duyet: [...duyet, v] });
    if (i + 1 === DE_XUAT.length) { unlock(); setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); }
  };
  const x = DE_XUAT[i], ban = cuaBan(duyet), n = duyet.filter(Boolean).length;
  const bo = DE_XUAT.filter((_, j) => duyet[j] === false);
  const lech = ban - MAY_MOT_MINH;
  return (
    <section class="b05-phan" aria-label="Approving Advisor’s proposals">
      <h3>You keep Advisor and approve its orders for a week</h3>
      {!xong && <p class="lead-in">Advisor comes up with the trades, and you approve them or skip them. It only looks at prices. You can also read the news.</p>}
      {!xong && (
        <div class="b05-de">
          <p class="hint">Proposal {i + 1} of {DE_XUAT.length}, {x.luc}</p>
          <p class="b05-lenh">{x.huong} 1 contract at {num(x.gia, 1)}</p>
          <p>{x.tin}</p>
          <div class="b05-hai"><button type="button" class="btn led solid" onClick={() => chon(true)}>Approve</button><button type="button" class="btn led" onClick={() => chon(false)}>Skip</button></div>
        </div>
      )}
      {truoc && !xong && <p role="status">You {duyet[i - 1] ? 'approved' : 'skipped'} the last proposal, and it came out at <b class={mau(truoc.kq)}>{diem(truoc.kq)}</b>. The trades you approved add up to <b class={mau(ban)}>{diem(ban)}</b> so far.</p>}
      {xong && (
        <>
          <div class="stats b05-ba">
            <Stat label="Trades you approved" value={diem(ban)} tone={mau(ban)} note={`${n} of 8`} />
            <Stat label="All 8 proposals" value={diem(MAY_MOT_MINH)} tone={mau(MAY_MOT_MINH)} note="if nobody steps in" />
            <Stat label="The difference you made" value={diem(lech)} tone={mau(lech)} note={`${signed((lech * DIEM) / 1e6, 1)} million VND`} />
          </div>
          <NhatKy label="The eight proposals and your decisions" cot={['When', 'Result', 'You', 'News at the time']}
            dong={DE_XUAT.map((d, j) => ({ id: j, tone: duyet[j] ? '' : 'mo', o: [d.luc, <b class={mau(d.kq)}>{signed(d.kq)}</b>, duyet[j] ? 'approved' : 'skipped', d.tin] }))} />
          <div class="verdict" tabIndex={-1} ref={kq}>
            <p><b>{n === 8 ? 'You approved everything, so your result is the same as Advisor’s.' : n === 0 ? 'You approved nothing, so your result is 0.' : `Your result is ${diem(ban)}. Approving all 8 would have given you ${diem(MAY_MOT_MINH)}.`}</b> {n === 8 ? 'Tapping OK eight times was no different from letting it send the orders itself.' : `The ${bo.length === 1 ? 'one proposal' : `${bo.length} proposals`} you skipped ${bo.length === 1 ? 'came to' : 'add up to'} ${diem(bo.reduce((s, d) => s + d.kq, 0))}.`}</p>
            <p style={{ marginTop: '10px' }}>{duyet[5] ? 'Wednesday afternoon’s trade lost 9 points on the rate news. The algorithm doesn’t read news, so this is where a person can help.' : 'You skipped Wednesday afternoon’s trade and avoided a 9-point loss. The algorithm doesn’t read news, so this is where a person can help.'} {duyet[3] ? '' : `But on Tuesday afternoon, right after two losses in a row, you ${duyet[5] ? '' : 'also '}skipped a trade that made 10 points.`} Your balance alone won’t tell you which calls helped and which hurt. For that you need a record of the trades you skipped, too.</p>
            <div class="actions" style={{ marginTop: '14px' }}><button type="button" class="btn led solid" onClick={read}>See why</button><button type="button" class="btn led" onClick={() => keep({ duyet: [] })}>Redo this week</button></div>
          </div>
        </>
      )}
    </section>
  );
}

function BanThu(p) {
  const { play, unlocked } = p;
  return (
    <>
      <div class="lead">
        <h2>Seven “robots” on your desk</h2>
        <p>Ignore the slogans. Read what each product really does and put it in one of the four groups. Then you leave for two hours, and we see what happens.</p>
      </div>
      <div class="board">
        <SapXep {...p} />
        {play?.vang && <Duyet {...p} />}
      </div>
      <p class="fine">{!play?.vang ? 'The seven products are made up for this lesson.' : 'The seven products, the eight proposals and their results are made up for this lesson. One point is worth 100,000 VND per contract, and fees are already taken out.'}{unlocked && ' Eight trades are far too few to judge an algorithm. They are here to show why you log the software’s proposals and your own decisions separately.'}</p>
      {!unlocked && <p class="fine">{play?.vang ? 'Go through all eight proposals to open the explanation.' : 'The next part opens once you’ve sorted all seven and left for your two hours.'}</p>}
    </>
  );
}

export default function Bai05() {
  return (
    <LessonShell id={5}
      intro={
        <div class="prose">
          <p>Seven vendors want to sell your desk some software. Every one of them calls it an “algorithmic trading robot.”</p>
          <ul class="b05-rao">{MAY.map((m) => <li key={m.id}><b>{m.ten}</b><span>{m.rao}</span></li>)}</ul>
          <p>You install all seven and connect them to your real account. Tomorrow morning you have to be out from 9:00 to 11:00, without your phone.</p>
        </div>
      }
      slip={{
        title: 'How many of them will send orders with real money while you’re out?',
        initial: 7,
        render: ({ value, onChange, disabled }) => <Slider id="phieu-so-may" label="Products that keep sending orders" min={0} max={7} step={1} fmt={(v) => `${v} of 7`} value={value} onInput={onChange} disabled={disabled} />,
        say: (g) => `${g} of the 7 keep sending orders`,
      }}
      sim={(p) => <BanThu {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{g === SO_GUI ? `You guessed ${g}, and ${SO_GUI} it was.` : `You guessed ${g}. That morning it was ${SO_GUI}.`} {g > SO_GUI ? 'When everything is sold as a “robot,” it’s easy to count too many.' : g < SO_GUI ? 'At least one of them promised you the driver’s seat and still traded on its own.' : 'The names don’t help. You have to ask who places the order.'} Apart from Iron Will, all of these are what the book calls semi-automated trading. The computer brings speed, stability and accuracy, while a person is mainly responsible for the decisions (<Page n="13" />).</p>
          <p>People in Vietnam often mistake a <Term k="boloc">stock screener</Term> for <Term k="thuattoan">algorithmic trading</Term>. By the book’s estimate, a professional investor who is good with Excel can build a decent screener in 2 days. A complete trading system takes several years (<Page n="13" />).</p>
          <p>Software with adjustable <Term k="thamso">parameters</Term> misleads you the other way. You see a slider and assume somebody has to be there to move it. If nobody does, it can run fully automated on its default settings (<Page n="14" />).</p>
          <p>With software that makes proposals, keep two records: the signals it gave and the decisions you made. If either one is missing and you lose money, you can’t tell whether to fix the algorithm or the way you approve trades.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <GhiBan k="mucTuDong"><p>If you choose to approve orders yourself, every proposal needs two entries from now on: what the algorithm suggested and what you did. In this lesson you know that all eight proposals came to {diem(MAY_MOT_MINH)} only because the ones you skipped were logged too.</p></GhiBan>
          <HienNay k="dnse-ami-tradingview" />
        </>
      }
    />
  );
}
