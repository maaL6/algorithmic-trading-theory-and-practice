import { useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { num, signed } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { DOI, HAN, haiNam, HET, KIEU, tinh, TOT, VIEC } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b04.css';

const TRUC = 40; // weeks, the width of the schedule
const pc = (w) => `${(w / TRUC) * 100}%`;
const trieu = (x) => `${signed(x, 1)} million`;
const kieuVan = (i) => (i % 2 ? 'quy' : 'ps');
const PHIEU = { api: ['api'], kho: ['kho'], tt: ['tt'], deu: ['deu'] };

function Lich({ r }) {
  return (
    <div>
      <ol class="b04-lich" aria-label="Schedule by week">
        {r.khoi.map((k, i) => (
          <li key={i}>
            <span>{VIEC[k.viec].ten}<small>{k.loai === 'lai' ? `${k.den - k.tu} weeks redone` : k.loai === 'thua' ? `${k.den - k.tu} weeks wasted` : `weeks ${k.tu + 1} to ${k.den}`}</small></span>
            <span class="b04-vach" aria-hidden="true"><i class={k.loai} style={{ left: pc(k.tu), width: pc(k.den - k.tu) }} /><s style={{ left: pc(HAN) }} /></span>
          </li>
        ))}
      </ol>
      <div class="b04-truc" aria-hidden="true"><span /><div><span style={{ left: 0 }}>0</span><span style={{ left: pc(13) }}>13</span><span class="han" style={{ left: pc(HAN) }}>week 26</span></div></div>
    </div>
  );
}

const namHai = (r, h) => (r.coKho && r.coSo
  ? `Your order log shows where it loses and your database lets you backtest a new version, so the fix takes only ${h.sua} weeks.`
  : r.coKho ? `Without an order log you can’t tell where it loses. You have to set one up and fill it for a quarter before you can fix anything, ${h.sua} weeks in all.`
    : r.coSo ? `Your order log shows where it loses, but you have no past data to backtest a new version on. You have to build the database first, ${h.sua} weeks in all.`
      : `You have no order log to show where it loses and no past data to backtest a new version on. You have to build both first, ${h.sua} weeks in all.`);

function KetQua({ thuTu, kieu, p }) {
  const r = tinh(thuTu, kieu), h = haiNam(r, kieu), rt = tinh(TOT[kieu], kieu), ht = haiNam(rt, kieu);
  const bang = Math.abs(ht.tien - h.tien) < 0.05;
  return (
    <>
      <div class="stats">
        <Stat label="Goes live" value={`after week ${r.tong}`} note={r.tong > HAN ? `${r.tong - HAN} ${r.tong - HAN === 1 ? 'week' : 'weeks'} late, costing ${(r.tong - HAN) * 2} million` : 'within your 26 weeks'} />
        <Stat label="Redone or wasted" value={`${r.lamLai} weeks`} />
        <Stat label="By week 60" value={trieu(h.truocDoi)} tone={h.truocDoi > 0 ? 'up' : 'down'} note="before the market changes" />
        <Stat label="After two years" value={trieu(h.tien)} tone={h.tien > 0 ? 'up' : 'down'} />
      </div>
      <figure class="solo">
        <figcaption>Cumulative result over two years, in million VND. Simulated.</figcaption>
        <LineChart height={250} den={p === 1 ? undefined : p * HET} label={`Cumulative result over two years. Your way: ${trieu(h.tien)} VND. Algorithm first, nothing left out: ${trieu(ht.tien)} VND.`}
          series={[{ id: 'ban', name: 'Your way', tone: 'white', points: h.duong }, ...(bang ? [] : [{ id: 'tot', name: 'Algorithm first', tone: 'dash', points: ht.duong }])]}
          tipX={(v) => <em>Week {num(v)}</em>} marks={[{ x: DOI, label: 'market changes' }]} refs={[0]}
          x={{ min: 0, max: HET, ticks: [0, 26, 52, 78, 104], fmt: (v) => num(v), label: 'Week' }}
          y={{ min: -30, max: 60, ticks: [-30, 0, 30, 60], fmt: (v) => signed(v), tip: (v) => trieu(v) }} />
        <ul class="legend"><li><i class="key white" />Your way</li>{!bang && <li><i class="key dash" />Algorithm first, then every job it needs</li>}</ul>
      </figure>
      <div class="verdict">
        <p><b>In week 60 the market changes and the algorithm gets weaker.</b> {namHai(r, h)}</p>
        <p style={{ marginTop: '10px' }}>{bang ? 'No other plan makes more money in this round.' : h.truocDoi > ht.truocDoi ? `Skipping jobs put you ${num(h.truocDoi - ht.truocDoi, 1)} million VND ahead until week 60. After two years you are ${num(ht.tien - h.tien, 1)} million behind the plan that does them all.` : `${thuTu[0] === 'tt' ? 'Doing exactly the jobs this algorithm needs' : 'Defining the algorithm first and then doing every job it needs'} would have made ${num(ht.tien - h.tien, 1)} million VND more after two years.`}</p>
      </div>
    </>
  );
}

function Xuong({ guess, play, keep, unlock, unlocked, read }) {
  const xong = play?.xong ?? [], n = xong.length;
  const dang = play?.dang ?? (n === 0 ? PHIEU[guess] : null);
  const dauVan = useRef(null), ketQua = useRef(null), p = useTien(n, 900);
  const toi = (ref) => setTimeout(() => { ref.current?.focus({ preventScroll: true }); ref.current?.scrollIntoView({ block: 'start' }); }, 0);
  const choi = dang !== null, i = choi ? n : n - 1, kieu = kieuVan(i), thuTu = choi ? dang : xong[i];
  const r = tinh(thuTu, kieu), K = KIEU[kieu];
  const lam = (v) => keep({ dang: [...dang, v] });
  const bat = () => { keep({ xong: [...xong, dang], dang: undefined }); if (n + 1 >= 2) unlock(); toi(ketQua); };
  const vanMoi = () => { keep({ dang: [] }); toi(dauVan); };
  const vi = r.khoi.filter((k) => k.loai !== 'lam');
  const theoPhieu = choi && n === 0 && play?.dang === undefined;

  return (
    <>
      <div class="lead">
        <h2>Plan your 26 weeks</h2>
        <p>Pick the jobs in the order you’d do them. You can skip some to start trading sooner, but nothing runs without at least an algorithm and an API.</p>
      </div>
      <div class="board">
        <div class="board-head" ref={dauVan} tabIndex={-1}><h3>{i === 0 ? 'Round 1' : `Round ${num(i + 1)}, a different idea`}</h3><span>{r.tong === 0 ? 'Nothing done yet' : `${r.tong} weeks used`}</span></div>
        {theoPhieu && <p class="lead-in">{guess === 'deu' ? 'You chose to run all five jobs side by side, so none of them is finished before week 26.' : 'The first job is the one you chose.'}</p>}
        {r.khoi.length > 0 && <Lich r={r} />}
        {r.biet && (
          <div class="b04-lo">
            <p><b>Now the algorithm is clear: {K.ten.toLowerCase()}.</b> {K.y}</p>
            {vi.length > 0 && <ul>{vi.map((k) => <li key={k.viec}><b>{VIEC[k.viec].ten}:</b> {k.den - k.tu} weeks {k.loai === 'lai' ? 'to redo' : 'wasted'}. {K.vi[k.viec]}</li>)}</ul>}
          </div>
        )}
        {!r.biet && r.khoi.length > 0 && <p class="hint">You don’t know yet what the algorithm will be, so everything so far is guesswork.</p>}
        {choi && r.con.length > 0 && (
          <div>
            <p style={{ marginBottom: '8px' }}><b>{r.khoi.length ? 'What next?' : 'What do you start with?'}</b></p>
            <div class="b04-viec">
              {r.con.map((v) => <button key={v} type="button" onClick={() => lam(v)}><b>{VIEC[v].ten}</b><span>{v === 'kho' && r.biet ? K.kho : VIEC[v].tuan} weeks</span><small>{VIEC[v].y}</small></button>)}
            </div>
          </div>
        )}
        {choi && (
          <div>
            <div class="actions">
              <button type="button" class="btn led solid" disabled={!r.duChay} onClick={bat}>{r.con.length && r.duChay ? `Go live after week ${r.tong}, skip the rest` : r.duChay ? `Go live after week ${r.tong}` : 'Go live'}</button>
              {dang.length > 0 && <button type="button" class="btn led" onClick={() => keep({ dang: [] })}>Start the plan over</button>}
            </div>
            {!r.duChay && <p class="hint" style={{ marginTop: '10px' }}>{!r.biet ? 'You can’t go live yet: there is no algorithm to run.' : !dang.includes('api') ? 'You can’t go live yet: the system has no way to send orders.' : 'You can’t go live yet: this algorithm needs prices during the session, and the system doesn’t have them.'}</p>}
          </div>
        )}
        {!choi && (
          <section ref={ketQua} tabIndex={-1} aria-label="Two years later">
            <KetQua thuTu={thuTu} kieu={kieu} p={p} />
            {n > 1 && <TableView title={`Your ${n} rounds so far`} head={['Round', 'Algorithm', 'Live after week', 'After two years, VND']} rows={xong.map((x, j) => { const q = tinh(x, kieuVan(j)); return [num(j + 1), KIEU[kieuVan(j)].ten, num(q.tong), trieu(haiNam(q, kieuVan(j)).tien)]; })} />}
            <div class="actions" style={{ marginTop: '16px' }}>
              {n >= 2 && <button type="button" class="btn led solid" onClick={read}>See why</button>}
              <button type="button" class={`btn led ${n < 2 ? 'solid' : ''}`} onClick={vanMoi}>{n < 2 ? 'Play round 2 with a different idea' : 'Play another round'}</button>
            </div>
          </section>
        )}
      </div>
      <p class="fine">The weeks and amounts are made up for this lesson, only to compare one order of work with another. {n === 0 ? 'Once it’s live, the algorithm earns 0.7 million VND a week. Every week after week 26 without a running system costs you 2 million. You work alone, so you can’t keep building while you look after a live system.' : <>While it’s healthy, the algorithm earns 0.7 million VND a week. Once it weakens, it loses 0.5 million a week. Every week after week 26 without a running system costs you 2 million. You work alone, so you can’t keep building while you look after a live system. Both algorithms here are good from the start, which is rarely true in real life. The book lists four components and keeps transaction records in the database (<Page n="11–12" />). Here the order log is a separate fifth job.</>}</p>
      {!unlocked && <p class="fine">{n === 0 ? 'Play two rounds to open the explanation.' : 'One more round to open the explanation.'}</p>}
    </>
  );
}

const DAU = {
  api: 'You chose to connect the API first. With no algorithm yet, you end up connecting it again later, which takes 2 more weeks.',
  kho: 'You chose to build the database first. That is the most expensive job to redo, 7 weeks, because the database fills up with the wrong kind of data.',
  tt: 'You chose to define the algorithm first. That way nothing has to be redone because of a wrong guess.',
  deu: 'You chose to do all five jobs side by side. That way the algorithm only becomes clear in week 26, so three other jobs have to be redone, which takes 11 weeks.',
};

export default function Bai04() {
  return (
    <LessonShell id={4}
      intro={
        <div class="prose">
          <p>You have saved enough money for 26 weeks. After that, your desk has to pay for itself. A complete system takes five jobs, and you’re on your own.</p>
          <p>Your trading idea is still vague. And in a little over a month there is a demo, where everyone wants to see the system place orders through an <Term k="api">API</Term>.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'What do you start on tomorrow morning?',
        options: [
          { id: 'api', text: 'Connect the trading API, to have something to show at the demo' },
          { id: 'kho', text: 'Build the database, because the foundation comes first' },
          { id: 'tt', text: 'Define the algorithm, without writing any system code yet' },
          { id: 'deu', text: 'All five side by side, a little of each every week' },
        ],
        say: (g) => ({ api: 'the API first', kho: 'the database first', tt: 'the algorithm first', deu: 'all five side by side' })[g],
      }}
      sim={(p) => <Xuong {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{DAU[g]} The book puts the algorithm first because it decides what all the other components look like (<Page n="11" />). Both ideas need a database, but one fills it with every trade in a single contract and the other with years of financial statements.</p>
          <p>Databases and order logs tend to be neglected, because the system runs today without them (<Page n="11" />). Once the algorithm weakens, you need them to see where it loses and to <Term k="kiemthu">backtest</Term> a new version.</p>
          <p>The <Term k="api">API</Term> and real-time prices usually come together. Brokers include price data with wide coverage and little delay, for free (<Page n="12" />).</p>
          <p>Not everyone needs all five. If you only use <Term k="phantichkythuat">technical analysis</Term> on <Term k="phaisinh">derivatives</Term>, ready-made software will do (<Page n="11" />). To build your own system you have to code. Python is popular and powerful, and C is for people who need speed (<Page n="12" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Before you build anything for your own desk, write down one sentence: what you trade, which data you rely on and how often you decide. That sentence already tells you what the database has to hold and whether you need real-time prices. Chapter III covers data, APIs and finding a fast price source.</p>
          <HienNay k="metatrader" />
          <HienNay k="api-noi-nao-mo" />
          <HienNay k="dich-vu-du-lieu" />
        </>
      }
    />
  );
}
