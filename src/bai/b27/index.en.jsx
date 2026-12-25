import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { Bars, NhatKy } from '../../ui/hinh.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { useBan } from '../../ban/ban.jsx';
import { chayBan, GIA_THUYET, HAT } from '../../sim/ban.js';
import { money, num, signed } from '../../core/format.js';
import { BANG, BANG_DUNG, bangSau, cham, demNhieuBang, gio, haiKetQua, LOI, LUAT_MAY, LUOT, matPhut7, mayLoc, mayTo, NGUON_HAI, noiHai, SAN, SO_BANG, THAM_CHIEU, TRAN } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b27.css';

const DOAN = { giu: 'would barely change', nua: 'would shrink by about half', khong: 'would drop to zero', lo: 'would turn into a loss' };
const DAY = { giu: 'barely changes', nua: 'shrinks by about half', khong: 'drops to zero', lo: 'turns into a loss' };
const loiChu = (n) => `${num(n)} ${n === 1 ? 'error' : 'errors'}`;
const dongChu = (n) => `${num(n)} ${n === 1 ? 'row' : 'rows'}`;
const luotChu = (n) => `${num(n)} ${n === 1 ? 'check' : 'checks'}`;
const gia = (x) => num(x, 1);
const Diem = ({ v }) => <span class={Math.abs(v) < 0.05 ? '' : v > 0 ? 'up' : 'down'}>{signed(v, 1)}</span>;
const traLoi = (d) => ({ khop: 'matches', 'mot-dong': 'has only 1 row', gio: 'says 09:07', gia: gia(NGUON_HAI[d.that][0]) })[noiHai(d.id)];
const THO = haiKetQua(BANG), DUNG = haiKetQua(BANG_DUNG);

function DonBang({ guess, play, keep, unlock, unlocked, read }) {
  const { xu = {}, them = [], hoi = [], may = 'tat', chot = false, lan = 0 } = play ?? {};
  const [chon, setChon] = useState([]);
  const [phut, setPhut] = useState(0);
  const { desk, dat } = useBan();
  const ket = useRef(null), dauBang = useRef(null);
  const con = LUOT - hoi.length - them.length;
  const bang = useMemo(() => bangSau(xu, them), [xu, them]);
  const to = may === 'tat' ? [] : mayTo(may);
  const viec = Object.keys(xu).length + them.length;

  const chuaHoi = chon.filter((id) => !hoi.includes(id));
  const coPhut = (p) => bang.some((d) => d.phut === p);
  const suaDuoc = chon.filter((id) => hoi.includes(id) && ['gia', 'gio'].includes(noiHai(id)) && xu[id] !== 'sua' && !(noiHai(id) === 'gio' && them.includes(7)));
  const bam = (id) => id < 100 && !chot && setChon((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
  const xong = (moi) => { keep({ xu: moi }); setChon([]); };
  const xoaHet = chon.length > 0 && chon.every((id) => xu[id] === 'xoa');
  const xoa = () => { const m = { ...xu }; chon.forEach((id) => { if (xoaHet) delete m[id]; else m[id] = 'xoa'; }); xong(m); };
  const sua = () => { const m = { ...xu }; suaDuoc.forEach((id) => { m[id] = 'sua'; }); xong(m); };
  const nop = () => {
    const n = cham(xu, them).n;
    keep({ chot: true, lan: lan + 1 });
    if (!(desk.toi >= 4)) dat('loi', n); // if the desk has already run, ask first, because overwriting means starting over
    setChon([]); unlock();
    setTimeout(() => ket.current?.focus({ preventScroll: true }), 0);
  };
  const lai = () => { keep({ xu: {}, them: [], hoi: [], may: 'tat', chot: false }); setChon([]); setTimeout(() => dauBang.current?.scrollIntoView({ block: 'start' }), 0); };

  // Deleted rows stay visible but dimmed, so the learner can change their mind.
  const dongHien = [...bang, ...BANG.filter((d) => xu[d.id] === 'xoa')].sort((a, b) => a.phut - b.phut || a.id - b.id);
  const viecCua = (d) => (d.moi ? 'added' : xu[d.id] === 'xoa' ? 'deleted' : d.sua ? 'corrected' : to.includes(d.id) ? 'flagged' : '');
  const cot = ['Time', 'Price', 'Volume', 'Second source', 'Status'];
  const dong = dongHien.map((d) => ({
    id: d.id, tone: xu[d.id] === 'xoa' ? 'mo' : to.includes(d.id) && !d.sua ? 'b27-ngo' : undefined,
    o: [gio(d.phut), gia(d.gia), num(d.kl), d.moi ? 'just fetched' : hoi.includes(d.id) ? (d.sua ? 'matches' : traLoi(BANG[d.id])) : '', viecCua(d)],
  }));

  return (
    <>
      <div class="lead" ref={dauBang}>
        <h2>Find what’s wrong in {BANG.length} rows</h2>
        <p>Tap the rows that look suspicious. You can select several at once. You have {LUOT} checks against a second source, and each check covers one minute. The second source comes straight from the exchange, so wherever the two disagree, trust it. Deleting a row doesn’t cost a check.</p>
        <p>Some rows look odd and are perfectly correct. Others are wrong and look completely normal.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>VN30 futures, 9:00 to 9:15</h3><span>Simulated prices. Reference {num(THAM_CHIEU)}, ceiling {num(TRAN)}, floor {num(SAN)}</span></div>
        <div class="b27-khung">
          <div class="b27-bang"><NhatKy label="The price table you received. Select rows by clicking them" cot={cot} dong={dong} onPick={chot ? undefined : bam} picked={chon} /></div>
          <figure class="b27-hinh">
            <figcaption>Prices in row order, including your changes. The two yellow lines are the <Term k="tranSan">ceiling and floor prices</Term>.</figcaption>
            <LineChart height={190} label={`Prices of the ${bang.length} rows now in the table`} series={[{ id: 'g', name: 'price', tone: 'white', points: bang.map((d, i) => [i + 1, d.gia]) }]}
              tipX={(v) => <em>Row {num(v)}, {gio(bang[v - 1].phut)}</em>}
              x={{ min: 1, max: Math.max(2, bang.length), ticks: [1, 5, 10, 15].filter((t) => t <= bang.length), fmt: (v) => num(v), label: 'Row' }}
              y={{ min: 1105, max: 1300, ticks: [1120, 1160, 1200, 1240, 1280], fmt: (v) => num(v), tip: gia }} refs={[TRAN, SAN]} />
          </figure>
          {!chot && (
            <>
              <div class="b27-viec">
                <p aria-live="polite">{chon.length ? <><b>{dongChu(chon.length)}</b> selected{chon.length < 4 && `: ${chon.map((id) => gio(BANG[id].phut)).join(', ')}`}. <b>{luotChu(con)}</b> left.</> : <>Tap a row to select it. <b>{luotChu(con)}</b> left.</>}</p>
                <div class="b27-nut" role="group" aria-label="Actions for the selected rows">
                  <button type="button" class="btn led" disabled={!chuaHoi.length || chuaHoi.length > con} onClick={() => keep({ hoi: [...hoi, ...chuaHoi] })}>Cross-check</button>
                  <button type="button" class="btn led" disabled={!suaDuoc.length} onClick={sua}>Correct to match</button>
                  <button type="button" class="btn led" disabled={!chon.length} onClick={xoa}>{xoaHet ? 'Restore' : 'Delete'}</button>
                </div>
              </div>
              <div class="b27-xin">
                <Slider label="Fetch a missing minute" value={phut} onInput={setPhut} min={0} max={15} fmt={gio} />
                <button type="button" class="btn led" disabled={coPhut(phut) || con < 1} onClick={() => keep({ them: [...them, phut] })}>{coPhut(phut) ? `${gio(phut)} is already in the table` : con < 1 ? 'No checks left' : `Fetch ${gio(phut)}, uses 1 check`}</button>
              </div>
              <div class="b27-may">
                <Segments label="Flag outliers automatically" value={may} onChange={(v) => { keep({ may: v }); }} options={[{ v: 'tat', ten: 'Off' }, ...Object.entries(LUAT_MAY).map(([v, l]) => ({ v, ten: l.ten }))]} />
                {may !== 'tat' && <p class="hint">{LUAT_MAY[may].y} This rule flags {to.length} of the {BANG.length} rows. Whether they’re really wrong is up to you.</p>}
              </div>
            </>
          )}
        </div>
        {!chot && (
          <div class="controls">
            <button type="button" class="btn led solid" disabled={viec < 3} onClick={nop}>Lock this table and run the algorithms</button>
            <p class="hint">{viec < 3 ? `${viec ? `${viec} fixed so far.` : 'Nothing fixed yet.'} You need at least three fixes before you can lock the table.` : 'Lock it when you think all the errors are gone.'}</p>
          </div>
        )}
        {chot && <KetQua guess={guess} xu={xu} them={them} ket={ket} read={read} lai={lai} loi={desk.loi} dat={dat} />}
      </div>
      {!unlocked && <p class="fine">The explanation opens once you lock the table.</p>}
    </>
  );
}

function KetQua({ guess, xu, them, ket, read, lai, loi, dat }) {
  const c = cham(xu, them), ban = haiKetQua(bangSau(xu, them));
  const nhieu = useMemo(() => demNhieuBang(SO_BANG), []);
  const hang = (id, ten, k, tone) => ({ id, tone, o: [ten, num(k.dong), <Diem v={k.hoiQuy} />, <Diem v={k.quanTinh} />] });
  const mat = c.oan.filter((id) => id === 10 || id === 11).length;
  return (
    <div class="b27-kq verdict" ref={ket} tabIndex={-1}>
      <h3>Two algorithms on five versions of the same table</h3>
      <NhatKy label="Profit and loss of the two algorithms on each version" cot={['Table used', 'Rows', 'Mean reversion', 'Momentum']} dong={[
        hang('tho', 'As received', THO), hang('sd', 'Auto-delete beyond 3 standard deviations', haiKetQua(mayLoc('sd'))),
        hang('tv', 'Auto-delete over 10 points from the median', haiKetQua(mayLoc('tv'))), hang('ban', <b>The table you just locked</b>, ban), hang('dung', 'Correct table, all from the second source', DUNG)]} />
      <p class="hint">Mean reversion buys when the price is more than 6 points below the average of the last three rows, sells when it’s more than 6 above, and closes on the next row. Momentum does the opposite. Results are in points, after a cost of 1 point per <Term k="vonggiaodich">round trip</Term>.</p>
      <p><b>You guessed the 62-point profit {DOAN[guess]}.</b> On the correct table, mean reversion loses {num(-DUNG.hoiQuy, 1)} points, while momentum, which does the opposite, makes {num(DUNG.quanTinh, 1)}. {ban.hoiQuy > 20 ? `On your table mean reversion still shows a profit of ${num(ban.hoiQuy, 1)} points. A single bad price is enough to keep the fake profit alive.` : mat ? 'Your table lost the real drop as well, which was the part most worth looking at.' : 'On your table that profit is gone too.'}</p>
      <h3>You fixed {6 - c.sot.length} of 6 errors{c.oan.length > 0 && ` but deleted ${dongChu(c.oan.length).replace(' ', ' good ')}`}</h3>
      <ul class="b27-loi">
        {LOI.map((l) => <li key={l.id}><span class="q-mark" aria-hidden="true">{c.sot.includes(l.id) ? '✕' : '✓'}</span><span><b>{l.ten}{c.sot.includes(l.id) && (l.id === 'gio' && matPhut7(xu, them) ? ' (minute 09:07 is gone)' : ' (you missed it)')}</b><small>{l.y}{l.id === 'gio' && matPhut7(xu, them) && ' You deleted this row, so the table now has no 09:07 even though its price was right. Correct the time instead, or fetch 09:07 from the second source.'}</small></span></li>)}
        <li><span class="q-mark" aria-hidden="true">{mat ? '✕' : '✓'}</span><span><b>The 14-point drop at 09:10 is real{mat ? ', but you deleted it' : ''}</b><small>Volume that minute is six times the minute before, and the second source shows the same price. People really were dumping contracts.</small></span></li>
      </ul>
      <figure>
        <figcaption>The same test on {num(SO_BANG)} random tables, each with all six kinds of error. The bars count the tables where mean reversion beats momentum.</figcaption>
        <Bars label="Number of tables where mean reversion beats momentum" max={SO_BANG} fmt={(v) => num(v)} rows={[{ id: 'b', ten: 'With the errors', v: nhieu.banHoiQuyHon }, { id: 's', ten: 'After cleaning', v: nhieu.sachHoiQuyHon }]} />
      </figure>
      <p>On clean data, which one comes out ahead is a coin flip. With the errors left in, mean reversion looks better almost every time, so this table wasn’t specially picked to make the point.</p>
      <p class="hint">Fifteen minutes is far too short to judge either algorithm. All you’re seeing here is how far bad data can push the result.</p>
      {loi === c.n && <p>Your desk now has <b>{loi ? `${loiChu(loi)} left` : 'no errors left'}</b>. Deleting a good row counts as an error too.</p>}
      {loi !== c.n && (
        <div>
          <p>Your desk is recorded with {loi ? `${loiChu(loi)} left` : 'no errors left'}. This time you finished with {c.n ? loiChu(c.n) : 'none'}. If you record the new result, your algorithm has to run again from step 4.</p>
          <button type="button" class="btn led" onClick={() => dat('loi', c.n)}>Record this on my desk</button>
        </div>
      )}
      <div class="actions">
        <button type="button" class="btn led solid" onClick={read}>See why</button>
        <button type="button" class="btn led" onClick={lai}>Start this table over</button>
      </div>
    </div>
  );
}

// How far the leftover errors push step 4 of the desk. No hypothesis chosen yet: show all three.
function LoiVaoBan() {
  const { desk } = useBan();
  const n = desk.loi ?? 0, xem = n || 3;
  const ds = desk.giaThuyet ? [desk.giaThuyet] : Object.keys(GIA_THUYET);
  const kq = useMemo(() => ds.map((gt) => {
    const lai = (loi) => chayBan(HAT[gt], { giaThuyet: gt, loi }, 4).buoc[4].nam;
    return { gt, sach: lai(0), ban: lai(xem) };
  }), [desk.giaThuyet, xem]);
  const pc = (x) => `${num(x * 100, 1)}%`;
  return (
    <>
      <p>This carries over to your own algorithm. Your desk has {n ? `${loiChu(n)} left` : 'no errors left'}. In step 4, each leftover error becomes one closing price somewhere in the past that is off by 5% to 8%. {n ? 'Here is what that does' : 'Here is what 3 leftover errors would do'} to the yearly return in your backtest:</p>
      <ul>
        {kq.map((k) => <li key={k.gt}><b>{GIA_THUYET[k.gt].ten}</b>: from {pc(k.sach)} to {pc(k.ban)}, {k.ban > k.sach ? 'better than the truth' : 'worse than the truth'}.</li>)}
      </ul>
      {n > 0 && <p class="fine">To get your desk down to zero errors, scroll up and press “Start this table over.”</p>}
    </>
  );
}

const MO_DAU = {
  giu: 'You expected the profit to survive. On clean data it becomes a loss of 10.1 points.',
  nua: 'You expected half the profit to survive. On clean data it becomes a loss of 10.1 points.',
  khong: 'You expected zero, which only happens if you delete the real drop too. Cleaned properly, the table shows a loss of 10.1 points.',
  lo: 'You were right. On clean data the 62-point profit becomes a loss of 10.1 points.',
};

export default function Bai27() {
  return (
    <LessonShell id={27}
      intro={
        <div class="prose">
          <p>You’ve just received 16 rows of prices for a VN30 <Term k="hopdongtuonglai">futures contract</Term>, one row per minute. Run on this table, a <Term k="hoiquy">mean reversion</Term> algorithm makes 62 <Term k="diem">points</Term>. That’s {money(6.2e6)} per contract in 15 minutes.</p>
          <p>A colleague wants to switch it on with real money right away. But as you skim the table, a few rows look a little strange.</p>
        </div>
      }
      slip={{
        title: 'Once the table is clean, what happens to the 62-point profit?',
        options: [
          { id: 'giu', text: 'It stays about the same. A few bad rows can’t change the picture' },
          { id: 'nua', text: 'It’s still a profit, but about half the size' },
          { id: 'khong', text: 'It drops to zero, because no trades are left' },
          { id: 'lo', text: 'It turns into a loss, because the bad rows made all the profit' },
        ],
        say: (g) => `it ${DAY[g]}`,
      }}
      sim={(p) => <DonBang {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p>A mistyped price jumps away and comes right back a minute later. That is the very move mean reversion bets on, so each bad price became a winning trade, filled at a price that never existed. Bad data distorts your tests and your live trading alike (<Page n="87" />).</p>
          <p>Start by putting every source into one standard format, timestamps included (<Page n="88" />). Then compare sources to find data that is missing, duplicated, invalid, or an outlier. Vietnamese derivatives prices have been <Term k="dongbang">frozen</Term> before because the trading system was overloaded, and one invalid price usually points to a whole stretch that needs fixing (<Page n="89" />).</p>
          <p>When sources disagree, trust the <Term k="nguoncoso">base data source</Term>. For Vietnam’s derivatives, that’s HNX. If a source is full of errors and you can’t collect it automatically, skip it for now (<Page n="88" />).</p>
          <p>Automatic rules can only flag. The 3-standard-deviation rule missed 1,130.4, because two bad prices had pushed the <Term k="dolechchuan">standard deviation</Term> up to 30 points. The stricter <Term k="trungvi">median</Term> rule wiped out the real drop as well. So check first, then fix.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <LoiVaoBan />
          <HienNay k="bien-do-phai-sinh" />
          <HienNay k="bien-do-hnx" />
        </>
      }
    />
  );
}
