import { useMemo, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Slider, Switch } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { GhiBan } from '../../ban/ban.jsx';
import { money, num, pct } from '../../core/format.js';
import { buoiSang, chaySang, chuHan, dat, DAT_IT_NHAT, DO_PHU, HAN, HAN_PHIEU, HOM_QUA, NHIP, SO_BUOI, TRE_HAI, xsQuaHan } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b28.css';

const S = buoiSang();
const KHONG = HAN.map((h) => chaySang(S, h, false)), CO = HAN.map((h) => chaySang(S, h, true));
const PHUT = KHONG[0].o;
const gio = (p) => `${9 + Math.floor(p / 60)}:${String(p % 60).padStart(2, '0')}`;
const DAT = HAN.map((_, i) => dat(KHONG[i]));

const lan = (n) => (n === 1 ? 'once' : `${num(n)} times`);
function NhanXet({ k, i, hai }) {
  if (hai && k.chet > 3) return <>{k.hai ? `The algorithm turned to the second source ${lan(k.hai)}. But when the network dropped at 10:12, the cached price hadn’t expired yet, so it used a stale price ${lan(k.chet)}.` : 'The second source was there, but the algorithm never asked it, because the cached price hadn’t expired and it kept trusting that.'} <b>A backup source only helps if the algorithm knows the main one is down.</b></>;
  if (hai) return <>Whenever the cached price expires, the algorithm asks the second source. That source is {TRE_HAI} seconds behind but still running, so there is a price all morning, never off by more than {num(k.lechNhat, 1)} points.</>;
  if (HAN[i] >= 3600 * 24) return <>At 9:00 the algorithm thinks the price is {num(HOM_QUA, 1)}. That was yesterday afternoon’s price. The real one is already {num(1215, 1)}, and nothing reports an error.</>;
  if (k.lechNhat > 3) return <>Yesterday’s price had expired, so it did no harm. But when the network dropped again at 10:12, the algorithm went on trusting an old price for several minutes while the market was falling fast.</>;
  if (k.muOan >= 5) return <>A new price arrives every {NHIP} seconds on average. With a TTL this short, prices expire almost as soon as they arrive, and the algorithm had no price {lan(k.muOan)} although the network was fine.</>;
  return <>While the network is up, there is a price at nearly every check. When it goes down, the algorithm knows it has no price and sits still for {k.mu} minutes instead of trading on an old one.{k.chet > 0 && ` It still used a stale price ${lan(k.chet)}, but by then the price was only ${num(k.lechNhat, 1)} points off.`}</>;
}

function BuoiSang({ guess, play, keep, unlock, unlocked, read }) {
  const dau = HAN.indexOf(HAN_PHIEU[guess]);
  const thu = play?.thu ?? [dau], [i, setI] = useState(play?.nay ?? dau), hai = !!play?.hai;
  const k = (hai ? CO : KHONG)[i];
  const co = thu.some((x) => DAT[x]), tim = co && thu.length > 2; // found a TTL that passes, and seen a few that don't
  // The explanation only opens once the learner has seen a stale price used in spite of the second source.
  const thay = (v, coHai) => { if (coHai && KHONG[v].chet > 3) unlock(); };
  const tha = (v) => { keep({ nay: v, thu: thu.includes(v) ? thu : [...thu, v] }); thay(v, hai); };
  const bat = (v) => { keep({ hai: v, nay: i, thu }); thay(i, v); };
  const phieu = KHONG[dau], conThu = 3 - thu.length;
  const dem = [['tuoi', 'fresh price', k.tuoi], ['chet', 'stale price', k.chet], ['mu', 'no price', k.mu], ...(hai ? [['hai', 'from the second source', k.hai]] : [])];

  return (
    <>
      <div class="lead">
        <h2>Set the TTL for a cached price</h2>
        <p>Once a minute, the algorithm asks the <Term k="bonhotam">cache</Term> for the current price. If the price hasn’t expired, the algorithm uses it. If it has, the algorithm treats the price as unknown. The network went down twice this morning, from 9:00 to 9:03 and from 10:12 to 10:18.</p>
        <p>Move the slider until you find a TTL where the algorithm never uses a price that’s more than 3 points off, and is left without a price no more than 4 times while the network is up.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>150 price checks, 9:00 to 11:30</h3><span>Simulated prices and outages</span></div>
        <div class="controls"><Slider label="TTL" value={i} min={0} max={HAN.length - 1} fmt={(v) => chuHan(HAN[v])} onInput={setI} onChange={tha} /></div>
        <div class="stats">
          <Stat label="Stale prices used" value={num(k.chet)} note="network down, cache still trusted" />
          <Stat label="Largest error" value={`${num(k.lechNhat, 1)} points`} note={`${k.lechNhat > 3 ? 'over the 3-point limit' : 'within the 3-point limit'}, worth ${money(Math.round(k.lechNhat * 10) * 1e4)} per contract`} />
          <Stat label="No price, network up" value={num(k.muOan)} note={k.muOan > 4 ? 'over the limit of 4' : 'within the limit of 4'} />
          <Stat label={<Term k="dophu">Coverage</Term>} value={pct(DO_PHU, 1)} note="main source, this morning" />
        </div>
        <figure>
          <div class="b28-dai" role="img" aria-label={`Out of 150 checks: ${dem.map(([, t, n]) => `${t} ${n}`).join(', ')}.`}>
            {[0, 30, 60, 90, 120].map((a) => [<span key={`g${a}`}>{gio(a)}</span>, <div key={a}>{k.o.slice(a, a + 30).map((x) => <i key={x.p} class={x.loai} />)}</div>])}
          </div>
          <ul class="b28-chu">{dem.map(([c, t, n]) => <li key={c}><i class={c} /><b>{num(n)}</b> {t}</li>)}</ul>
        </figure>
        <p class="b28-loi" aria-live="polite"><NhanXet k={k} i={i} hai={hai} /></p>
        <figure class="solo">
          <figcaption>Solid line: the real price. Dashed line: the cached price. Both are sampled once a minute.</figcaption>
          <LineChart height={210} label="The real price opens at 1,215 while the cache still holds 1,250. From 10:12 to 10:18 the real price falls about 11 points and the cached price stands still."
            series={[{ id: 't', name: 'real', tone: 'white', points: PHUT.map((x) => [x.p, x.that]) }, { id: 'c', name: 'cached', tone: 'dash', points: PHUT.map((x) => [x.p, x.tam]) }]}
            tipX={(v) => <em>{gio(v)}</em>}
            x={{ min: 0, max: 149, ticks: [0, 30, 60, 90, 120], fmt: gio, label: 'Time' }}
            y={{ min: 1195, max: 1255, ticks: [1200, 1210, 1220, 1230, 1240, 1250], fmt: (v) => num(v), tip: (v) => num(v, 1) }} />
        </figure>
        {!tim && (
          <p class="hint">{co ? `You found one that passes. Try ${conThu > 1 ? 'two more, one much shorter and one much longer,' : 'one more, much shorter or much longer,'} to see how it fails.` : `${thu.length} tried, and none has passed yet.${thu.length > 3 ? ` Hint: a new price arrives every ${NHIP} seconds on average. The TTL has to be a good deal longer than that, but shorter than the time it takes the price to move far.` : ''}`}</p>
        )}
        {tim && (
          <div class="verdict">
            <p><b>{thu.filter((x) => DAT[x]).map((x) => chuHan(HAN[x])).join(', ').replace(/, ([^,]*)$/, ' and $1')} {thu.filter((x) => DAT[x]).length > 1 ? 'meet' : 'meets'} both conditions.</b> You chose {chuHan(HAN_PHIEU[guess])}, {phieu.chet ? `which made the algorithm use a stale price ${lan(phieu.chet)}, as much as ${num(phieu.lechNhat, 1)} points off` : phieu.muOan > 4 ? `which left the algorithm without a price ${lan(phieu.muOan)} while the network was up` : 'which passes too'}.</p>
            <p class="hint">Now add a second source for the moments when the cached price has expired. Switch it on, move the TTL up to {chuHan(HAN[HAN.length - 1])}, and see whether it helps.</p>
            <Switch label="Add a second source" note={`${TRE_HAI} seconds behind, asked only when the cached price has expired`} checked={hai} onChange={bat} />
            {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>}
          </div>
        )}
        <TableView title="See the numbers for each TTL" head={['TTL', 'Stale prices used', 'Largest error', 'No price, network up', 'No price, by formula']}
          rows={[...thu].sort((a, b) => a - b).map((x) => [chuHan(HAN[x]), num(KHONG[x].chet), `${num(KHONG[x].lechNhat, 1)} points`, num(KHONG[x].muOan), `${pct(xsQuaHan(HAN[x]), 1)} of checks`])} />
      </div>
      <p class="fine">If new prices arrive at random, one every {NHIP} seconds on average (<Page n="179" />), the chance of finding an expired price is <code>exp(−TTL/{NHIP})</code>, with the TTL in seconds. The last column of the table uses that formula.{tim && ` On ${SO_BUOI} other random mornings with the same two outages, a TTL of 10 seconds, 30 seconds or 1 minute passed on at least ${DAT_IT_NHAT} of them.`}</p>
      {!unlocked && <p class="fine">{tim ? 'Add the second source and move the TTL to 24 hours to open the explanation.' : 'To move on, try at least three TTLs and find one that passes.'}</p>}
    </>
  );
}

const MO_DAU = {
  nua: 'Half a second sounds careful, but a new price only arrives every two seconds or so. Even with the network up, the algorithm had no price at 107 of 150 checks.',
  muoi: 'Ten seconds is about right. With the network up there was always a price, and in an outage the old one expired before it could drift far.',
  phut: 'Ten minutes got rid of yesterday’s price. In the second outage, though, the algorithm kept trusting an old price that ended up 10.9 points off.',
  ngay: 'With 24 hours there is always a price, but that includes yesterday’s. The algorithm believed 1,250 while the market was at 1,215.',
};

export default function Bai28() {
  return (
    <LessonShell id={28}
      intro={
        <div class="prose">
          <p>Your algorithm never talks to the data source directly. It asks a <Term k="bonhotam">cache</Term>, which holds the latest price and answers almost instantly.</p>
          <p>At 9:00 this morning the network goes down. The cache keeps answering and reports no error: VN30 futures are at 1,250.0. That is yesterday afternoon’s price. This morning the market opened at 1,215.0.</p>
          <p>When you wrote this code, there was one number you had to fill in yourself: the <Term k="hansudung">TTL</Term>, or how long a cached price may be used before it expires.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'What TTL did you set?',
        options: [
          { id: 'nua', text: '0.5 seconds, because fresher means more accurate' },
          { id: 'muoi', text: '10 seconds, and after that the price counts as unknown' },
          { id: 'phut', text: '10 minutes, enough to ride out a network glitch' },
          { id: 'ngay', text: '24 hours, so there is always a price' },
        ],
        say: (g) => `a TTL of ${chuHan(HAN_PHIEU[g])}`,
      }}
      sim={(p) => <BuoiSang {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p>A cache answers fast, but it never tells you that the price it holds is old. That is why the book makes it mandatory to check the time on your data and set an <Term k="hansudung">expiry time</Term> (<Page n="92–93" />). The TTL has to be longer than the usual gap between new prices, and shorter than the time it takes the price to move far.</p>
          <p>Judge a data source on two things. <Term k="dotre">Latency</Term> is how late the data reaches you. <Term k="dophu">Coverage</Term> is how much of the real data the source captures: 336 minutes out of 360 is 93.33%. For live prices latency comes first, which is why it matters where your server sits (<Page n="91" />). Coverage is hard to measure from a single source, so cross-check it against others (<Page n="92" />).</p>
          <p>After the close, write the day’s prices to a database for long-term use (<Page n="93" />). Save your algorithm’s signals and orders too, but only what matters, or whoever runs the system will drown in it (<Page n="90" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <GhiBan k="duPhong"><p>A second source costs money and adds code you have to look after. Without one, your algorithm has to know when to sit still.</p></GhiBan>
          <p>The 360 minutes in the book’s example are only an illustration. To measure coverage for VN30 futures, divide by the real number of trading minutes:</p>
          <HienNay k="gio-giao-dich-phai-sinh" />
        </>
      }
    />
  );
}
