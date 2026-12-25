import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { useWidth } from '../../core/app.jsx';
import { useBan } from '../../ban/ban.jsx';
import { NgauNhien } from '../../pages/ban.jsx';
import { num, pct, signedPct } from '../../core/format.js';
import { chayLuat, chiaCot, cuoi, DEM, DOAN_BUA, duong, giaCua, KHUNG, loai, NHAN_RA, SAU, SO_MA, SO_XAO, THAT, TRAM, xao } from './mo-phong.js';
import Canh from './canh.jsx';
import { useTien } from '../../core/nhip.js';
import ND from './noi-dung.js';
import './b49.css';

const MOI = { chon: [], xao: [] };
const tone = (x) => (x > 0.0005 ? 'up' : x < -0.0005 ? 'down' : 'tc');
const DoanSo = (p) => <Slider min={0} max={100} step={1} label="Up or down by over 15%, out of 100" fmt={(v) => `${num(v)} ${v === 1 ? 'stock' : 'stocks'}`} {...p} />;

function Duong({ gia, lop, lo, hi, p = 1, class: c }) {
  const y = (v) => 58 - ((v - lo) / (hi - lo)) * 56;
  const d = gia.slice(0, Math.max(2, Math.ceil(gia.length * p))).map((v, i) => `${i ? 'L' : 'M'}${((i / (gia.length - 1)) * 200).toFixed(1)} ${y(v).toFixed(1)}`).join('');
  return <svg class={c} viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true"><line class="ref" x1="0" x2="200" y1={y(100)} y2={y(100)} /><path class={`line ${lop}`} d={d} /></svg>;
}

function Tuong({ guess, p }) {
  const xa = Math.abs(guess - DEM.tong);
  return (
    <>
      <div class="b49-tuong" role="img" aria-label={`Charts of 100 random stocks: ${DEM.up} are up by more than 15%, ${DEM.down} are down by more than 15%, and ${100 - DEM.tong} are in between.`}>
        {TRAM.map((r, i) => <Duong key={i} class="b49-o" gia={duong(r)} lop={loai(r)} lo={52} hi={160} p={p} />)}
      </div>
      <ul class="legend"><li><i class="sw" style={{ background: 'var(--up)' }} /><b>{DEM.up}</b> up by more than 15%</li><li><i class="sw" style={{ background: 'var(--down)' }} /><b>{DEM.down}</b> down by more than 15%</li><li><i class="sw" style={{ background: 'var(--led-ink)' }} /><b>{100 - DEM.tong}</b> in between</li></ul>
      <p class="verdict"><b>You guessed {num(guess)}, and the answer is {DEM.tong}.</b> {xa <= 8 ? 'Very close.' : guess < DEM.tong ? 'That’s more than you expected.' : 'That’s fewer than you expected, but still a lot.'} There is no company behind any of these stocks, and no news either, yet many of the charts look as if they’re telling a story. There’s nothing special about this batch of 100, by the way. We generated 20,000 more, and the share was still around 40%.</p>
    </>
  );
}

function SauHinh({ p, keep }) {
  const { chon, lat } = p;
  const trung = chon.filter((i) => SAU[i].ma).length;
  const bam = (i) => keep({ ...p, chon: chon.includes(i) ? chon.filter((x) => x !== i) : [...chon, i].slice(-2) });
  return (
    <div class="board b49-dau">
      <div class="board-head"><h3>Two of these six charts are real stocks</h3><span>About 60 sessions, starting price 100</span></div>
      <p class="lead-in">Two are real stocks from <Term k="sangiaodich">HOSE</Term> with their names hidden. The other four were generated at random. Pick the two charts you believe are real.</p>
      <div class="b49-sau">
        {SAU.map((h, i) => {
          const g = giaCua(h), x = g[g.length - 1] / 100 - 1, on = chon.includes(i);
          return (
            <button key={i} type="button" class={`b49-hinh ${on ? 'b49-chon' : ''} ${lat && h.ma ? 'b49-that' : ''}`} aria-pressed={on} disabled={lat} onClick={() => bam(i)}
              aria-label={`Chart ${i + 1}, ending at ${signedPct(x)}${lat ? `, ${h.ma ? `real stock ${h.ma}` : 'random prices'}` : ''}`}>
              <span class="b49-ten">{lat ? (h.ma ? `${h.ma}, real` : 'Random') : `Chart ${i + 1}`}<small>{on ? (lat ? (h.ma ? '✓ your pick' : '✕ your pick') : '✓ picked') : signedPct(x)}</small></span>
              <Duong gia={g} lop="" lo={KHUNG[0]} hi={KHUNG[1]} />
            </button>
          );
        })}
      </div>
      {!lat ? <button type="button" class="btn led solid" disabled={chon.length < 2} onClick={() => keep({ ...p, lat: true })}>{chon.length < 2 ? `Pick ${2 - chon.length} more` : 'Show the answers'}</button>
        : <p class="verdict"><b>You got {trung} out of 2.</b> {trung === 2 ? `But if 1,000 people picked blindly, about ${num(DOAN_BUA[2] * 1000)} of them would get both right too.` : trung === 1 ? 'If everyone picked blindly, more than half would get exactly one right, just like you.' : `If 1,000 people picked blindly, about ${num(DOAN_BUA[0] * 1000)} of them would miss both as well.`} Real prices also have long climbs, long slides and flat stretches, exactly as random prices do. Looking at the chart isn’t enough to tell you whether anything in it repeats.</p>}
    </div>
  );
}

const LUAT_CHU = { mot: 'If the price rose today, hold the stock tomorrow', muoi: 'If the price rose over the last ten sessions, hold the stock tomorrow', giam: 'If the price fell today, hold the stock tomorrow' };
function BangXao({ ma, luat, p }) {
  const x = useMemo(() => xao(ma, luat), [ma, luat]);
  const [ref, w] = useWidth();
  const cot = chiaCot(x), W = Math.max(w, 240), H = 170, b = W / cot.length, cao = Math.max(...cot.map((c) => c.n));
  const sx = (v) => ((v - cot[0].tu) / (cot.length * (cot[1].tu - cot[0].tu))) * W;
  return (
    <figure class="solo">
      <figcaption>The result of this rule after {num(SO_XAO)} shuffles of the sessions. The yellow line is the result on the real prices. White bars are shuffles that did just as well or better.</figcaption>
      <div ref={ref}>
        {w > 0 && <svg width={W} height={H + 24} role="img" aria-label={`${x.hon} of ${num(SO_XAO)} shuffles did as well as ${signedPct(x.that, 1)} or better`}>
          {cot.map((c, i) => <rect key={c.k} class={`b49-cot ${c.k >= 0 ? 'b49-hon' : ''}`} x={i * b + 1} width={Math.max(1, b - 2)} y={H - (c.n / cao) * (H - 24) * p} height={(c.n / cao) * (H - 24) * p} />)}
          <line class="b49-moc" x1={sx(x.that)} x2={sx(x.that)} y1={4} y2={H} />
          {[-0.2, 0, 0.2].filter((v) => sx(v) > 20 && sx(v) < W - 20).map((v) => <text key={v} class="tick" x={sx(v)} y={H + 18} text-anchor="middle">{signedPct(v)}</text>)}
        </svg>}
      </div>
    </figure>
  );
}

function LuatThat({ p, keep, unlock, unlocked, read }) {
  const ma = p.ma ?? 'FPT', luat = p.luat, khoa = `${ma}-${luat}`, daXao = p.xao.includes(khoa);
  const ket = useRef(null), pXao = useTien(p.xao.length, 900); // vừa xáo thì các cột cao dần
  const thu = (tien) => { keep({ ...p, ma, tien, xao: [...p.xao, khoa] }); unlock(); setTimeout(() => ket.current?.focus({ preventScroll: true }), 0); };
  const r = daXao ? xao(ma, luat) : null, lai = luat && chayLuat(THAT[ma], luat).lai;
  return (
    <div class="board b49-dau">
      <div class="board-head"><h3>Which rule deserves your money?</h3><span>Real prices, minus 0.35% per <Term k="vonggiaodich">round trip</Term></span></div>
      <p class="lead-in">From here on, all the prices are real. Pick a stock, then pick a trading rule. Every rule sells and stays out as soon as its condition is no longer true. The number on the right is what each rule made or lost over about three months. Buying {ma} at the start and simply holding it would have returned {signedPct(cuoi(THAT[ma]))}.</p>
      <Segments label="Stock" value={ma} options={['FPT', 'NSC']} onChange={(v) => keep({ ...p, ma: v })} />
      <div class="b49-luat" role="group" aria-label="Pick a rule">
        {Object.keys(LUAT_CHU).map((k) => { const l = chayLuat(THAT[ma], k).lai; return <button key={k} type="button" class={`b49-dong ${luat === k ? 'b49-chon' : ''}`} aria-pressed={luat === k} onClick={() => { keep({ ...p, ma, luat: k }); if (luat === k) ket.current?.focus(); }}><span>{LUAT_CHU[k]}</span><b class={tone(l)}>{signedPct(l, 1)}</b></button>; })}
      </div>
      {luat && !daXao && <>
        <p>If this rule really has caught a <Term k="mauhinh">pattern</Term>, it must depend on which session follows which. So take the {THAT[ma].length} sessions, shuffle them like a deck of cards, and run the rule again. The pattern is gone by then, so any profit that came from it should be gone too.</p>
        <div class="actions"><button type="button" class="btn led solid" onClick={() => thu(true)}>Invest 100 million VND, then shuffle 1,000 times</button><button type="button" class="btn led" onClick={() => thu(false)}>Hold off and shuffle 1,000 times first</button></div>
      </>}
      {daXao && (
        <div class="verdict b49-xet" tabIndex={-1} ref={ket}>
          <BangXao ma={ma} luat={luat} p={pXao} />
          <p><b>{num(r.hon)} of the 1,000 shuffles did as well as {signedPct(lai, 1)} or better.</b> {lai > 0
            ? `${p.tien ? 'You put money behind a profit that shuffled prices can produce fairly often.' : 'You were right to hold off, because shuffled prices can produce this profit fairly often.'} Statisticians usually want fewer than 50 before they call it a sign of a pattern.`
            : 'This rule lost money, and most of the shuffles did better than it did.'}</p>
          <SoPhien p={p} keep={keep} />
          {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>}
          {p.xao.length < 6 && <p class="hint">Change the rule or the stock above to shuffle again. Just remember that the more rules you try, the more likely you are to find one that passes the shuffle test by luck.</p>}
        </div>
      )}
    </div>
  );
}

function SoPhien({ p, keep }) {
  const n = p.dai;
  return (
    <div class="chon-nhanh b49-phien">
      <p>And if there is a real pattern, does the shuffle test notice it? To find out, we generated {SO_MA} stocks that do have one: each session repeats 15% of the previous session’s move, and the rest is random. All of them are traded with the rule “{LUAT_CHU.mot.toLowerCase()}.”</p>
      <Segments label="How many sessions of data per stock?" value={n} options={[60, 250, 1000].map((v) => ({ v, ten: num(v) }))} onChange={(v) => keep({ ...p, dai: v })} />
      <p aria-live="polite">{!n ? 'Pick a length to see the result.' : <><b>The shuffle test spots {pct(NHAN_RA[n] / SO_MA)} of them.</b> {{ 60: 'Every one of these stocks has a real pattern, but three months of data is so little that most of them still can’t be told apart from luck.', 250: 'With a year of data, it finds about half.', 1000: 'With four years of data, it finds nearly all of them.' }[n]}</>}</p>
    </div>
  );
}

function ThatHayMay({ guess, play, keep, unlock, unlocked, read }) {
  const p = { ...MOI, ...play }, pVe = useTien(p.ve, 900); // vừa sinh 100 mã thì các đường chạy dần
  return (
    <>
      <div class="lead"><h2>Real or random?</h2><p>First, see what purely random prices look like. Then try to tell them apart from the prices of real stocks.</p></div>
      <div class="board">
        <div class="board-head"><h3>100 stocks, 60 sessions each</h3><span>Simulated, purely random</span></div>
        {!p.ve ? <><p class="lead-in">Every session, the program draws a random number that moves the price up or down. Most draws fall within ±2.3%, and none ever goes beyond ±7%, which is the <Term k="biendo">daily price limit</Term> on HOSE. It never looks back at earlier sessions.</p><button type="button" class="btn led solid" onClick={() => keep({ ...p, ve: true })}>Generate 100 random stocks</button></>
          : <Tuong guess={guess} p={pVe} />}
      </div>
      {p.ve && <SauHinh p={p} keep={keep} />}
      {p.lat && <LuatThat {...{ p, keep, unlock, unlocked, read }} />}
      <p class="fine">{p.lat ? <>The prices of FPT (24 Feb to 25 May 2022) and NSC (17 Feb to 16 May 2022) were read off Figure 04 and Figure 06 in the book (<Page n="46" />, <Page n="51" />), so they can be off by about 100 VND. We picked the four random charts because they look as if there’s a story behind them. The 0.35% in taxes and fees also comes from the book (<Page n="31" />). The rules here can sell in the very next session, while in real life you’d have to wait for the shares to reach your account. The shuffle test and the 50 mark are standard practice in statistics and aren’t in the book.</> : 'The explanation opens once you pick a rule and shuffle.'}</p>
    </>
  );
}

function VeBan() {
  const { desk, kq } = useBan();
  const co = desk.toi >= 5 && kq.buoc[5];
  return (
    <>
      <p>{co ? 'Your desk has passed step 5, so you can run a similar test on it: put your own rules to work in markets that have no edge to find.' : <>You can test your own algorithm in a similar way. Once your desk passes step 5, <a href="#/ban">your desk page</a> will have a button that runs your rules on 200 sets of random prices. Until it beats 190 of them, you can’t say it’s better than luck.</>}</p>
      {co && <NgauNhien />}
      <p>Even if it does beat 190, don’t trust it completely yet. Out of every 20 or so algorithms with no edge at all, one will get that far by luck, and the more hypotheses you try, the more likely that becomes. That’s why there is a step 6, which uses the <Term k="trongmau">out-of-sample</Term> data you set aside at the start.</p>
      <p class="fine">The book says the three charts on <Page n="184–185" /> come from the distribution on <Page n="186" />, but when we measured them, all three moved less than that. So this site generates its own charts. The book also calls the next day’s price independent of the previous 1,000 days. What’s independent is the daily change, since the price itself starts from yesterday’s close (<a href="#/dinh-chinh">errata</a>).</p>
    </>
  );
}

export default function Bai49() {
  return (
    <LessonShell id={49}
      intro={
        <div class="prose">
          <p>You’re about to put 100 million VND into a stock with a beautiful chart. The head of your desk tells you to wait, and opens a program that makes up stock prices. Every <Term k="phien">session</Term>, it draws a random number, usually within ±2.3%, and moves the price up or down by that much. Next session it draws again, with no memory of the last number.</p>
          <p>It’s about to create 100 stocks like this, each 60 sessions long, or about three months. “All of this is random,” she says. “So how many of them will end up well above or well below where they started?”</p>
        </div>
      }
      slip={{
        title: 'After 60 sessions, how many are more than 15% above or below their starting price?',
        initial: 10,
        render: ({ value, onChange, disabled }) => <DoanSo id="phieu-lech" value={value} onInput={onChange} disabled={disabled} />,
        say: (g) => `${num(g)} out of 100`,
      }}
      sim={(p) => <ThatHayMay {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>You guessed {num(g)}, and the answer was {DEM.tong}. {g < DEM.tong - 8 ? 'Each step is small, but 60 of them can take a price a long way.' : 'Random prices often travel that far.'} The book also shows three charts, asks which stock will trend up, and then reveals that all three were simulated (<Page n="184–186" />).</p>
          <p>By the book’s estimate, luck can account for up to 95% of results in the short term, while in the long term it’s skill that does (<Page n="184" />). So bad decisions can still make money five times in a row. During Covid, many newcomers made huge profits that way, thought they had found the right model, and used <Term k="marginvay">margin</Term>. When a catastrophe comes, they may lose all of it (<Page n="187" />). And if you hunt for a model in random prices, the more you trade, the more you lose to fees, taxes and <Term k="truotgia">slippage</Term> (<Page n="187" />).</p>
          <p>The book gives two ways to identify real patterns (<Page n="188" />). One is several rounds of <Term k="kiemthu">testing</Term>, with plenty of trades and every cost included. The <Term k="phepxao">shuffle test</Term> is our own addition to this one. The other is being able to explain where the profit comes from, as you’ll do in lesson 50.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={<VeBan />}
    />
  );
}
