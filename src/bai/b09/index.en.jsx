import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { num, pct, signed } from '../../core/format.js';
import { giua, useTien } from '../../core/nhip.js';
import { BAN_DAU, chayMot, COC, dam, SEED, SO_LENH, VON } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b09.css';

const CAT = { 0: 'none', 4: '4 points', 10: '10 points' };
const DAT = { ngay: 'market order', cho: 'limit order' };
const SAY = { gop: 'put in the 100 million', 'cat-lo': 'put the money in, with a 4-point stop-loss', hoi: 'ask what a losing trade costs', cho: 'wait another month, then put the money in' };
const giong = (a, b) => a.cat === b.cat && a.hd === b.hd && a.dat === b.dat && a.mo === b.mo;

function O({ so, ten, children }) {
  return <li><span class="b09-so">{so}</span><div><b>{ten}</b>{children}</div></li>;
}

function LapRap({ guess, play, keep, unlock, unlocked, read }) {
  const phieu = play?.phieu ?? BAN_DAU, lan = play?.lan ?? [], xem = play?.xem ?? 0;
  const kq = useRef(null), bang = useRef(null);
  const nay = lan.at(-1);
  const chay = useMemo(() => nay && chayMot(SEED, nay), [nay]);
  const truoc = useMemo(() => lan.slice(-3, -1).map((c) => chayMot(SEED, c)), [lan]);
  // On a phone the board sits below the spec, so scroll to it when it is off screen.
  const nhin = () => setTimeout(() => {
    kq.current?.focus({ preventScroll: true });
    const top = bang.current?.getBoundingClientRect().top ?? 0;
    if (top < 0 || top > innerHeight * 0.5) bang.current.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, 0);
  const doi = (x) => keep({ phieu: { ...phieu, ...x } });
  const chayPhieu = (p = phieu) => {
    const sau = [...lan.filter((l) => !giong(l, p)), p].slice(-30);
    keep({ lan: sau, xem: 300, phieu: p });
    if (p.mo) unlock();
    nhin();
  };
  const khac = lan.filter((l) => !l.mo), thuCat = khac.some((l) => l.cat > 0), thuNho = khac.some((l) => l.hd < 3);
  const moDuoc = khac.length >= 3 && thuCat && thuNho;
  const duThay = lan.some((l) => l.mo);
  const den = xem === 20 ? 20 : chay?.het ?? SO_LENH;
  const diem = chay ? chay.duong.slice(0, den + 1) : [VON];
  const b20 = useMemo(() => chayMot(SEED, BAN_DAU, 20), []);
  const tienDo = useTien(nay ? `${xem}/${lan.length}/${nay.cat}/${nay.hd}/${nay.dat}/${nay.mo}` : null, 900);
  const dang = nay && giong(nay, phieu);
  const am = nay ? dam(nay) : null;
  const mau = (v) => (v > VON + 0.05 ? 'up' : v < VON - 0.05 ? 'down' : 'tc');

  return (
    <>
      <div class="lead">
        <h2>Keep his algorithm running</h2>
        <p>Below is the spec of his algorithm, in six parts. In the first month it made 20 trades and won 19. Replay those 20 first, then let it run on to {SO_LENH} trades.</p>
      </div>
      <div class="b09-khung">
        <ol class="b09-phieu" aria-label="The algorithm’s spec, six parts">
          <O so="1" ten="Position entry point"><p>{phieu.mo ? 'A new signal. In the first 12 price moves after entry, about 60% go the right way.' : <>Buy when the price has just dropped 3 <Term k="diem">points</Term>.{moDuoc && ' Measured over and over, the price is equally likely to go up or down after this signal.'}</>}</p>
            {duThay && <Segments label="Which signal" value={phieu.mo} onChange={(mo) => doi({ mo })} options={[{ v: false, ten: 'His' }, { v: true, ten: 'With an edge' }]} />}</O>
          <O so="2" ten="Take-profit point"><p>Close at a gain of 2 points. If that never comes, close at the end of the session.</p></O>
          <O so="3" ten="Stop-loss point">
            {xem === 300 ? <Segments label="Stop-loss level" value={phieu.cat} onChange={(cat) => doi({ cat })} options={[0, 10, 4].map((v) => ({ v, ten: CAT[v] }))} /> : <p>None. “The price always comes back.”</p>}</O>
          <O so="4" ten="Target market"><p>The nearest-month VN30 <Term k="hopdongtuonglai">futures contract</Term>.</p></O>
          <O so="5" ten="Position sizing">
            {xem === 300 ? <><Segments label="Contracts per trade, on 100 million VND" value={phieu.hd} onChange={(hd) => doi({ hd })} options={[1, 2, 3]} /><p class="fine">Needs {num(phieu.hd * COC)} million VND of margin. One point up or down is worth {num(phieu.hd * 100000)} VND.</p></> : <p>As big as possible: 3 contracts, which tie up 78 million VND of <Term k="kyquy">margin</Term> out of 100 million.</p>}</O>
          <O so="6" ten="Trading tactics">
            {xem === 300 ? <Segments label="When a signal comes, send a" value={phieu.dat} onChange={(dat) => doi({ dat })} options={['ngay', 'cho'].map((v) => ({ v, ten: DAT[v] }))} /> : <p>Always a <Term k="lenhthitruong">market order</Term>, filled at once at whatever price is there.</p>}
            {xem === 300 && <p class="fine">{phieu.dat === 'ngay' ? 'Fills at once. Fees and slippage cost 0.95 points per round trip.' : 'Waits for a good price. Fees and slippage drop to about 0.64 points per round trip, but you miss a quarter of the signals.'}</p>}</O>
          {xem === 300 && <li class="b09-nut"><button type="button" class="btn" disabled={dang} onClick={() => chayPhieu()}>Run 300 trades with this setup</button>{dang && <p class="fine">You just ran this setup. Change something to run it again.</p>}</li>}
        </ol>
        <div class="board" ref={bang}>
          <div class="board-head"><h3>100 million VND, {xem === 20 ? 20 : SO_LENH} trades</h3><span>Simulated prices and trades</span></div>
          {xem < 300 && <div class="controls">
            {xem === 0 && <button type="button" class="btn led solid" onClick={() => { keep({ xem: 20, lan: [BAN_DAU], phieu: BAN_DAU }); nhin(); }}>Run the first 20 trades</button>}
            {xem === 20 && <button type="button" class="btn led solid" onClick={() => { keep({ xem: 300 }); nhin(); }}>Run on to trade 300</button>}
          </div>}
          <figure class="solo">
            <figcaption>Account after each trade, in million VND. The yellow line is the 100 million you started with.{truoc.length > 0 && xem === 300 ? ' Faint lines are earlier runs.' : ''}</figcaption>
            <LineChart height={240} den={tienDo === 1 ? undefined : giua(xem === 300 && lan.length === 1 ? 20 : 0, den, tienDo)} label={chay ? `Account after ${den} trades: ${num(diem.at(-1), 1)} million VND` : 'No trades yet.'}
              series={[...(xem === 300 ? truoc : []).map((t, i) => ({ id: `t${i}`, ghost: true, points: t.duong.map((v, j) => [j, v]) })), { id: 'nay', name: 'account', tone: mau(diem.at(-1)), points: xem ? diem.map((v, i) => [i, v]) : [] }]}
              tipX={(v) => <em>After trade {num(v)}</em>}
              x={{ min: 0, max: xem === 300 ? 300 : 20, ticks: xem === 300 ? [0, 100, 200, 300] : [0, 5, 10, 15, 20], fmt: (v) => num(v), label: 'Trades' }}
              y={xem === 300 ? { min: 40, max: 150, ticks: [40, 60, 80, 100, 120, 140], fmt: (v) => num(v), tip: (v) => `${num(v, 1)} million` } : { min: 94, max: 106, ticks: [94, 97, 100, 103, 106], fmt: (v) => num(v), tip: (v) => `${num(v, 1)} million` }} refs={[VON]} />
          </figure>
          {xem === 20 && (
            <div class="verdict" tabIndex={-1} ref={kq}>
              <p><b>He told the truth: {b20.thang} wins in 20 trades, and the account is up to {num(b20.von, 1)} million VND.</b> But the single loss cost about {num(-b20.te)} points, as much as {num(Math.round(-b20.te / 1.05))} wins put together. And that was only one loss.</p>
            </div>
          )}
          {xem === 300 && (
            <>
              <div class="stats b09-o">
                <Stat label={<Term k="tylethang">Win rate</Term>} value={pct(chay.thang / chay.vao)} note={`over ${chay.vao} trades`} />
                <Stat label="Money left" value={`${num(chay.von, 1)} million`} tone={mau(chay.von)} note={chay.het ? `short of margin at trade ${chay.het}` : 'made it to trade 300'} />
                <Stat label="Worst trade" value={`${signed(chay.te, 1)} points`} tone="down" note={`cost ${num(-chay.te * nay.hd * 0.1, 1)} million`} />
                <Stat label="Of 200 other people" value={`${am.lai} made money`} tone={am.lai > 100 ? 'up' : 'down'} note={am.het ? `${am.het} ran short of margin and stopped` : 'none ran short of margin'} />
              </div>
              <div class="verdict" tabIndex={-1} ref={kq}>
                <Loi {...{ guess, lan, nay, chay, am, moDuoc, khac, thuCat, thuNho }} />
                <div class="actions">
                  {moDuoc && !duThay && <button type="button" class="btn led solid" onClick={() => chayPhieu({ ...phieu, mo: true })}>Give part 1 a signal with an edge</button>}
                  {unlocked && <button type="button" class="btn led solid" onClick={read}>See why</button>}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      {lan.length > 1 && (
        <div class="board b09-so-sanh">
          <div class="board-head"><h3>Setups you have run</h3><span>All on the same prices</span></div>
          <NhatKy label="Setups you have run" cot={['Signal', 'Stop-loss', 'Contracts', 'Order', 'Left (million VND)', 'Winners out of 200']}
            dong={lan.slice(-8).map((l, i) => { const c = chayMot(SEED, l), d = dam(l); return { id: i, tone: mau(c.von), o: [l.mo ? 'new' : 'his', CAT[l.cat], l.hd, l.dat === 'ngay' ? 'market' : 'limit', c.het ? <>{num(c.von, 1)}<small class="b09-dung">stopped at trade {c.het}</small></> : num(c.von, 1), d.lai] }; })} />
          {lan.slice(-8).some((l) => chayMot(SEED, l).het) && lan.slice(-8).some((l) => !chayMot(SEED, l).het) && <p class="hint">A setup that runs short of margin stops early, so it can show more money left than one that lasted all 300 trades.</p>}
        </div>
      )}
      <p class="fine">{!unlocked ? 'All prices here are simulated.' : 'The price moves 240 times a session, one point at a time, with even odds of up or down. The signal “with an edge” is an assumption. In real life you have to find one yourself. This price path was picked to match his 19 wins out of 20, while each of the 200 other people gets a random path of their own.'} Margin is 20% of the contract value at 1,300 points, or 26 million VND per contract. The 0.95 points of cost are 0.25 for taxes and fees, estimated for this lesson, plus 0.7 for slippage, from the book (<Page n="107" />).</p>
      {!unlocked && <p class="fine">To open the explanation, run at least two more setups. Include one with a stop-loss and one with fewer contracts, then replace the signal in part 1.</p>}
    </>
  );
}

const thang2 = (c) => { let k = 0; for (let i = 20; i < 40; i++) if (c.duong[i + 1] > c.duong[i]) k++; return k; };
function Loi({ guess, lan, nay, chay, am, moDuoc, thuCat, thuNho, khac }) {
  if (!nay.mo && lan.some((l) => l.mo)) return <p><b>Back on the old signal, {am.lai ? `only ${am.lai} of the 200 people ${am.lai === 1 ? 'makes' : 'make'} money` : 'none of the 200 people makes money'}.</b> When the signal in part 1 has no edge, no change to the other parts can stop trading costs from eating the account.</p>;
  if (nay.mo) return <p><b>This time {am.lai} of the 200 people made money.</b> {nay.cat === 0 || nay.hd === 3 ? `Even with an edge, ${am.het ? `${am.het} of them still ran short of margin and had to stop` : 'the size of the worst loss still depends on the contracts and the stop-loss'}. Change parts 3 and 5 to see what they can do once the signal is good.` : 'The profit comes from the entry signal. The stop-loss and the number of contracts keep one bad trade from taking all of it back.'}</p>;
  if (lan.length === 1) return <p><b>The win rate is still {pct(chay.thang / chay.vao)}, and yet by trade {chay.het} there is not enough left for the 78 million VND of margin that 3 contracts need. Trading stops.</b> {{ gop: `You put in 100 million VND and have ${num(chay.von, 1)} million left.`, 'cat-lo': `With no stop-loss, 100 million VND turned into ${num(chay.von, 1)} million. A stop-loss is exactly what you asked for. You can set it now, so see whether it saves him.`,
    hoi: `You asked the right question: one loss costs far more than one win brings in. Anyone who put the money in without asking has ${num(chay.von, 1)} million VND left.`,
    cho: `You waited another month. He won ${thang2(chay)} of 20 trades again, so you put the money in, even though the account had slipped from ${num(chay.duong[20], 1)} to ${num(chay.duong[40], 1)} million VND. Your 100 million is now ${num(100 + chay.von - chay.duong[40], 1)} million.` }[guess]} Parts 3, 5 and 6 can be changed now. Try to rescue this algorithm.</p>;
  if (!moDuoc) return <p>Of 200 people trading this setup, {am.lai ? `only ${am.lai} made money` : 'nobody made money'}. {nay.cat ? `The worst trade now costs just ${num(-chay.te, 1)} points. ` : ''}{khac.length < 3 ? 'Keep changing things and see if any setup saves it.' : !thuCat ? 'You haven’t tried a stop-loss yet.' : !thuNho ? 'You haven’t tried fewer contracts yet.' : ''}</p>;
  const nhat = Math.max(...khac.map((l) => dam(l).lai));
  return <p><b>You have tried {khac.length} setups. {nhat ? `Even the best one made money for only ${nhat} of the 200 people.` : 'Not one of them made money for any of the 200 people.'}</b> {guess === 'cat-lo' ? 'The stop-loss you asked for makes each loss smaller, but it also makes losses more frequent. ' : 'A stop-loss makes each loss smaller and fewer contracts slow the losses down, but the account still shrinks. '}The one thing you haven’t touched is part 1. When you measure it, the price is equally likely to go up or down after his signal, so the only sure thing is the cost of each trade. And still, out of 1,000 people trading exactly this way, 380 could brag about 19 or 20 wins in their first month.</p>;
}

export default function Lesson09() {
  return (
    <LessonShell id={9}
      intro={
        <div class="prose">
          <p>A friend is showing off his <Term k="thuattoan">algorithm</Term> for trading <Term k="vn30">VN30</Term> futures. In its first month it made 20 <Term k="lenh">trades</Term> and won 19. He wants you to put in 100 million VND and split the profit.</p>
          <p>You ask what happens when the price goes the wrong way. He laughs. “I don’t use a <Term k="catlo">stop-loss</Term>. The price always comes back.”</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'What do you tell him?',
        options: [
          { id: 'gop', text: 'I’m in. With 95% wins it’s hard to lose' },
          { id: 'cat-lo', text: 'I’m in, but only with a 4-point stop-loss to be safe' },
          { id: 'hoi', text: 'Not yet. How much does a loss cost compared with a win?' },
          { id: 'cho', text: 'Give it another month. If it still wins over 90%, I’m in' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <LapRap {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 'gop' && 'Your money shrank by 23.5 million VND even though the win rate stayed around 90%. '}
            {g === 'cat-lo' && 'A 4-point stop-loss made each loss smaller, but still none of the 200 people made money. '}
            {g === 'hoi' && 'You asked the right question. A 95% win rate tells you nothing until you know what a loss costs. '}
            {g === 'cho' && 'In the second month he won 19 of 20 again, even though the account had already shrunk. By your own rule, you would still have put your money in. '}
            Trading without a stop-loss buys you many small wins at the price of a few huge losses. That pattern is common in <Term k="hoiquy">mean-reversion</Term> and <Term k="luotsong">scalping</Term> strategies (<Page n="28" />).
          </p>
          <p>Every algorithm needs an entry point for its <Term k="vithe">position</Term> and a <Term k="chotloi">take-profit</Term> point. The other four parts make it complete (<Page n="28–29" />). In this simulation, the edge comes only from part 1. The rest keep one bad trade, an oversized position or <Term k="truotgia">slippage</Term> from taking it away.</p>
          <p>A signal doesn’t always get you a position either. With some strategies the <Term k="tylekhop">fill rate</Term> is below one in ten (<Page n="28" />). And each security attracts its own crowd of traders, so rules that suit one may not suit another (<Page n="29" />).</p>
          <p>The book estimates that 95% of algorithms in Vietnam put the whole account into every trade and ignore <Term k="tytrong">position sizing</Term>. When several algorithms share one account, that is likely to bring everything down within three years (<Page n="29" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>The algorithm you pick in lesson 12 needs all six parts too. If you aren’t sure about a number, steps 4 and 5 will test it on past data.</p>
          <p>As for part 6, if you trade stocks, these are the order types the exchange accepts:</p>
          <HienNay k="loai-lenh-co-so" />
        </>
      }
    />
  );
}
