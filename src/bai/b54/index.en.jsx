import { useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { num, pct, signed } from '../../core/format.js';
import { CAP, CAU, HAO, KHACH, KY_SU, MOI, NEN_NHAN, PHIEN, SO_CAU, SUAT, TIEU_CHI, gioTay, laiCu, lenhNham, nenLam, nuaNam, tienDay, tong, trung, CU } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b54.css';

const cua = Object.fromEntries(KHACH.map((k) => [k.id, k]));
const TEN_QUYET = { nhan: 'Accept', hen: 'Not yet', 'tu-choi': 'Decline' };
const ty = (x) => `${num(x / 1e9, 1)} billion`, trieu = (x) => `${num(x / 1e6, Math.abs(x) < 10e6 ? 1 : 0)} million`, trieuDau = (x) => `${signed(x / 1e6, Math.abs(x) < 10e6 ? 1 : 0)} million`;
const nho = (x) => x[0].toLowerCase() + x.slice(1); // only the first letter, so that “ETF” keeps its capitals
const tenNhieu = (ds) => ds.map((id) => nho(cua[id].ten)).join(', ');

const dem = (n, mot) => `${num(n)} ${mot}${n === 1 ? '' : 's'}`;

function ChonBa({ value, onChange, disabled }) {
  const [tam, setTam] = useState([]);
  const ds = value ?? tam;
  const doi = (id) => { const m = ds.includes(id) ? ds.filter((x) => x !== id) : [...ds, id]; setTam(m); onChange(m.length === SUAT ? m : null); };
  return (
    <fieldset class="choices" disabled={disabled}>
      <legend class="sr">Pick exactly three clients</legend>
      {KHACH.map((k) => (
        <label key={k.id} class={ds.includes(k.id) ? 'choice on' : 'choice'}>
          <input type="checkbox" checked={ds.includes(k.id)} disabled={!ds.includes(k.id) && ds.length >= SUAT} onChange={() => doi(k.id)} />
          <span><b>{k.ten}.</b> {k.y}</span>
        </label>
      ))}
      {!disabled && <p class="fine" aria-live="polite">{ds.length < SUAT ? `${dem(SUAT - ds.length, 'slot')} left.` : 'All three slots are taken. To change your mind, uncheck someone first.'}</p>}
    </fieldset>
  );
}

// Each client half a year later, depending on what you decided.
function chuyen(id, q) {
  const nhan = q === 'nhan';
  switch (id) {
    case 'quy': return nhan ? [`+${ty(tienDay(4) - tienDay(20))}`, 'up', <>The system spreads the sale over 20 sessions, 500 small orders in each. Pushing the price down costs them {ty(tienDay(20))} VND, against {ty(tienDay(4))} for cramming it into 4 sessions, as they did last time. At no point does anyone have to predict the price. The catch is that the price can drift during those 20 sessions.</>]
      : [`−${ty(tienDay(4))}`, 'down', <>They cram the sale into 4 sessions, as they did last time, and push the price down themselves. A system spreading it over 20 sessions would have cut that cost to {ty(tienDay(20))} VND.</>];
    case 'etf': return nhan ? [`${num(gioTay)} hours`, '', <>That is how much manual typing the system saves them in half a year. About {num(lenhNham)} mistyped orders never happen either.</>]
      : ['Still by hand', '', <>Half a year costs them {num(gioTay)} hours and about {num(lenhNham)} mistyped orders, for a job that already has a formula.</>];
    case '12-nam': return nhan ? [trieuDau(laiCu(CU.may)), 'up', <>This is the expected profit for half a year. The algorithm catches all {CU.may} signals, while by hand he only gets to {CU.tay} and makes {trieu(laiCu(CU.tay))} VND. The rules haven’t changed, so about one half-year in five still ends in a loss.</>]
      : [trieuDau(laiCu(CU.tay)), 'up', <>He still trades by hand and catches {CU.tay} of {CU.may} signals. With an algorithm, the expected profit would be {trieu(laiCu(CU.may))} VND.</>];
    case 'tien-si': return nhan ? ['3 months gone', '', <>You don’t run a backtest until the bot is finished. Then you see that each round trip makes {pct(CAP.lai, 1)} before costs, and the costs are {pct(CAP.hao, 2)}. The math was right. It just left out the costs.</>]
      : q === 'hen' ? ['2 weeks', '', <>Your condition was a backtest with costs taken out. Two weeks later he sees that each round trip makes {pct(CAP.lai, 1)} and costs {pct(CAP.hao, 2)}, so he is looking for pairs that drift further apart. Your desk hasn’t spent a single day on it.</>]
        : ['Lost touch', '', <>His rules could be written down. All he needed was one backtest with costs taken out. Asking him to come back with that would have cost you nothing.</>];
    case 'moi': return nhan ? [trieuDau(nuaNam(0, MOI.may)), 'down', <>The bot never broke down once. It made {MOI.may} round trips a session with a rule that has no edge, and each one cost {num(HAO, 2)} points. Trading by hand would have cost him only {trieu(-nuaNam(0, MOI.tay))} VND.</>]
      : [trieuDau(nuaNam(0, MOI.tay)), 'down', <>He trades by hand, one round trip every three sessions. The same rule in the hands of a bot making {MOI.may} round trips a session would have lost {trieu(-nuaNam(0, MOI.may))} VND.</>];
    default: return nhan ? [trieuDau(nuaNam(0, KY_SU.may)), 'down', <>Beautiful code that ran smoothly for all {PHIEN} sessions. But the best parameters of the past have no edge today, so fees and slippage slowly eat the money.</>]
      : ['0 VND', '', <>He goes back to writing trades down on paper until he finds a method. His coding skills will still be there when he does.</>];
  }
}

function PhongCho({ play, keep, guess }) {
  const { dang, hoi, xep } = play, k = cua[dang];
  const file = useRef(null);
  const daHoi = Object.values(hoi).reduce((s, x) => s + x.length, 0), con = SO_CAU - daHoi;
  // Always keep one question for every other client who hasn’t been asked, or some could never be decided on.
  const chua1 = KHACH.filter((x) => x.id !== dang && !hoi[x.id]?.length).length, hoiDuoc = con > chua1, khoa = !hoi[k.id]?.length && con > 0;
  const nhan = KHACH.filter((x) => xep[x.id] === 'nhan').length, chua = KHACH.filter((x) => !xep[x.id]);
  const mo = (id) => { keep({ dang: id }); setTimeout(() => file.current?.focus({ preventScroll: true }), 0); };
  return (
    <div class="board">
      <div class="board-head"><h3>Waiting room</h3><span>{dem(con, 'question')} and {dem(Math.max(0, SUAT - nhan), 'slot')} left</span></div>
      <ul class="b54-cho">
        {KHACH.map((x) => (
          <li key={x.id}><button type="button" aria-pressed={x.id === dang} class={x.id === dang ? 'on' : ''} onClick={() => mo(x.id)}>
            <b>{x.ten}</b><span>{xep[x.id] ? TEN_QUYET[xep[x.id]] : hoi[x.id]?.length ? `${hoi[x.id].length} asked` : 'not asked'}</span>
          </button></li>
        ))}
      </ul>
      <div class="b54-ho-so" ref={file} tabIndex={-1}>
        <p><b>{k.ten}.</b> {k.y}.{guess.includes(k.id) && <span class="hint"> You picked this client at the start.</span>}</p>
        <dl>
          {CAU.filter((c) => hoi[k.id]?.includes(c.id)).map((c) => <div key={c.id}><dt>{c.hoi}</dt><dd>“{k.dap[c.id]}”</dd></div>)}
        </dl>
        {CAU.some((c) => !hoi[k.id]?.includes(c.id)) && (
          <div class="actions" role="group" aria-label={`Questions for the ${nho(k.ten)}`}>
            {CAU.filter((c) => !hoi[k.id]?.includes(c.id)).map((c) => (
              <button key={c.id} type="button" class="btn led" disabled={!hoiDuoc} onClick={() => keep({ hoi: { ...hoi, [k.id]: [...(hoi[k.id] ?? []), c.id] } })}>{c.hoi}</button>
            ))}
          </div>
        )}
        {!hoiDuoc && con > 0 && <p class="hint">Your last {dem(con, 'question')} must go to the {chua1 === 1 ? 'client' : `${chua1} clients`} you haven’t asked yet.</p>}
        <Segments label={khoa ? 'Ask at least one question before you decide' : 'Your decision'} disabled={khoa} value={xep[k.id]} onChange={(v) => keep({ xep: { ...xep, [k.id]: v } })}
          options={Object.entries(TEN_QUYET).map(([v, ten]) => ({ v, ten }))} />
      </div>
      {nhan > SUAT && <p class="hint" role="status">You’ve accepted {nhan} clients but have only {SUAT} slots. Change {nhan - SUAT} of them.</p>}
      <div class="actions">
        {chua.length > 0 && <button type="button" class="btn led" onClick={() => mo((chua.find((x) => x.id !== dang) ?? chua[0]).id)} disabled={chua.length === 1 && chua[0].id === dang}>Go to the next client</button>}
        <button type="button" class="btn led solid" disabled={chua.length > 0 || nhan > SUAT} onClick={() => keep({ ky: true })}>{chua.length ? `${dem(chua.length, 'client')} still to decide` : 'Confirm and jump six months ahead'}</button>
      </div>
    </div>
  );
}

const ketNhan = (k, n) => (k === 0 ? 'You accepted no one.' : n === 0 ? `You accepted ${dem(k, 'client')}, and ${k === 1 ? 'the bot didn’t help them' : 'none of them got any benefit'}.` : n === k ? `You accepted ${dem(k, 'client')}, and ${k === 1 ? 'this one' : 'all of them'} benefited right away.` : `You accepted ${dem(k, 'client')}, and ${n} of them benefited right away.`);
const DA = { nhan: 'You accepted', hen: 'You said not yet', 'tu-choi': 'You declined' }, NEN = { nhan: 'accept', hen: 'wait', 'tu-choi': 'decline' };
function SauThang({ xep, guess, dau }) {
  const nhan = KHACH.filter((k) => xep[k.id] === 'nhan').map((k) => k.id), n = trung(nhan), p = trung(guess);
  return (
    <div class="board">
      <div class="board-head"><h3 tabIndex={-1} ref={dau}>Six months later</h3><span>In VND, using this lesson’s assumptions</span></div>
      <p class="verdict b54-ket"><b>{ketNhan(nhan.length, n)}</b> Going by the introductions alone, you got {p} of {SUAT} right. {n < SUAT ? `The three an algorithm could help right away: ${tenNhieu(NEN_NHAN)}.` : 'All three already had a clear job for an algorithm to do.'}</p>
      <ul class="b54-ra">
        {KHACH.map((k) => { const [so, tone, chu] = chuyen(k.id, xep[k.id]); return (
          <li key={k.id}>
            <p><b>{k.ten}</b><span>{DA[xep[k.id]]}{nenLam(k) !== xep[k.id] && `, better to ${NEN[nenLam(k)]}`}</span></p>
            <strong class={tone}>{so}</strong>
            <p class="hint">{chu}</p>
          </li>
        ); })}
      </ul>
      <TableView title="See how each client scored" head={['Client', ...TIEU_CHI, 'Total']} rows={KHACH.map((k) => [k.ten, k.diem[0], k.diem[1], k.diem[2], k.diem[3] ? `−${k.diem[3]}` : 0, num(tong(k))])} />
      <p class="hint">This scale is the lesson’s own: accept at 4 points or more, not yet at 2 or 3, decline below 2.</p>
    </div>
  );
}

function ThemLenh({ play, keep, unlock, unlocked, read }) {
  const lai = play.lai ?? 0.5, vong = play.vong ?? 1, kq = nuaNam(lai, vong), len = lai > HAO;
  const chinh = (o) => {
    const m = { lai, vong, ...o }, a = { len: play.len || (m.lai > HAO && m.vong >= 5), xuong: play.xuong || (m.lai < HAO && m.vong >= 5) };
    keep({ ...m, ...a });
    if (a.len && a.xuong) unlock();
  };
  const nhin = [!play.xuong && `go to 5 or more round trips while the profit per round trip is still under ${num(HAO, 2)} points`, !play.len && `raise the profit per round trip above ${num(HAO, 2)} points with 5 or more round trips a session`].filter(Boolean);
  return (
    <div class="board">
      <div class="board-head"><h3>“More trades, more profit”</h3><span>One VN30 contract, {PHIEN} sessions</span></div>
      <p class="lead-in">The beginner believes this, which is why he wants a bot that trades all day. Move the two sliders to see when it’s true. Each <Term k="vonggiaodich">round trip</Term> costs {num(HAO, 2)} points in fees, taxes and <Term k="truotgia">slippage</Term>.</p>
      <div class="two b54-keo">
        <Slider label="Profit per round trip, before costs" min={0} max={2} step={0.1} value={lai} fmt={(v) => `${num(v, 1)} points`} onInput={(v) => chinh({ lai: v })} />
        <Slider label="Round trips per session" min={1} max={10} value={vong} fmt={num} onInput={(v) => chinh({ vong: v })} />
      </div>
      <figure>
        <figcaption>Average profit or loss after {PHIEN} sessions, in million VND, by number of round trips per session. The yellow line is break-even.</figcaption>
        <LineChart height={220} label={`${num(lai, 1)} points per round trip, ${dem(vong, 'round trip')} per session: ${trieuDau(kq)} VND.`}
          series={[{ id: 'kq', name: 'million VND', tone: len ? 'up' : 'down', end: false, points: Array.from({ length: 11 }, (_, n) => [n, nuaNam(lai, n) / 1e6]) }]}
          dots={[{ x: vong, y: kq / 1e6, tone: len ? 'up' : 'down', big: true }]} refs={[0]} tipX={(v) => <em>{dem(v, 'round trip')} per session</em>}
          x={{ min: 0, max: 10, ticks: [0, 2, 4, 6, 8, 10], fmt: (v) => num(v), label: 'Round trips per session' }}
          y={{ min: -130, max: 130, ticks: [-100, -50, 0, 50, 100], fmt: (v) => signed(v), tip: (v) => signed(v, 1) }} />
      </figure>
      <div class="stats b54-hai">
        <Stat label="Per round trip, after costs" value={`${signed(lai - HAO, 2)} points`} tone={len ? 'up' : 'down'} />
        <Stat label="After half a year" value={`${trieuDau(kq)} VND`} tone={len ? 'up' : 'down'} />
      </div>
      <p class="verdict" aria-live="polite">{len ? <><b>More round trips make more money.</b> When the edge is bigger than the costs, the bot multiplies it. In real life, the edge per trade usually shrinks if you trade too often.</> : <><b>More round trips lose money faster.</b> The edge doesn’t cover the costs, so all the bot can multiply is the loss.</>}</p>
      {unlocked ? <button type="button" class="btn led solid" onClick={read}>See why</button> : <p class="hint">To open the explanation, {nhin.join(', then ')}.</p>}
    </div>
  );
}

function TuVan({ guess, play: luu, keep, ...p }) {
  const play = { dang: KHACH[0].id, hoi: {}, xep: {}, ky: false, ...luu };
  const dau = useRef(null);
  const giu = (o) => { keep(o); if (o.ky) setTimeout(() => { dau.current?.focus({ preventScroll: true }); dau.current?.scrollIntoView({ block: 'start' }); }, 0); };
  return (
    <>
      <div class="lead">
        <h2>{play.ky ? 'How the six clients are doing now' : 'Ask before you accept'}</h2>
        <p>{play.ky ? 'Six clients came to the same desk and ended up in six different places.' : `Clients answer honestly if you ask. But you only have time for ${SO_CAU} questions, and everyone gets at least one. Decide on all six, then confirm.`}</p>
      </div>
      {play.ky ? <><SauThang xep={play.xep} guess={guess} dau={dau} /><ThemLenh play={play} keep={keep} {...p} /></> : <PhongCho play={play} keep={giu} guess={guess} />}
    </>
  );
}

export default function Bai54() {
  return (
    <LessonShell id={54}
      intro={
        <div class="prose">
          <p>Your desk writes trading bots for hire. This morning six clients are in the waiting room, and every one of them wants a bot that trades real money.</p>
          <p>Each job takes three months of work, and you have three slots left this year. Accept the wrong client and they lose money while you lose three months.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Going by the introductions alone, who gets the three slots?',
        render: (p) => <ChonBa {...p} />,
        say: (g) => tenNhieu(g),
      }}
      sim={(p) => <TuVan {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>At the start you picked {trung(g)} of the 3 clients worth accepting. {g.includes('moi') ? 'The beginner’s 40% sounds tempting, but it’s 22 trades before costs, made while the whole market was going up.' : g.includes('ky-su') ? 'The engineer writes great code but has no method to put into it yet.' : g.includes('tien-si') ? 'The PhD’s formula has never been backtested with costs taken out.' : 'All three already have a clear job for an algorithm to do.'}</p>
          <p>Large funds trade big volumes all the time. A system can do the work of a whole trading team and cut slippage (<Page n="204" />), with no need to predict prices. <Term k="etf">Index ETFs</Term> already run on formulas. Experienced investors have a stable method that can be programmed (<Page n="205" />).</p>
          <p>Math experts belong on the list too, because strategies like pair trading need orders placed and canceled nonstop, which nobody can do by hand (<Page n="205" />). They still have to show that the strategy makes money.</p>
          <p>People with no method who expect a bot to find them the <Term k="chenthanh">holy grail</Term> are usually disappointed, because the backtest was unreliable or left out some of the costs. The book tells them to start small (<Page n="206" />). It also expects algorithms to dominate the Vietnamese market one day, while only a few investors and institutions get to use them (<Page n="204" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Now put yourself in the client’s chair. Does your own algorithm have a trade log with costs taken out? Are its rules clear enough to turn into code? Steps 4 to 8 on the main map are there to answer the first question.</p>
          <HienNay k="lo-chan" />
        </>
      }
    />
  );
}
