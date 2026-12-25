import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { normal, rng } from '../../core/rng.js';
import { num, pct, signed, signedPct } from '../../core/format.js';
import { buoiSang, cong, congKH, DUNG, HAT, ID_KH, ID_MA, KY_HAN, lenh, loi, MA, NGUONG, PHAN, rong, SO_BUOI, thieu, TONG_KH, traiDau } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b57.css';

const SAY = { dua: 'send the 320 billion', nua: 'send the 320 billion, but trade half the size', tach: 'don’t send it, ask for VN30 on its own', thoi: 'don’t send it, foreign investors don’t matter here' };
const LENH = { mua: 'placed a buy order', ban: 'placed a sell order', ngoai: 'stayed out' };
const NHOM = { trong: 'VN30', ngoai: 'not in VN30', roi: 'just left VN30' };
const DAO_HAN = { '9/2022': 'September 2022', '10/2022': 'October 2022', '12/2022': 'December 2022', '3/2023': 'March 2023' };
const ty = (x) => `${signed(x)} billion`;
const dongSo = (n) => `${n} ${n === 1 ? 'row' : 'rows'}`;
const mau = (x) => (x > 0 ? 'up' : x < 0 ? 'down' : 'tc');
const doiDong = (ds, id) => (ds.includes(id) ? ds.filter((x) => x !== id) : [...ds, id]);
const giong = (a, b) => !!b && a.length === b.length && a.every((x) => b.includes(x));

const VI = {
  h: () => <><b>Stock H alone added 390 billion to that number</b>, and H isn’t in the VN30. VN30 futures follow the 30 stocks in the index, so what happens to H doesn’t move them.</>,
  g: (ds) => <>Stock G <b>dropped out of the VN30 at the last review</b>. You are still using the old list, so 130 billion of your total doesn’t belong there{lenh(cong(ds)) === 'ngoai' && ', and the total lands in the range where the algorithm stays out'}.</>,
  k: (ds) => <>Stock K isn’t in the VN30.{!thieu(ds).length && ' It’s small enough that the order comes out the same this time. Leave it in, and on another day the order could be wrong.'}</>,
  thieu: () => <>VN30 futures follow the whole index, so every stock in it counts, including the ones foreign investors are selling.</>,
};
const conThieu = (ds) => (thieu(ds).length ? ` You are still missing ${thieu(ds).join(', ')}.` : '');

function LapCong({ guess, play, keep, unlock, read }) {
  const p = { o: 1, chon: ID_MA, nop: null, chonK: ['m1'], nopK: null, phan: 0.4, ...play };
  const kq = useRef(null), dau = useRef(null);
  const xem = (ref) => setTimeout(() => ref.current?.focus({ preventScroll: ref === kq }), 0);
  const tong = cong(p.chon), sai = p.nop && loi(p.nop), xong1 = sai === 'dung';
  const tongK = congKH(p.chonK), xong2 = !!p.nopK && congKH(p.nopK) === TONG_KH;
  const nop1 = () => { keep({ nop: p.chon }); xem(kq); };
  const nop2 = () => { keep({ nopK: p.chonK }); if (congKH(p.chonK) === TONG_KH) unlock(); xem(kq); };
  const lech = useMemo(() => buoiSang(rng(HAT), normal, p.phan), [p.phan]);

  return (
    <>
      <div class="lead" ref={dau} tabIndex={-1}>
        <h2>Fill in the two empty boxes</h2>
        <p>Your desk’s data portal is modeled on Algotrade’s Intel Center. The first two boxes hold raw data you can use as it comes. The other two have to be calculated, and whoever does that decides which rows to add up. Today that’s you.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Your desk’s data portal, 11:00</h3><span>Simulated</span></div>
        <div class="stats">
          <Stat label="VN30 futures" value={num(1250.4, 1)} note="raw data" />
          <Stat label="US 500 overnight" value={signedPct(0.004, 1)} tone="up" note="raw data" />
          <Stat label="Foreign net buying, VN30" value={xong1 ? ty(cong(DUNG)) : 'empty'} tone={xong1 ? 'down' : ''} note={xong1 ? 'you just worked it out' : 'first box'} />
          <Stat label="Futures they hold" value={xong2 ? num(TONG_KH) : 'empty'} note={xong2 ? 'on 9 September 2022' : 'second box'} />
        </div>

        {p.o === 1 && (
          <>
            <p class="b57-chu"><b>First box: foreign net buying in the VN30.</b> To keep it short, let’s say foreign investors traded only nine stocks this morning. The news added up all nine rows. Select a row to leave it out or put it back in, then send the total to the algorithm.</p>
            <NhatKy label="Foreign trading by stock up to 11:00, in billion VND" cot={['Stock', 'Group', 'Bought', 'Sold', 'Net']} picked={p.chon} onPick={(id) => keep({ chon: doiDong(p.chon, id) })}
              dong={MA.map((m) => ({ id: m.id, o: [m.ten, NHOM[m.ro], num(m.mua), num(m.ban), <span class={mau(rong(m.id))}>{signed(rong(m.id))}</span>] }))} />
            <p class="hint">In billion VND. The algorithm’s rule is to buy above +{NGUONG} billion, sell below −{NGUONG} billion, and stay out in between.</p>
            <div class="controls">
              <p class="b57-dem">Adding {dongSo(p.chon.length)}: <b class={mau(tong)}>{ty(tong)}</b></p>
              <button type="button" class="btn led solid" disabled={!p.chon.length || giong(p.chon, p.nop)} onClick={nop1}>{giong(p.chon, p.nop) ? 'The algorithm has this number' : 'Send it to the algorithm'}</button>
            </div>
            {p.nop && (
              <div class="b57-kq" ref={kq} tabIndex={-1}>
                <p><b>The algorithm got {ty(cong(p.nop))} and {LENH[lenh(cong(p.nop))]}.</b> {!xong1 && <>{VI[sai](p.nop)}{conThieu(p.nop)} Change the rows and send it again.</>}</p>
                {xong1 && (
                  <>
                    <p>These are exactly the stocks that VN30 futures follow. {guess === 'dua' || guess === 'nua'
                      ? `You wanted to send the 320 billion, which would have made the algorithm buy${guess === 'nua' ? ' at half size' : ''}. Inside the VN30, though, foreign investors are net sellers of 180 billion.`
                      : guess === 'tach' ? 'You asked for the VN30 on its own, and its number has the opposite sign: +320 billion for the whole exchange, −180 billion inside the VN30.' : 'You were right not to use the number in the news. But there is another one that does matter for the futures: inside the VN30, foreign investors are net sellers of 180 billion.'}</p>
                    <p>Nobody knows where the price will go this afternoon. At least the algorithm now has the number its rule asks for.</p>
                    <div class="actions"><button type="button" class="btn led solid" onClick={() => { keep({ o: 2 }); xem(dau); }}>Go to the second box</button></div>
                  </>
                )}
              </div>
            )}
          </>
        )}

        {p.o === 2 && (
          <>
            <p class="b57-chu"><b>Second box: how many VN30 futures contracts are foreign investors <Term k="vithemua">long</Term>?</b> The book gives these numbers for 9 September 2022 (<Page n="220" />). This site added the expiry months. Until now your algorithm has only read VN30F1M, the contract that expires first and trades the most.</p>
            <NhatKy label="Contracts held by foreign investors, by contract month" cot={['Contract', 'Expires', 'Held']} picked={p.chonK} onPick={(id) => keep({ chonK: doiDong(p.chonK, id) })}
              dong={KY_HAN.map((k) => ({ id: k.id, o: [k.ten, DAO_HAN[k.han], num(k.giu)] }))} />
            <div class="controls">
              <p class="b57-dem">Adding {dongSo(p.chonK.length)}: <b>{num(tongK)} contracts</b></p>
              <button type="button" class="btn led solid" disabled={!p.chonK.length || giong(p.chonK, p.nopK)} onClick={nop2}>{giong(p.chonK, p.nopK) ? 'The algorithm has this number' : 'Send it to the algorithm'}</button>
            </div>
            {p.nopK && (
              <div class="b57-kq" ref={kq} tabIndex={-1}>
                {!xong2
                  ? <p><b>The algorithm got {num(congKH(p.nopK))} contracts and missed {num(TONG_KH - congKH(p.nopK))}, or {pct(1 - congKH(p.nopK) / TONG_KH)}.</b> {p.nopK.length === 1 && p.nopK[0] === 'm1' ? 'The September contract expires in six days. As foreign investors move over to October, this row shrinks, and the algorithm thinks they are leaving.' : 'Every contract here is a bet on the same VN30 index, so every row counts.'} Change the rows and send it again.</p>
                  : (
                    <>
                      <p><b>That’s all {num(TONG_KH)} contracts.</b> This time you needed every row, because all four contracts are bets on the VN30 index. In the first box, adding every row was the mistake. Before you add anything up, find out which number the rule needs.</p>
                      <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
                    </>
                  )}
              </div>
            )}
            {xong2 && (
              <figure class="b57-khac">
                <figcaption><b>This morning was picked because it shows the problem clearly. What about {SO_BUOI} others?</b></figcaption>
                <Segments label="Share of foreign money outside the VN30" value={p.phan} onChange={(v) => keep({ phan: v })} options={PHAN.map((v) => ({ v, ten: pct(v) }))} />
                <div class="b57-buoi" role="img" aria-label={`The two numbers have opposite signs on ${lech.filter(Boolean).length} of ${SO_BUOI} mornings.`}>{lech.map((x, i) => <i key={i} class={x ? 'b57-lech' : ''} />)}</div>
                <p class="hint">Each square is one simulated morning. It’s white when the number for the whole exchange and the number for the VN30 have opposite signs, which happens on {lech.filter(Boolean).length} of these {SO_BUOI}. In the long run it’s {pct(traiDau(p.phan))}, and these {SO_BUOI} were picked to come close to that. The math assumes that money inside and outside the VN30 moves independently.</p>
              </figure>
            )}
          </>
        )}
      </div>
      {!xong2 && <p class="fine">Fill in both boxes to open the explanation.</p>}
    </>
  );
}

const MO_DAU = {
  dua: 'You chose to send the 320 billion, so the algorithm would have bought. Inside the VN30, though, foreign investors were net sellers of 180 billion.',
  nua: 'Trading half the size makes a mistake cheaper, but the order still goes the wrong way. Inside the VN30, foreign investors were net sellers of 180 billion.',
  tach: 'You asked for the right number. Inside the VN30 it was −180 billion, the opposite of what the news suggested.',
  thoi: 'You were right that the number for the whole exchange is no use here. But foreign investors do matter for the futures, through the VN30 stocks they buy and sell.',
};

export default function Lesson57() {
  return (
    <LessonShell id={57}
      intro={
        <div class="prose">
          <p>It’s 11:00 and the news says: “<Term k="khoingoai">Foreign investors</Term> are <Term k="muarong">net buyers</Term> of 320 billion VND across the whole HOSE exchange.”</p>
          <p>Your algorithm trades <Term k="vn30">VN30</Term> futures, at about 125 million VND per contract. Its rule is to follow foreign investors: it buys when they are buying heavily and sells when they are selling heavily. Right now it’s waiting for you to give it a number.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Do you send the 320 billion to the algorithm?',
        options: [
          { id: 'dua', text: 'Yes. VN30 is the biggest group, so it goes the same way as the exchange' },
          { id: 'nua', text: 'Yes, but have the algorithm trade only half its usual size' },
          { id: 'tach', text: 'No. A number for the whole exchange doesn’t tell me about VN30' },
          { id: 'thoi', text: 'No. Foreign investors have nothing to do with VN30 futures' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <LapCong {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p>Intel Center is Algotrade’s data portal. It’s there to help you find ideas and test hypotheses (<Page n="216" />). Part of it is raw data: VN30 stocks, VN30F futures and eight world indexes. The rest has already been processed: foreign trading in VN30 stocks only, and the futures contracts foreign investors hold in all four <Term k="kyhan">contract months</Term> (<Page n="216–217" />).</p>
          <p>Why only the VN30? The first version was built for the <Term k="phaisinh">derivatives</Term> market, which the book says attracts over 95% of algorithmic traders (<Page n="216" />). The futures they trade follow those 30 stocks. A big purchase in any other stock makes the number for the whole exchange look good, but tells you nothing about the futures.</p>
          <p>Processed data saves you work, but somebody else’s choices are baked into it. Whoever’s number you use, ask what they added up and what time it comes out. Whether you can make money by following foreign investors is something you’ll test in lesson 58.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <HienNay k="algotrade-intel-center" />
          <p>The book says later versions will add VN30-VIX, a volatility index, and a tracker for foreign ownership of each stock, with a data API in the long term (<Page n="217" />). When this site checked the board on 23 December 2026, the first two weren’t there.</p>
          <HienNay k="hop-dong-moi-vn100" />
        </>
      }
    />
  );
}
