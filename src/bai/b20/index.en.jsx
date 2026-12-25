import { useMemo, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Slider } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { money, num, pct, signedPct } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { CHET, CHO_PHEP, HO_SO, HOI, luot, NEN_KY, PHI_HD, rong, SO_LUOT, TEN_TRE, TRA_LOI, TRE, VON, xacSuatLo } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b20.css';

const le = (x) => { const d = Math.abs(x * 100); return d >= 1 ? 1 : Math.abs(d * 100 - Math.round(d * 100)) < 1e-6 ? 2 : 3; };
const phanTram = (x) => signedPct(x, le(x));
const chenh = (h) => pct(h.ho, le(h.ho) === 1 ? 0 : 2);
const lo = (q) => pct(q, q < 0.1 ? 1 : 0);
const VN_GIAM = 0.03, MUA_THAP = 1240, RO = 1250;
const loMotLeg = VON * ((RO * (1 - VN_GIAM)) / MUA_THAP - 1 - PHI_HD);

const SAU_LAM = {
  btc: `On paper you now have ${money(VON * (1 + rong(HO_SO[0])))}. But it’s in won, in a South Korean account, with no way to bring it home. Your desk has no cash left, so there won’t be a second round.`,
  'hai-san': `Each round makes ${money(VON * rong(HO_SO[1]))}. That doesn’t sound like much, but the money is back by the end of the day and you can do it again tomorrow.`,
  cao: `After costs you lose ${money(-VON * rong(HO_SO[2]))}. Every extra round loses that much again.`,
  thap: `You could only buy the futures. That makes this a bet on rising prices: if the VN30 is down ${pct(VN_GIAM)} by the expiry date, you lose about ${money(-loMotLeg)}.`,
};
const SAU_BO = {
  btc: 'The 50% gap was real, but there was no way to bring the money back. Your 1 billion VND is still at home.',
  'hai-san': `That’s the one you could have done from start to finish. You miss out on ${money(VON * rong(HO_SO[1]))} each round.`,
  cao: `Good call. A gap of 0.32% doesn’t cover costs of 0.375%, so you avoided losing ${money(-VON * rong(HO_SO[2]))}.`,
  thap: 'Good call. To collect this gap you’d have to sell the basket of stocks, and you don’t own it.',
};
const VUONG = { btc: 'The money can’t come back', 'hai-san': 'Nothing', cao: 'Costs exceed the gap', thap: 'Can’t sell the expensive side' };
const VI_SAO = { btc: 'the money can’t come back', cao: 'the costs are bigger than the gap', thap: 'you can’t sell the expensive side' };

function Desk({ guess, play, keep, unlock, unlocked, read }) {
  const { hoi = {}, ky = {}, tre = [], luat } = play ?? {};
  const xong = HO_SO.filter((h) => ky[h.id] !== undefined).length, het = xong === HO_SO.length;
  return (
    <>
      <div class="lead">
        <h2>Four deals, two questions each</h2>
        <p>All you see at first is the gap. To learn more you have to ask, and there’s only time for two questions before the chance is gone. You put 1 billion VND into each deal you take.</p>
      </div>
      {HO_SO.slice(0, xong + 1).map((h, i) => <CoHoi key={h.id} h={h} i={i} hoi={hoi} ky={ky} keep={keep} />)}
      {het && <TongKet ky={ky} guess={guess} />}
      {het && <HaiLeg tre={tre} luat={luat} keep={keep} unlock={unlock} unlocked={unlocked} read={read} />}
      <p class="fine">{!het ? <>The prices here are simulated, but the 50% gap for bitcoin comes from the book (<Page n="59" />).{ky.btc !== undefined && ' The difficulty of moving money out of South Korea isn’t in the book.'} Once you’ve decided on all four deals, you’ll see where the other numbers come from.</> : <>The 50% for bitcoin and the 0.35% cost for stocks come from the book (<Page n="31, 59" />, 2022–2023 figures). The difficulty of moving money out of South Korea comes from outside the book. All other prices, costs and times are assumptions made for teaching. We picked a random seed whose {SO_LUOT} simulated rounds land close to the odds the formula gives.</>}</p>
    </>
  );
}

function CoHoi({ h, i, hoi, ky, keep }) {
  const da = hoi[h.id] ?? [], quyet = ky[h.id], roi = quyet !== undefined, con = 2 - da.length;
  return (
    <section class={`board ${i ? 'b20-viec' : ''}`} aria-label={h.ten}>
      <div class="board-head"><h3>Deal {i + 1}: {h.ten}</h3><span>{roi ? (quyet ? 'You took it' : 'You passed') : con ? `${con} ${con === 1 ? 'question' : 'questions'} left` : 'No questions left'}</span></div>
      <p class="b20-ho"><b class="tc">{chenh(h)}</b><span>{h.y}</span></p>
      <div class="b20-hoi">
        {HOI.filter((q) => !roi || q.id === (CHET[h.id] ?? 'phi')).map((q) => (da.includes(q.id) || roi
          ? <div key={q.id}><small>{q.ten}{!da.includes(q.id) && ' (you didn’t ask this)'}</small>{TRA_LOI[h.id][q.id]}</div>
          : <button key={q.id} type="button" disabled={con === 0} onClick={() => keep({ hoi: { ...hoi, [h.id]: [...da, q.id] } })}>{q.ten}</button>))}
      </div>
      {!roi && <div class="actions">
        <button type="button" class="btn led solid" onClick={() => keep({ ky: { ...ky, [h.id]: true } })}>Take it with 1 billion</button>
        <button type="button" class="btn led" onClick={() => keep({ ky: { ...ky, [h.id]: false } })}>Pass on this deal</button>
        {con === 0 && <span class="hint">You’ve asked both questions. Time to decide.</span>}
      </div>}
      {roi && <p class="verdict"><b>{quyet ? 'You took the deal.' : 'You passed.'}</b> {quyet ? SAU_LAM[h.id] : SAU_BO[h.id]}</p>}
    </section>
  );
}

const DOAN = { btc: 'bitcoin in South Korea, a 50% gap', 'hai-san': 'the stock listed in two places, a 0.5% gap', cao: 'VN30 futures above the basket, a 0.32% gap', thap: 'VN30 futures below the basket, a 0.8% gap' };
function TongKet({ ky, guess }) {
  const dung = HO_SO.filter((h) => ky[h.id] === NEN_KY(h.id)).length;
  return (
    <div class="board b20-viec">
      <div class="board-head"><h3>Looking back at the four deals</h3><span>{dung} of {HO_SO.length} decisions right</span></div>
      <NhatKy label="Summary of the four deals" cot={['Deal', 'Gap', 'After costs', 'What’s in the way', 'You']}
        dong={HO_SO.map((h) => ({ id: h.id, o: [h.ten, chenh(h), phanTram(rong(h)), VUONG[h.id], ky[h.id] ? 'took' : 'passed'] }))} />
      <p class="verdict">At the start you chose <b>{DOAN[guess]}</b>. {guess === 'hai-san' ? 'It’s one of the smaller gaps, and the only one you could actually collect.' : `That one fails because ${VI_SAO[guess]}. The deal that works is the stock listed in two places, with a gap of just 0.5%.`} When a gap is small, ask about costs first. When a gap is big and still there, ask why nobody has taken it.</p>
    </div>
  );
}

function HaiLeg({ tre, luat, keep, unlock, unlocked, read }) {
  const [i, setI] = useState(TRE.indexOf(luat ?? tre[tre.length - 1] ?? 3600));
  const t = TRE[i], da = tre.includes(t), x = useMemo(() => luot(t), [t]), p = xacSuatLo(t);
  const o = useMemo(() => x.a.map((v) => (v < 0 ? 'down' : 'up')), [x]), hien = useTien(tre.length, 900) * SO_LUOT; // vừa bấm chạy thì các ô hiện dần
  const chot = () => { keep({ luat: t }); unlock(); };
  const tien = (v) => money(Math.round((v * VON) / 1e5) * 1e5);
  return (
    <div class="board b20-viec">
      <div class="board-head"><h3>Deal 2 on a day with a slow connection</h3><span>Simulated prices</span></div>
      <p class="lead-in">After costs, this deal makes 0.2% a round. Today, though, the short <Term k="chanlenh">leg</Term> goes out some time after the long leg, and the price keeps moving in between. You have to give the system a rule for when to give up and cancel. Your boss accepts at most {num(CHO_PHEP * 100)} losing rounds in 100. Find the longest delay that still meets that limit.</p>
      <div class="controls"><Slider label="Delay between the long leg and the short leg" min={0} max={TRE.length - 1} value={i} disabled={luat !== undefined} fmt={(v) => TEN_TRE[TRE[v]]} onInput={setI} /></div>
      {luat === undefined && <div class="actions">
        <button type="button" class={`btn led ${da ? '' : 'solid'}`} disabled={da} onClick={() => keep({ tre: [...tre, t] })}>{da ? 'You’ve run this delay' : `Run ${SO_LUOT} rounds, ${TEN_TRE[t]} late`}</button>
        <button type="button" class={`btn led ${da && p <= CHO_PHEP ? 'solid' : ''}`} disabled={!da || p > CHO_PHEP} onClick={chot}>Set the rule: cancel after {TEN_TRE[t]}</button>
        <span class="hint">{!da ? 'Run this delay before you set the rule.' : p > CHO_PHEP ? 'Too many losing rounds. You can’t set the rule here.' : 'This one passes. See if you can allow a longer delay.'}</span>
      </div>}
      {da && <>
        <div class="stats">
          <Stat label="Chance of losing a round" value={lo(p)} tone={p > CHO_PHEP ? 'down' : ''} note={`simulated: ${num(x.lo)} of ${SO_LUOT} rounds`} />
          <Stat label="Average round" value={signedPct(x.tb, 2)} tone="up" note="0.2% in the long run, whatever the delay" />
          <Stat label="Worst round" value={signedPct(x.te, 2)} tone={x.te < 0 ? 'down' : 'up'} note={tien(x.te)} />
          <Stat label="Best round" value={signedPct(x.tot, 2)} tone="up" note={tien(x.tot)} />
        </div>
        <figure class="wall">
          <figcaption>Each square is one round, sorted from the biggest loss to the biggest gain. Red squares lost money, green ones made money.</figcaption>
          <div class="wall-grid" role="img" aria-label={`${x.lo} losing rounds, ${SO_LUOT - x.lo} winning rounds`}>{o.map((c, k) => <i key={k} class={k < hien ? c : ''} />)}</div>
        </figure>
      </>}
      {tre.length > 0 && <NhatKy label="Delays you have run" cot={['Delay', 'Chance of loss', 'Average', 'Worst round']}
        dong={TRE.filter((v) => tre.includes(v)).map((v) => { const l = luot(v), q = xacSuatLo(v); return { id: v, o: [TEN_TRE[v], `${lo(q)}, ${q > CHO_PHEP ? 'too many' : 'passes'}`, signedPct(l.tb, 2), signedPct(l.te, 2)] }; })} />}
      {unlocked && luat !== undefined && <div class="verdict">
        <p><b>Your rule: cancel after {TEN_TRE[luat]}.</b> {luat === 300 ? `That’s the longest delay that still passes. At 10 minutes, ${lo(xacSuatLo(600))} of rounds already lose.` : `It’s safe, but stricter than it needs to be. Even at 5 minutes, only ${lo(xacSuatLo(300))} of rounds lose.`} At a full day, {lo(xacSuatLo(86400))} of rounds lose. That’s close to a coin toss, even though the screen still shows a gap of 0.5%.</p>
        <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
      </div>}
    </div>
  );
}

export default function Lesson20() {
  return (
    <LessonShell id={20}
      intro={
        <div class="prose">
          <p>Your desk has 1 billion VND and four <Term k="chenhlechgia">arbitrage</Term> deals to choose from. They all rest on the same idea. One thing has two prices, so you buy it where it’s cheap and sell it where it’s expensive.</p>
          <div class="board small">
            <table class="quote">
              <thead><tr><th scope="col">Deal</th><th scope="col">Gap before costs</th></tr></thead>
              <tbody>{HO_SO.map((h) => <tr key={h.id}><th scope="row">{h.ten}</th><td class="tc">{chenh(h)}</td></tr>)}</tbody>
            </table>
          </div>
          <p>The “basket” is the 30 stocks of the <Term k="vn30">VN30 index</Term>, bought at their index weights. The bitcoin deal really existed in 2017.</p>
          <p>VN30 futures have an <Term k="daohan">expiry date</Term>. On that day the profit or loss is settled for the last time against the index, so the futures price and the basket price have to meet.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'If you could take only one, which would it be?',
        options: [
          { id: 'btc', text: 'Bitcoin, 50% more expensive in South Korea than in the US' },
          { id: 'thap', text: 'VN30 futures 0.8% below the basket, sure to meet it on the expiry date' },
          { id: 'hai-san', text: 'One stock listed in two places, with prices 0.5% apart' },
          { id: 'cao', text: 'VN30 futures 0.32% above the basket, sure to meet it on the expiry date' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <Desk {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>You picked {DOAN[g]}. {g === 'hai-san' ? 'That’s the only deal you could carry out from start to finish.' : `It fails because ${VI_SAO[g]}.`}</p>
          <p>Arbitrage needs two things. The prices must really be out of balance: one asset with two prices, or two assets that will pay the same cash in the future but cost different amounts today (<Page n="58" />). And you have to buy and sell at the same time, because the longer you wait between the two legs, the more risk you carry. The gap also has to cover your costs (<Page n="59–60" />).</p>
          <p>In 2017 bitcoin cost 50% more in South Korea than elsewhere. Most people who knew about it couldn’t use it. The book says those who could trade both sides legally might profit “without risks” (<Page n="59" />), which isn’t right (<a href="#/dinh-chinh">errata</a>).</p>
          <p>In an efficient market, where news reaches prices at once, these gaps don’t exist (<Page n="58" />). Real markets have them now and then, though almost never on the Vietnamese stock market. Elsewhere they mostly go to international banks, and with so many automated systems looking, some last only a few seconds (<Page n="59" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Keep two questions from this lesson and ask them about every idea your desk has. Is the profit bigger than the costs? And if it’s this easy, why hasn’t anyone taken it?</p>
          <HienNay k="ban-khong" />
          <HienNay k="san-forex" />
        </>
      }
    />
  );
}
