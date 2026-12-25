import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { useWidth } from '../../core/app.jsx';
import { num, pct } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { BANG1, BANG2, BAT, CO, DAI, DAT, DOI, GIO, HIEM_1000, HIEM_10000, LECH, NGUONG, NHIP, OAN, SO_BANG, SO_DAI, bang, daiDong, giaBang, gioCua, hiem, phanLen, quet, trongDai } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b23.css';

const gio = (t) => { const s = Math.floor(t); return `${10 + Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
const TEN_CO = CO.map((c) => ({ v: c, ten: num(c) }));

// Each row is P seconds long and rows stack downward, so evenly spaced orders form a vertical column.
function HinhGap({ lenh, P, tu = 0, den = Infinity, dai, hien, label, cao = 280 }) {
  const [ref, w] = useWidth();
  const W = Math.max(w, 240), l = 8, r = 8, t = 6, b = 34, iw = W - l - r, ih = cao - t - b, vong = GIO / P;
  const x = (s) => l + (s / P) * iw, y = (k) => t + ((k + 0.5) / vong) * ih;
  const vien = dai === undefined ? [] : dai + DAI > P ? [[dai, P], [0, dai + DAI - P]] : [[dai, dai + DAI]];
  return (
    <div class="chart" ref={ref}>
      {w > 0 && (
        <svg width={W} height={cao} role="img" aria-label={label}>
          <rect class="b23-khung" x={l} y={t} width={iw} height={ih} />
          {vien.map(([a, c]) => <rect key={a} class="b23-dai" x={x(a)} y={t} width={x(c) - x(a)} height={ih} />)}
          {lenh.map((d, i) => d.t - tu <= den && <circle key={i} class={`dot ${hien && d.len ? 'tc' : hien ? 'b23-mo' : ''}`} cx={x(d.t % P)} cy={y(Math.floor((d.t - tu) / P))} r="3.6" />)}
          {[0, P / 2, P].map((s, i) => <text key={s} class="tick" x={x(s)} y={cao - 14} text-anchor={['start', 'middle', 'end'][i]}>{num(s, Number.isInteger(s) ? 0 : 1)}{i === 2 ? ' seconds' : ''}</text>)}
        </svg>
      )}
    </div>
  );
}

const PHIEU = {
  lon: (v) => <>You expected them to show up in the very large orders. There were {v.lon} orders for 5,000 shares in this hour, all from other people. The hidden buyer never went above 300.</>,
  gia: (v) => <>You expected the price to creep up. Over this hour it went from {num(v.dau)} down to {num(v.cuoi)} VND. Those 18,000 shares are only {pct(v.phan)} of the volume, so the simulation assumes they are too few to move the price. A buyer in more of a hurry would show up in the price.</>,
  nhip: () => <>You had it right: they show up as one order size repeating at even intervals.</>,
  khong: () => <>You expected them not to show up at all. Reading row by row, they don’t. Stack the orders by interval and they turn into a column.</>,
};

function Bang1({ guess, play, keep }) {
  const co = play.co ?? 100, nhip = play.nhip ?? 20, xong = play.b1, sai = play.sai ?? 0;
  const kq = useRef(null);
  const v = useMemo(() => {
    const het = bang(BANG1.seed, BANG1.ke, 2 * GIO), ds = het.filter((x) => x.t < GIO), gia = giaBang(BANG1.seed, ds.length);
    return { het, ds, gia, dau: gia[0], cuoi: gia[gia.length - 1], lon: ds.filter((x) => x.kl === 5000).length, phan: phanLen(ds) };
  }, []);
  const lenh = useMemo(() => v.ds.filter((x) => x.kl === co), [co]);
  const d = daiDong(lenh.map((x) => x.t), nhip);
  const that = useMemo(() => daiDong(gioCua(v.ds, BANG1.ke.co), BANG1.ke.nhip), []);
  const sauDo = useMemo(() => v.het.filter((x) => x.kl === BANG1.ke.co && x.t >= GIO && trongDai(x.t, BANG1.ke.nhip, that.tu)).length, []);
  const toi = () => {
    const dung = co === BANG1.ke.co && d.z > NGUONG;
    keep(dung ? { co: BANG1.ke.co, nhip: BANG1.ke.nhip, sai, b1: 'bat' } : sai + 1 >= 3 ? { sai: 3, b1: 'het', co: BANG1.ke.co, nhip: BANG1.ke.nhip } : { co, nhip, sai: sai + 1 });
    if (dung || sai + 1 >= 3) setTimeout(() => kq.current?.focus({ preventScroll: true }), 0);
  };
  const bo = () => { keep({ b1: 'bo', sai, co: BANG1.ke.co, nhip: BANG1.ke.nhip }); setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };
  return (
    <div class="board">
      <div class="board-head"><h3>First stock, 10:00 to 11:00</h3><span>Simulated orders and prices</span></div>
      <NhatKy label="Orders filled in the first ten minutes" cao={190} cot={['Time', 'Price', 'Shares']} dong={v.ds.filter((x) => x.t < 600).map((x, i) => ({ id: i, o: [gio(x.t), num(v.gia[i]), num(x.kl)] }))} />
      <p class="hint">These are the first 10 minutes. The full hour has {num(v.ds.length)} rows, too many to spot a rhythm by reading. The chart below stacks them instead: each row covers one interval, and the next row picks up where it ended. Orders exactly one interval apart line up in a column. Pick an order size, then slide the interval until you find one.</p>
      <div class="controls">
        <Segments label="Show orders of this size (shares)" value={co} options={TEN_CO} disabled={!!xong} onChange={(c) => keep({ co: c, nhip, sai })} />
        <Slider label="Interval" value={nhip} min={20} max={180} step={5} disabled={!!xong} fmt={(x) => `${num(x)} seconds`} onInput={(x) => keep({ co, nhip: x, sai })} />
      </div>
      <figure class="solo">
        <figcaption>Each dot is an order for {num(co)} shares. Each row lasts {num(nhip)} seconds, and the top one starts at 10:00. The yellow band, {DAI} seconds wide, marks the most crowded spot.</figcaption>
        <HinhGap lenh={lenh} P={nhip} dai={d.tu} hien={!!xong} label={`${lenh.length} orders for ${num(co)} shares, stacked in ${nhip}-second rows. The most crowded band holds ${d.dem} orders, against about ${num(d.cho)} by chance.`} />
      </figure>
      <p class="b23-dem" aria-live="polite">The yellow band holds <b>{d.dem}</b> orders. If orders came in at random, a band would hold about <b>{num(d.cho)}</b>.</p>
      {!xong && (
        <>
          <div class="actions">
            <button type="button" class="btn led solid" onClick={toi}>Hidden buyer: {num(co)} shares every {num(nhip)} seconds</button>
            <button type="button" class="btn led" onClick={bo}>Nobody is hiding here</button>
          </div>
          {sai > 0 && <p class="hint" role="status">Wrong call number {sai}: those orders come from many different people. Look for a band that holds several times more orders than chance would put there. After three wrong calls you’ll see the answer.</p>}
        </>
      )}
      {xong && (
        <div class="verdict" tabIndex={-1} ref={kq}>
          <p><b>{xong === 'bat' ? 'You found the hidden buyer.' : xong === 'bo' ? 'There was someone after all.' : 'Here is the answer.'}</b> The yellow dots are theirs: 60 orders for 300 shares each, exactly 60 seconds apart, 18,000 shares in total. Over the next hour another {sauDo} orders land in the same band, so this is a real <Term k="mauhinh">pattern</Term>.</p>
          <p class="b23-phieu">{PHIEU[guess](v)}</p>
        </div>
      )}
    </div>
  );
}

const KET2 = {
  toi: ['You just followed a buyer who doesn’t exist.', 'This hour held nothing but ordinary orders.'],
  cho: ['Waiting was the right call.', 'Nobody is buying up this stock.'],
  khong: ['Right, there is nobody here.', 'Still, the number the sniffer gave you looked very suspicious, and it takes new data to rule it out.'],
};
function Bang2({ play, keep }) {
  const kq = useRef(null), chon = play.b2;
  const v = useMemo(() => {
    const het = bang(BANG2.seed, null, 2 * GIO), ds = het.filter((x) => x.t < GIO), q = quet(ds);
    const cung = het.filter((x) => x.kl === q.co), sau = cung.filter((x) => x.t >= GIO);
    return { n: ds.length, q, hiem: hiem(ds, q), truoc: cung.filter((x) => x.t < GIO), sau, demSau: sau.filter((x) => trongDai(x.t, q.nhip, q.tu)).length, choSau: (sau.length * DAI) / q.nhip };
  }, []);
  const p = useTien(chon, 900); // chốt xong thì giờ kế tiếp hiện dần từng hàng
  const quyet = (k) => { keep({ b2: k }); setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };
  return (
    <>
      <div class="lead b23-cach">
        <h2>Second stock: let an algorithm do the searching</h2>
        <p>This time a <Term k="truyvet">sniffing</Term> algorithm tries all {CO.length} order sizes against {NHIP.length} intervals and hands you its top suspect. There may be a real buyer behind it, or nobody at all.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Top suspect: {num(v.q.co)} shares every {num(v.q.nhip)} seconds</h3><span>Simulated, {num(v.n)} orders</span></div>
        <p>The yellow band holds <b>{v.q.dem}</b> orders, where chance would put about <b>{num(v.q.cho)}</b>. For any single band, the odds of a coincidence this big are <b>1 in {num(Math.round(v.hiem / 1000) * 1000)}</b>.</p>
        <div class="two">
          <figure>
            <figcaption>The past hour, in {v.q.nhip}-second rows.</figcaption>
            <HinhGap cao={230} lenh={v.truoc} P={v.q.nhip} dai={v.q.tu} label={`The past hour: the yellow band holds ${v.q.dem} orders.`} />
          </figure>
          <figure>
            <figcaption>{chon ? 'The next hour, same order size, same yellow band.' : 'The next hour: hasn’t happened yet.'}</figcaption>
            <HinhGap cao={230} lenh={chon ? v.sau : []} den={p === 1 ? undefined : p * GIO} tu={GIO} P={v.q.nhip} dai={v.q.tu} label={chon ? `The next hour: the yellow band holds only ${v.demSau} orders.` : 'No data yet.'} />
          </figure>
        </div>
        {!chon && (
          <div class="actions">
            <button type="button" class="btn led solid" onClick={() => quyet('toi')}>Trust it and buy alongside now</button>
            <button type="button" class="btn led solid" onClick={() => quyet('cho')}>Wait and watch another hour</button>
            <button type="button" class="btn led solid" onClick={() => quyet('khong')}>Nobody is hiding here</button>
          </div>
        )}
        {chon && (
          <div class="verdict" tabIndex={-1} ref={kq}>
            <p><b>{KET2[chon][0]}</b> {KET2[chon][1]} In the next hour the yellow band holds {v.demSau ? `only ${v.demSau} orders` : 'no orders at all'}. A real buyer would have kept the rhythm going.</p>
            <p class="b23-phieu">The sniffer looked at {num(SO_DAI)} bands before showing you the best one. Run it on {SO_BANG} simulated hours with no hidden buyer, and all {HIEM_1000} contain a band as rare as 1 in 1,000, while {HIEM_10000} contain one as rare as 1 in 10,000. This stock sits near the middle of those {SO_BANG}, so there is nothing unusual about it.</p>
          </div>
        )}
      </div>
    </>
  );
}

const TEN_LECH = LECH.map((x, i) => ({ v: i, ten: x ? `±${num(x * 60)}` : '0' }));
const TEN_DOI = [{ v: 0, ten: 'always 300' }, { v: 1, ten: '200 to 400' }, { v: 2, ten: '100 to 500' }];
function DoiVai({ play, keep, unlock, unlocked, read }) {
  const lech = play.lech ?? 0, doi = play.doi ?? 0, thu = play.thu ?? ['0-0'];
  const ds = useMemo(() => bang(7, { nhip: 60, co: 300, lech: LECH[lech], doi: DOI[doi] }), [lech, doi]);
  const lenh = ds.filter((x) => x.kl === 300), d = daiDong(lenh.map((x) => x.t), 60), bat = BAT[doi][lech], q = quet(ds);
  const dat = bat / SO_BANG < DAT;
  const doiCach = (patch) => {
    const k = { lech, doi, ...patch }, khoa = `${k.doi}-${k.lech}`, moi = thu.includes(khoa) ? thu : [...thu, khoa];
    keep({ ...k, thu: moi });
    if (moi.length >= 4 && moi.some((t) => { const [a, b] = t.split('-'); return BAT[a][b] / SO_BANG < DAT; })) unlock();
  };
  return (
    <>
      <div class="lead b23-cach">
        <h2>Switch sides: now you are the hidden buyer</h2>
        <p>You need 18,000 shares within an hour, in 60 orders, and the same sniffer is watching. Get your odds of being caught below 15% while staying as close to schedule as you can.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>How you place your orders</h3><span>Tested on {SO_BANG} simulated hours</span></div>
        <div class="controls">
          <Segments label="Random shift in timing (seconds)" value={lech} options={TEN_LECH} onChange={(x) => doiCach({ lech: x })} />
          <Segments label="Shares per order" value={doi} options={TEN_DOI} onChange={(x) => doiCach({ doi: x })} />
        </div>
        <div class="stats">
          <Stat label="Caught by the sniffer" value={`${bat} of ${SO_BANG}`} note={`${pct(bat / SO_BANG)} of simulated hours`} />
          <Stat label="False alarms anyway" value={`${OAN} of ${SO_BANG}`} note="nobody there, flagged regardless" />
          <Stat label="The hour in the chart" value={q.z > NGUONG ? 'caught' : 'not caught'} note={`${d.dem} orders in the busiest band`} />
          <Stat label="Furthest off schedule" value={`${num(LECH[lech] * 60)} seconds`} note="the schedule is one order a minute" />
        </div>
        <figure class="solo">
          <figcaption>Every 300-share order in one simulated hour, in 60-second rows. The yellow dots are yours.</figcaption>
          <HinhGap cao={240} lenh={lenh} P={60} hien label={`${lenh.filter((x) => x.len).length} of the 300-share orders are yours. The most crowded band holds ${d.dem} orders.`} />
        </figure>
        {!unlocked && <p class="hint" role="status">{dat ? 'You’re below 15%. Try smaller shifts and see if they hide you just as well.' : `You’re still easy to spot. Disguises tried so far: ${thu.length}.`} Try at least four, one of them below 15%, to open the explanation.</p>}
        {unlocked && (
          <div class="verdict">
            <p>Vary only the size and keep perfect time, and you still get caught in {pct(BAT[2][0] / SO_BANG)} of the hours. Keep every order at 300 shares and shift the timing by up to 3 seconds, and you’re caught in all {BAT[0][1]}. With shifts of up to 6 seconds and sizes from 200 to 400, it drops to {pct(BAT[1][2] / SO_BANG)}. Keep in mind that the sniffer raises a false alarm {pct(OAN / SO_BANG)} of the time even when nobody is there.</p>
            <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
          </div>
        )}
        <TableView title={`See how often each disguise got caught, out of ${SO_BANG}`} head={['Timing shift', 'Order size', 'Caught']}
          rows={(unlocked ? DOI.flatMap((a) => LECH.map((_, b) => [a, b])) : thu.map((t) => t.split('-').map(Number))).map(([a, b]) => [`${TEN_LECH[b].ten} seconds`, TEN_DOI[a].ten, num(BAT[a][b])])} />
      </div>
    </>
  );
}

function DieuTra(p) {
  const play = p.play ?? {}, q = { ...p, play };
  return (
    <>
      <div class="lead">
        <h2>First stock: is anyone quietly buying it up?</h2>
        <p>If so, they have split 18,000 shares into many small orders. If not, these are just ordinary people buying and selling.</p>
      </div>
      <Bang1 {...q} />
      {play.b1 && <Bang2 {...q} />}
      {play.b2 && <DoiVai {...q} />}
      {!p.unlocked && !play.b2 && <p class="fine">{play.b1 ? 'The second stock and a round as the buyer' : 'This stock, one more, and a round as the buyer'} still stand between you and the explanation.</p>}
      <p class="fine">{play.b1 ? 'Prices here move at random and the hidden buyer has no effect on them.' : 'The prices and orders here are simulated.'} This sniffer was kept simple for the lesson. Real ones can be far sharper.</p>
    </>
  );
}

const SAY = { lon: 'in the very large orders', gia: 'in a price that creeps up', nhip: 'in one order size repeating at even intervals', khong: 'nowhere at all' };
const MO_DAU = {
  lon: 'Large orders are the first thing anyone notices, so a hidden buyer avoids them.',
  gia: 'A buyer in a hurry does push the price up, which is why this one split the order.',
  nhip: 'You guessed the right clue.',
  khong: 'Row by row, there really is nothing to see.',
};

export default function Lesson23() {
  return (
    <LessonShell id={23}
      intro={
        <div class="prose">
          <p>You have one stock’s record of <Term k="khoplenh">matched orders</Term> for the past hour, nearly a thousand rows. There’s a rumor that a big institution is quietly buying 18,000 shares through lots of small orders. It may not be true.</p>
          <p>If it’s true and you catch it early, you can buy alongside them before the price goes up. You only have time to look closely at one thing.</p>
        </div>
      }
      slip={{
        title: 'Where will a hidden buyer show up first?',
        options: [
          { id: 'lon', text: 'In the very large orders, because they need a lot of shares' },
          { id: 'gia', text: 'In the price, which has to creep up as they buy' },
          { id: 'nhip', text: 'In one modest order size that repeats at even intervals' },
          { id: 'khong', text: 'Nowhere, because small orders vanish into the crowd' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <DieuTra {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]} An algorithm that slices an order on a fixed schedule leaves a straight column of dots. Nobody trading by hand is that regular.</p>
          <p>This is <Term k="truyvet">sniffing</Term>: look for something that repeats more than chance would allow, then wait for it to continue before you believe it (<Page n="68" />). Search long enough and something will always look suspicious, as it did with the second stock.</p>
          <p>Each kind of algorithm leaves its own trail (<Page n="68–69" />). <Term k="twap">TWAP</Term> spaces its orders evenly. <Term k="chelenh">Order splitting</Term> packs many fills into less than a second. <Term k="taolap">Market making</Term> keeps orders sitting at the best bid and ask. <Term k="quantinh">Price momentum</Term> causes large <Term k="truotgia">slippage</Term>, day after day.</p>
          <p>When a big institution is buying, you can join in at a reasonable size, then think about taking profit once the price runs too fast or the trail disappears. Against a market maker, the book suggests a well-timed momentum trade. Against a momentum algorithm, try <Term k="luotsong">scalping</Term> around the points where it trades (<Page n="69" />).</p>
          <p>To stay hidden yourself, add randomness to your orders, as <Term k="tanghinh">stealth algorithms</Term> do (<Page n="69" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <p>Your own algorithm leaves a trail too. With a rule like “buy as soon as the price crosses above the <Term k="sma">SMA</Term>,” anyone can work out the exact second you’ll order. When you get to step 8, let the timing and size of your orders vary a little.</p>
      }
    />
  );
}
