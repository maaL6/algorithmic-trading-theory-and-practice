import { useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Rich, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { cho, LUAT, saiCua, THU } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b07.css';

const NGUOI = { lai: 'Strategist', lenh: 'Execution trader' };
const SAY = { lai: 'give it to the strategist', lenh: 'give it to the execution trader', 'ca-hai': 'have both of them discuss it again', bam: 'buy it all with one click' };
const THU1 = {
  lenh: ['You gave it to the right person.', 'The execution trader doesn’t ask why. He slices 1,000,000 shares into thousands of small orders and spreads them from morning to afternoon. By the close the fund has all its shares, at close to the day’s average price.'],
  lai: ['You gave it to the wrong person.', 'The strategist reviews the company, finds a stock he likes better and asks to switch. The fund answers that it has already decided. By the close, nobody has bought a single share.'],
  'ca-hai': ['You lost half a day.', 'The two of them spend the morning debating whether to buy, when the fund had already decided. In the afternoon they have to rush, and the price gets pushed up. The execution trader could have done this alone.'],
  bam: ['You just overpaid.', 'One big order takes everything the cheap sellers had, then has to buy from more expensive ones. The fund gets its shares, but at a price well above the one you saw when you clicked. This was a job for the execution trader.'],
};
const n = (ds) => ds.map((x) => `${x}`).join(', ').replace(/, (\d+)$/, ' and $1');

function HopThu({ guess, play, keep, unlock, unlocked, read }) {
  const giao = play?.giao ?? [], den = play?.den ?? 2, luat = play?.luat ?? [];
  const [chac, setChac] = useState(null);
  const ketQua = useRef(null), bang = useRef(null);
  const thu = THU.find((t) => t.id === den);
  const da = giao[den - 2];
  const toi = (r) => setTimeout(() => r.current?.focus({ preventScroll: true }), 0);

  const dua = (ai) => { keep({ den, giao: [...giao, { n: ai, c: chac === 'chac' }] }); setChac(null); toi(ketQua); };
  const tiep = () => { keep({ den: den + 1 }); toi(den === 8 ? bang : ketQua); };
  const thu1Dung = guess === 'lenh';
  const chamXong = giao.map((g, i) => ({ ...g, t: THU[i + 1], ok: g.n === cho(THU[i + 1]) }));
  const dung = chamXong.filter((x) => x.ok).length + (thu1Dung ? 1 : 0);
  const chacMaSai = chamXong.filter((x) => x.c && !x.ok);
  const [mo, d1] = THU1[guess];
  const saiNay = luat.length ? saiCua(luat[luat.length - 1]) : [];

  return (
    <>
      <div class="lead">
        <h2>The other seven emails</h2>
        <p><b>Email 1: {mo}</b> {d1}</p>
      </div>
      {thu && (
        <div class="b07-thu">
          <p class="b07-so">Email {den} of 8</p>
          <p class="b07-chu"><Rich text={thu.chu} /></p>
          {!da ? (
            <>
              <Segments label="How sure are you?" value={chac} onChange={setChac} options={[{ v: 'doan', ten: 'Guessing' }, { v: 'chac', ten: 'Sure' }]} />
              <div class="actions">
                <button type="button" class="btn" disabled={!chac} onClick={() => dua('lai')}>Give it to the strategist</button>
                <button type="button" class="btn" disabled={!chac} onClick={() => dua('lenh')}>Give it to the execution trader</button>
              </div>
              {!chac && <p class="fine">Say how sure you are first, then hand the job over.</p>}
            </>
          ) : (
            <div class="b07-kq" tabIndex={-1} ref={ketQua}>
              <p><b>{da.n === cho(thu) ? `Right, this one is for the ${NGUOI[da.n].toLowerCase()}.` : `Wrong person. This one is for the ${NGUOI[cho(thu)].toLowerCase()}.`}</b> {da.n === cho(thu) ? thu.dung : thu.sai}</p>
              <button type="button" class="btn" onClick={tiep}>{den === 8 ? 'That’s all the emails. Find a sorting rule' : `Open email ${den + 1}`}</button>
            </div>
          )}
        </div>
      )}
      <div class="b07-ghe">
        {['lai', 'lenh'].map((k) => (
          <section key={k} aria-label={NGUOI[k]}>
            <h3>{NGUOI[k]}</h3>
            <ul>{THU.filter((t) => cho(t) === k && (t.id === 1 || t.id < den || (t.id === den && da))).map((t) => <li key={t.id}><b>{t.id}</b><span>{t.tom}</span></li>)}</ul>
          </section>
        ))}
      </div>
      {!thu && (
        <div class="board">
          <div class="board-head"><h3>Find a rule that sorts all eight</h3><span>Made-up situation</span></div>
          <p class="lead-in" tabIndex={-1} ref={bang}>You sorted {dung} of 8 emails correctly. {chacMaSai.length ? `You said you were sure about ${chacMaSai.length === 1 ? 'one' : chacMaSai.length} that you got wrong: ${chacMaSai.length === 1 ? 'email' : 'emails'} ${n(chacMaSai.map((x) => x.t.id))}.` : 'You were never sure and wrong at the same time.'} More emails will come tomorrow, so you need a rule that keeps working. Pick one and test it on these eight.</p>
          <div class="b07-luat" role="group" aria-label="Rules to test">
            {LUAT.map((l) => {
              const daThu = luat.includes(l.id), sai = saiCua(l.id);
              return <button key={l.id} type="button" class="btn led" aria-pressed={luat[luat.length - 1] === l.id} onClick={() => { keep({ den, luat: [...luat.filter((x) => x !== l.id), l.id] }); if (!sai.length) unlock(); }}>
                <span>{l.ten}</span><small>{daThu ? (sai.length ? `${sai.length} wrong` : 'all 8 right') : 'not tested'}</small></button>;
            })}
          </div>
          {luat.length > 0 && <ThuLuat id={luat[luat.length - 1]} />}
          {luat.length > 0 && (
            <div class="verdict">
              {unlocked
                ? <><p>{saiNay.length > 0 && `The rule you just tested gets emails ${n(saiNay)} wrong. `}<b>The rule that works asks whether what to trade, and how much, was settled before the algorithm runs.</b> If it was, the job is execution. If it wasn’t, the job is strategy, however often the email says “place.”</p>
                  <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div></>
                : <p>This rule gets emails {n(saiNay)} wrong. Try another one.</p>}
            </div>
          )}
        </div>
      )}
      {!unlocked && <p class="fine">The explanation opens once you find the rule that sorts all eight.</p>}
    </>
  );
}

function ThuLuat({ id }) {
  const l = LUAT.find((x) => x.id === id);
  const ten = { lai: 'strategy', lenh: 'execution' };
  return (
    <div class="b07-bang"><NhatKy label={`Test of the rule: ${l.ten}`} cot={['Email', 'Belongs to', 'Rule says', 'Result']}
      dong={THU.map((t) => { const x = l.xep(t), ok = x === cho(t); return { id: t.id, tone: ok ? 'mo' : '', o: [`${t.id}. ${t.tom}`, ten[cho(t)], ten[x], ok ? 'right' : <b>wrong</b>] }; })} /></div>
  );
}

export default function Lesson07() {
  return (
    <LessonShell id={7}
      intro={
        <div class="prose">
          <p>Two people work on your desk. The strategist decides which stocks to trade, when, and how much. The execution trader takes it from there. He <Term k="datlenh">places the orders</Term> and tries to get the best price.</p>
          <p>There are eight emails in the inbox this morning. Give one to the wrong person, and either no order goes out all day or money pours into a stock nobody chose. Here is the first one:</p>
          <p class="b07-trich">{THU[0].chu}</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Who gets this email?',
        options: [
          { id: 'lai', text: 'The strategist, because buying cheaper is a profit too' },
          { id: 'lenh', text: 'The execution trader, because all that’s left is how to buy' },
          { id: 'ca-hai', text: 'Both of them, to talk it through again' },
          { id: 'bam', text: 'Nobody. One click and it’s bought' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <HopThu {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 'lenh' && 'You gave the first email to the right person, and the same reason works for all eight. '}
            {g === 'lai' && 'Buying cheaper does save money, so it’s easy to call it a profit. '}
            {g === 'ca-hai' && 'Talking it through again sounds careful, but the decision to buy had already been made. '}
            {g === 'bam' && 'One click is quick, but a big order drives up the price it pays. '}
            Every investment has two stages: deciding what to buy or sell, then executing the order. Each stage has its own type of algorithm (<Page n="22" />).
          </p>
          <p>Profit-seeking algorithms decide which securities to trade, when, and in what volume. <Term k="thucthi">Execution algorithms</Term> take that decision and work on getting a good price, mostly for large orders (<Page n="22–23" />). A complete algorithm can do both.</p>
          <p>The first type gets more attention, but finding one that stays profitable is hard, so most of them run on a small scale. The second type is easier to build and more stable, and funds use it on a large scale (<Page n="23" />).</p>
          <p>The book lists five kinds of execution algorithm (<Page n="23" />). Some slice an order by a preset rule (<Term k="pov">POV</Term>, <Term k="twap">TWAP</Term>, <Term k="vwap">VWAP</Term>). Others look for liquidity, stay close to the market price at the moment the order came in, trade in <Term k="khopan">dark pools</Term>, or choose which exchange to send each order to. In later chapters, when the book just says “algorithm,” it means the profit-seeking type (<Page n="23" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={<p>The algorithm you pick in lesson 12 has these two parts as well. The strategy part is the hypothesis you choose. Lesson 8 will ask you about the execution part.</p>}
    />
  );
}
