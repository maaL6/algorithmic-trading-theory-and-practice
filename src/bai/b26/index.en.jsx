import { useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Rich, Term } from '../../ui/bits.jsx';
import { Segments, Switch } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num } from '../../core/format.js';
import { chayThu, GIO_DON, GOI, goi, MA_TT, NGAN_SACH, THUAT_TOAN, thua, tong } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b26.css';

const SO = { mot: 'one package', ba: 'about three packages', sau: 'five or six packages', chin: 'all nine packages' };
const gioChu = (n) => num(n * GIO_DON, Number.isInteger(n * GIO_DON) ? 0 : 1);
const tenGoi = (ds) => ds.map((g) => goi[g].ten.toLowerCase()).join(', ');
const goiChu = (n) => `${num(n)} ${n === 1 ? 'package' : 'packages'}`;
const KET = { dung: 'It stopped for lack of data', nham: 'It ran, and bought the wrong stock', chay: 'It ran exactly as written' };

function MuaDuLieu({ guess, play, keep, unlock, unlocked, read }) {
  const dang = play?.dang ?? 'da', gioHet = play?.gio ?? {}, chayHet = play?.chay ?? {};
  const T = THUAT_TOAN[dang], gio = gioHet[dang] ?? [], da = chayHet[dang];
  const con = NGAN_SACH - tong(gio), kq = da && chayThu(dang, da), du = da ? thua(dang, da) : [];
  const doi = da && [...da].sort().join() !== [...gio].sort().join();
  const xongMa = MA_TT.filter((m) => chayHet[m] && chayThu(m, chayHet[m]).trang === 'chay');
  const ketQua = useRef(null);

  const bat = (g, v) => keep({ gio: { ...gioHet, [dang]: v ? [...gio, g] : gio.filter((x) => x !== g) } });
  const chay = (ds) => {
    const chayMoi = { ...chayHet, [dang]: ds };
    keep({ gio: { ...gioHet, [dang]: ds }, chay: chayMoi, lan: (play?.lan ?? 0) + 1 });
    if (MA_TT.every((m) => chayMoi[m] && chayThu(m, chayMoi[m]).trang === 'chay')) unlock();
    setTimeout(() => ketQua.current?.focus({ preventScroll: true }), 0);
  };
  const sau = MA_TT.find((m) => !xongMa.includes(m) && m !== dang);

  return (
    <>
      <div class="lead">
        <h2>Buy data for three algorithms</h2>
        <p>You have {NGAN_SACH} credits to spend on each algorithm. Read its rule, choose packages, then give it a one-day trial run. You’ll see what the algorithm checks at each step and whether your data has the answer. Every package you buy also takes about {num(GIO_DON, 1)} hours of cleaning a week.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Nine data packages for sale</h3><span>Simulated data, made-up package prices</span></div>
        <div class="b26-chon"><Segments label="Buying data for" value={dang} onChange={(m) => keep({ dang: m })} options={MA_TT.map((m) => ({ v: m, ten: `${THUAT_TOAN[m].ten}${xongMa.includes(m) ? ' ✓' : ''}` }))} /></div>
        <p class="b26-luat">Rule: <Rich text={T.luat} /></p>
        <div class="b26-goi">
          {GOI.map((g) => {
            const co = gio.includes(g.id), het = !co && g.diem > con;
            return <Switch key={g.id} label={`${g.ten}, ${g.diem} credits`} note={het ? `You have ${con} credits left, which isn’t enough. Drop another package first.` : g.mau} checked={co} disabled={het} onChange={(v) => bat(g.id, v)} />;
          })}
        </div>
        <div class="controls">
          <p class="b26-tien">You have <b>{goiChu(gio.length)}</b> for <b>{tong(gio)} of {NGAN_SACH}</b> credits{gio.length > 0 && `, plus ${gioChu(gio.length)} hours of cleaning a week`}.</p>
          <button type="button" class="btn led solid" disabled={!gio.length || (da && !doi)} onClick={() => chay(gio)}>{da && !doi ? 'Already run with these' : 'Run it for one day'}</button>
        </div>
        {kq && (
          <div class="b26-kq" ref={ketQua} tabIndex={-1}>
            <h3>{KET[kq.trang]}{doi && ' (from your previous run)'}</h3>
            <div><NhatKy label={`Trial run of ${T.ten}, step by step`} cot={['The algorithm checks', 'Result']} dong={kq.dong.map((d, i) => ({ id: i, o: [d.h, d.dam ? <b>{d.d}</b> : d.d] }))} /></div>
            <p>{kq.vi}</p>
            {du.length > 0 && <p>No step used <b>{tenGoi(du)}</b>. {kq.trang === 'chay' ? 'You overspent by' : 'That cost you'} {tong(du)} credits, plus {gioChu(du.length)} hours of cleaning every week.</p>}
            {kq.trang === 'chay' && dang === 'da' && <p>You guessed {SO[guess]}. {guess === 'mot' ? 'That is all it takes.' : 'This algorithm runs on just one.'}</p>}
            {kq.trang === 'chay' && dang === 'manh' && da.includes('CT') && <p>The dividend package isn’t wasted here. When a stock hands out bonus shares, its price drops sharply although nobody is dumping it. With this data, the algorithm won’t mistake that for weakness.</p>}
            {kq.trang === 'chay' && !doi && (du.length > 0 || sau) && (
              <div class="actions">
                {sau && <button type="button" class="btn led solid" onClick={() => keep({ dang: sau })}>Buy data for {THUAT_TOAN[sau].ten}</button>}
                {du.length > 0 && <button type="button" class="btn led" onClick={() => chay(da.filter((g) => !du.includes(g)))}>Drop the unused data and rerun</button>}
              </div>
            )}
          </div>
        )}
      </div>
      {xongMa.length === MA_TT.length
        ? <TongKet guess={guess} chay={chayHet} read={read} />
        : !unlocked && <p class="fine">The explanation opens once all three algorithms run as written. {xongMa.length} of {MA_TT.length} done so far.</p>}
    </>
  );
}

function TongKet({ guess, chay, read }) {
  const thuaHet = MA_TT.flatMap((m) => thua(m, chay[m])), it = MA_TT.map((m) => THUAT_TOAN[m].can.length);
  return (
    <div class="board b26-tong">
      <div class="board-head"><h3>Each algorithm needs different data</h3><span>Your guess: {SO[guess]}</span></div>
      <NhatKy label="Packages each algorithm needs and packages you bought" cot={['Algorithm', 'Needs', 'You bought', 'Unused']}
        dong={MA_TT.map((m) => ({ id: m, o: [THUAT_TOAN[m].ten, <>{num(THUAT_TOAN[m].can.length)}: {tenGoi(THUAT_TOAN[m].can)}</>, num(chay[m].length), num(thua(m, chay[m]).length)] }))} />
      <p>They need {it[0]}, {it[1]} and {it[2]} packages. {thuaHet.length ? `You bought ${goiChu(thuaHet.length)} you don’t need, which means ${gioChu(thuaHet.length)} hours a week spent cleaning data that nothing reads.` : 'You didn’t buy anything you don’t need.'} None of the three ever looked at macro data, commodities, foreign investor trades, put-through trades or insider trades.</p>
      <button type="button" class="btn led solid" onClick={read}>See why</button>
    </div>
  );
}

const MO_DAU = {
  mot: 'You were right: Momentum needs a single package.',
  ba: 'You guessed about three packages, but Momentum needs only one.',
  sau: 'You guessed five or six packages, but Momentum needs only one.',
  chin: 'You wanted all nine packages, but Momentum needs only one.',
};

export default function Bai26() {
  return (
    <LessonShell id={26}
      intro={
        <div class="prose">
          <p>Your desk is about to run three <Term k="thuattoan">trading algorithms</Term>, and you have to buy data for them. The vendor sells nine packages and is pushing one in particular, “insider trades.” Once you know what a company’s own bosses are buying, he says, there’s nothing left to guess.</p>
          <p>The first algorithm is called Momentum. Every minute it compares the price of <Term k="vn30">VN30</Term> <Term k="hopdongtuonglai">futures</Term> with the average of the last 20 minutes. It buys above the average, sells below it, and closes every <Term k="vithe">position</Term> at 14:25.</p>
        </div>
      }
      slip={{
        title: 'How many of the nine packages does Momentum need to run?',
        options: [
          { id: 'mot', text: 'One is enough' },
          { id: 'ba', text: 'About three: prices, macro data and foreign investor trades' },
          { id: 'sau', text: 'Five or six, because so many things move the market' },
          { id: 'chin', text: 'All nine, since a missing one could mean a missed signal' },
        ],
        say: (g) => SO[g],
      }}
      sim={(p) => <MuaDuLieu {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]} That package is market data: the ticker, the time, price and volume of every <Term k="khoplenh">fill</Term>, and the <Term k="giacho">bid and ask</Term> levels. It’s enough for most <Term k="phantichkythuat">technical analysis</Term> strategies (<Page n="84" />).</p>
          <p>To find out what an algorithm needs, read its rule the way you’d read code and ask where each number comes from. P/E includes the company’s earnings, so you need <Term k="baocaotaichinh">financial statements</Term> (<Page n="85" />). “Up more than the market” calls for a <Term k="chiso">market index</Term> (<Page n="86" />).</p>
          <p>Leave out the financial statements and the algorithm stops, so you know at once. Leave out the dividend data and it keeps going and buys the wrong stock without a single error. That second kind of gap is far more dangerous.</p>
          <p>The package the vendor pushed hardest is only good as a reference, because insiders can trade without reporting it (<Page n="84" />). Published <Term k="thoathuan">put-through trades</Term> (“deal transactions” in the book) can also differ from what really happened (<Page n="85" />). Macro data helps with medium-term forecasts, and which commodity prices matter depends on the industry (<Page n="86" />). Dividends and <Term k="esop">ESOPs</Term> shape how investors feel about a stock over the long term (<Page n="85" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>What about your own algorithm? All three hypotheses from lesson 12 (price momentum, mean reversion and grid) use nothing but prices, so your desk has just one package to buy. Put your effort into cleaning that one. The next lesson shows you how.</p>
          <HienNay k="chuyen-san-hnx-hose" />
        </>
      }
    />
  );
}
