import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Rich, Stat, Term } from '../../ui/bits.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { GhiBan, TRUONG, useBan } from '../../ban/ban.jsx';
import { num, signed } from '../../core/format.js';
import { giua, useTien } from '../../core/nhip.js';
import { chay, CHAY_LIEU, congDon, DOAN, DUNG_OAN, KET, lenhBan, LOI_THE, MAU, motNam, N, NGUONG, nhieuNam, PHI, SEED, SO_NAM, SU, sut, tong } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b51.css';

const X = motNam(SEED), QUY_TRINH = congDon(chay(X, MAU.quyTrinh)), DE_YEN = congDon(chay(X, MAU.ke));
const trieu = (x) => `${num(Math.abs(x), 1)} million VND`;
const doi = (x) => `${signed(x, 1)} million VND`;
const tone = (x) => (x > 0.049 ? 'up' : x < -0.049 ? 'down' : 'tc');
const muoi = (s) => tong(X, s.tai, s.tai + DOAN);

const NUT = { tat: 'Stop the algorithm and handle it by hand', dao: 'Stop the algorithm and trade the other way', ghi: 'Let it run and add a line to the idea log', nho: 'Let it run and place a small trade in another account' };
const NGAN = { tat: 'stop', dao: 'trade the other way', ghi: 'write it down', nho: 'trade small elsewhere' };
const LOAI = { cam: 'a feeling', do: 'measurable', hong: 'really broken' };
const CHUYEN = {
  tin: { ten: 'Bad news everywhere', so: 'Should orders be smaller when bad news piles up? Run a backtest.' },
  ba: { ten: 'Three losses in a row', chu: `The last three trades all lost, ${trieu(tong(X, 61, 64))} in total. It feels as if the algorithm is out of step with the market.`, so: 'How often do three losses in a row happen? Count them in the backtest.' },
  dinh: { ten: 'Profit at its peak', chu: 'The algorithm’s profit has just reached its highest point of the year. You’re afraid of giving it back, so you want to stop while you’re ahead.', so: 'Try a rule that sits out a few trades whenever the equity curve makes a new high.' },
  ket: { ten: 'A stuck position', chu: 'The algorithm says it has closed the position, but your account at the broker shows it still open. The price is moving against you.' },
  'dao-han': { ten: 'Losses on expiry day', chu: 'Going back through the trades, you notice that the algorithm has lost on the afternoon of the [[daohan|expiry date]] three months in a row. Today is an expiry date again.', so: 'Open nothing on the afternoon of the expiry date. Backtest this rule on its own over five years.' },
  chat: { ten: 'Panic in the group chat', chu: 'Your group chat says the market will crash tomorrow, and everyone has already sold. Your algorithm is still long.', so: 'Note the date and time the chat panicked, and compare it with the price next month.' },
  nguong: { ten: 'The stop threshold', chu: `The algorithm is now down ${trieu(sut(congDon(X.slice(0, 200))))} from its peak. Before you went live, you wrote: stop if the drawdown goes past ${NGUONG} million. Now you have a feeling it is about to recover.` },
};

function ketQua(k, c) {
  const s = SU[k], d = muoi(s), cuoi = tong(chay(X, MAU.ke), s.tai), dau = tong(X, s.tai, s.tai + DOAN);
  if (s.id === 'ket') return { tat: `You call the broker to close it by hand, which costs you ${trieu(KET.tat)}, and then go looking for the bug.`, dao: `Your opposite order does close the position. But when you switch the algorithm back on, it doesn’t know that and sends one more closing order. Sorting it out costs you ${trieu(KET.dao)}.` }[c] ?? `Nobody closes the position, and by the afternoon it has lost ${trieu(KET.ghi)}.`;
  if (s.id === 'nguong') return {
    tat: `You stop, just as you wrote. Had you let it run, the first ten trades would have won back ${trieu(dau)}, but by the end of the year it would have lost ${trieu(cuoi)}.`,
    dao: `Trading the other way loses ${trieu(tong(chay(X, [...MAU.ke.slice(0, 6), 'dao']), s.tai))} as well. The market has changed, and after fees and slippage you lose on either side.`,
  }[c] ?? `The first ten trades win back ${trieu(dau)}, just as you felt they would. But by the end of the year, this stretch has lost ${trieu(cuoi)}.`;
  const kq = (x) => `${x < 0 ? 'lost' : 'made'} ${trieu(x)}`, neu = `Left running, the next ten trades would have ${kq(d)}.`;
  if (c === 'tat') return d < 0 ? `${neu} You stayed out and avoided all of it.` : `${neu} You stayed out and got none of it.`;
  if (c === 'dao') return `${neu} You traded the other way and ${kq(-d - DOAN * PHI)}.`;
  if (c === 'nho') return `Over the next ten trades, the algorithm ${kq(d)}. Your small trades in the other account ${kq((-d - DOAN * PHI) / 10)}, and the algorithm’s results stayed clean.`;
  return `Over the next ten trades, the algorithm ${kq(d)}. The idea log has a new line: “${CHUYEN[s.id].so}”`;
}

function MotNam({ guess, play, keep, unlock, unlocked, read }) {
  const chon = play?.chon ?? [guess], k = chon.length, xong = k === SU.length, s = SU[k];
  const hop = useRef(null), ket = useRef(null);
  const l = useMemo(() => chay(X, chon), [chon.join()]);
  const cum = congDon(l), t = l.length, tien = cum[t], di = useTien(k, 900); // the line runs on from the last event to the next one
  // Stopping at the threshold leaves the algorithm with 200 trades. During the year we compare with the algorithm left alone, at the end with a desk that followed the procedure.
  const mayChay = xong && chon[6] === 'tat' ? SU[6].tai : t, moc = xong ? QUY_TRINH : DE_YEN, tenMoc = xong ? 'Following the procedure' : 'The algorithm left alone';
  const ban = lenhBan(chon), tay = chon.filter((c, i) => SU[i].loai !== 'hong' && (c === 'tat' || c === 'dao')).length;
  const bam = (c) => {
    keep({ chon: [...chon, c] });
    setTimeout(() => { const o = k + 1 === SU.length ? ket : hop; o.current?.focus({ preventScroll: true }); o.current?.scrollIntoView({ block: 'nearest' }); }, 0);
  };
  const ds = [...cum, ...moc.slice(0, t + 1)], lo = Math.floor((Math.min(...ds) - 2) / 5) * 5, hi = Math.ceil((Math.max(...ds) + 2) / 5) * 5;
  const vach = []; for (let v = Math.ceil(lo / 10) * 10; v <= hi; v += 10) vach.push(v);
  return (
    <>
      <div class="lead"><h2>Seven urges to step in</h2><p>Seven times this year, you’ll want to interfere with the algorithm. The first time goes the way you just chose. The other six are up to you. Each time you step in, it usually affects the next ten trades.</p></div>
      <div class="board">
        <div class="board-head"><h3>First year with real money</h3><span>Simulation, {num(t)} of {N} trades</span></div>
        {!xong && (
          <div class="b51-chuyen" ref={hop} tabIndex={-1} aria-live="polite">
            <p class="b51-qua"><b>{CHUYEN[SU[k - 1].id].ten}: you chose to {NGAN[chon[k - 1]]}.</b> {ketQua(k - 1, chon[k - 1])}</p>
            <p><b>After trade {s.tai}.</b> <Rich text={CHUYEN[s.id].chu} /></p>
            <div class="b51-nut">{Object.entries(NUT).map(([c, chu]) => <button key={c} type="button" class="btn led" onClick={() => bam(c)}>{chu}</button>)}</div>
          </div>
        )}
        {xong && (
          <div class="b51-chuyen" ref={ket} tabIndex={-1}>
            <p class="b51-qua"><b>{CHUYEN.nguong.ten}: you chose to {NGAN[chon[6]]}.</b> {ketQua(6, chon[6])}</p>
            <p><b>Your desk {tien >= 0 ? 'made' : 'lost'} {trieu(tien)} this year.</b> Following the procedure would have made {trieu(QUY_TRINH[N])}. The procedure is to let the algorithm run when all you have is a hunch, and to stop when something is really broken or the threshold is hit. {tay ? `On five occasions you had doubts and nothing was broken. You stepped in ${tay === 1 ? 'once' : tay === 5 ? 'all five times' : `${tay} times`}.` : 'On five occasions you had doubts and nothing was broken. You left it alone every time.'}</p>
          </div>
        )}
        <div class="stats">
          <Stat label="Your desk" value={doi(tien)} tone={tone(tien)} />
          <Stat label={tenMoc} value={doi(moc[t])} tone={tone(moc[t])} />
          <Stat label="The algorithm’s drawdown" value={trieu(sut(congDon(X.slice(0, mayChay))))} note={`stop threshold: ${NGUONG} million`} />
          <Stat label="Untouched trades" value={`${num(mayChay - ban)} of ${num(mayChay)}`} note="run by the algorithm from start to finish" />
        </div>
        <figure class="solo">
          <figcaption>Running total of profit and loss, in million VND. <i class="key" />your desk, <i class="key dash" />{tenMoc.toLowerCase()}. The yellow line is break-even.</figcaption>
          <LineChart den={di === 1 ? undefined : giua(SU[k - 1].tai, t, di)} height={220} label={`After ${t} trades, your desk: ${doi(tien)}, ${tenMoc.toLowerCase()}: ${doi(moc[t])}.`}
            series={[{ id: 'b', name: 'your desk', tone: 'white', points: cum.map((v, i) => [i, v]) }, { id: 'q', name: tenMoc.toLowerCase(), tone: 'dash', points: moc.slice(0, t + 1).map((v, i) => [i, v]) }]}
            marks={xong ? [{ x: 200, label: 'threshold hit' }] : []} tipX={(v) => <em>After {num(v)} trades</em>}
            x={{ min: 0, max: N, ticks: [0, 50, 100, 150, 200, 250], fmt: (v) => num(v), label: 'Trades' }}
            y={{ min: lo, max: hi, ticks: vach, fmt: (v) => signed(v), tip: (v) => signed(v, 1) }} refs={[0]} />
        </figure>
      </div>
      {xong && <SauNam {...{ chon, play, keep, unlock, unlocked, read }} />}
      <p class="fine">This algorithm makes {num(LOI_THE, 1)} million VND per trade on average, and any single trade can win or lose more than 1 million. All the amounts are assumptions made for this lesson, not figures from the book. The algorithm’s drawdown includes the trades it would have made while you had it stopped. {xong ? 'This series of trades was picked so that your first doubt looks like good instinct. Over 1,000 other years, a hunch does no better than a coin flip.' : 'At the end of the year you’ll run 1,000 more, and then the explanation opens.'}</p>
    </>
  );
}

function SauNam({ chon, play, keep, unlock, unlocked, read }) {
  const nam = play?.nam, r = useRef(null);
  const cach = useMemo(() => {
    if (!nam) return [];
    const giong = (m) => m.every((c, i) => c === chon[i] || (['ghi', 'nho'].includes(c) && ['ghi', 'nho'].includes(chon[i])));
    const ds = [['Following the procedure', MAU.quyTrinh], ['Stopping at every scare', MAU.tat], ['Going the other way at every scare', MAU.dao], ['Never stepping in', MAU.ke]].map(([ten, m]) => ({ ten: giong(m) ? `${ten} (you)` : ten, m, ban: giong(m) }));
    if (!ds.some((x) => x.ban)) ds.unshift({ ten: 'Your own seven choices', m: chon });
    return ds.map((x) => ({ ...x, ...nhieuNam(x.m) }));
  }, [nam, chon.join()]);
  const tat = cach.find((x) => x.m === MAU.tat);
  const dem = () => { keep({ nam: true }); unlock(); setTimeout(() => r.current?.focus({ preventScroll: true }), 0); };
  return (
    <div class="board b51-dau">
      <div class="board-head"><h3>Those seven moments come in three kinds</h3><span>Compared with following the procedure</span></div>
      <NhatKy label="The seven moments" cot={['What happened', 'Kind', 'You chose to', 'Difference (million VND)']} dong={SU.map((s, i) => {
        const a = [...MAU.quyTrinh]; a[i] = chon[i];
        const d = tong(chay(X, a)) - tong(chay(X, MAU.quyTrinh));
        return { id: s.id, o: [CHUYEN[s.id].ten, LOAI[s.loai], NGAN[chon[i]], Math.abs(d) < 0.05 ? '0' : <span class={tone(d)}>{signed(d, 1)}</span>] };
      })} />
      {!nam ? <><p class="b51-so">One year isn’t enough to tell which approach is better. Let the same seven things happen in {num(SO_NAM)} other years, each with a different series of trades.</p><button type="button" class="btn led solid" onClick={dem}>Run {num(SO_NAM)} other years</button></>
        : <div class="verdict" tabIndex={-1} ref={r}>
          <NhatKy label={`The approaches over ${SO_NAM} years`} cot={['Approach', 'Profit per year', 'Beat the procedure']} dong={cach.map((x) => ({ id: x.ten, o: [x.ten, <span class={tone(x.tb)}>{doi(x.tb)}</span>, x.m === MAU.quyTrinh ? '' : `in ${num(x.hon)} of ${num(SO_NAM)} years`] }))} />
          <p class="hint">Stopping at every scare does worse overall, and yet it came out ahead in {num(tat.hon)} of {num(SO_NAM)} years. Anyone who lives through a year like that will believe their instincts are good.</p>
          <p class="hint">Never stepping in is even worse than going the other way, because in this lesson the algorithm really is broken whenever the threshold is hit. In real life the threshold sometimes gives a false alarm, as in lesson 40. Stopping a healthy algorithm here costs you about {num(DUNG_OAN)} million VND in missed profit. Letting a broken one run costs about {num(CHAY_LIEU, 1)} million.</p>
          {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>}
        </div>}
    </div>
  );
}

function LuatCuaBan() {
  const { desk } = useBan();
  const co = ['chotVong', 'chotLo', 'boiDung'].map((k) => ({ f: TRUONG[k], v: desk[k] }));
  const VIEC = { chotVong: (v) => `The system sends more than ${v} orders a minute`, chotLo: (v) => `You lose more than ${num(v * 100)}% of your capital in a day`, boiDung: (v) => `The drawdown goes past ${num(v, v % 1 ? 1 : 0)} ${v === 1 ? 'time' : 'times'} step 5’s maximum drawdown` };
  return (
    <>
      <section class="b51-tat">
        <h3>When you’re allowed to stop your algorithm</h3>
        <ul>
          {co.map(({ f, v }) => <li key={f.k}>{v !== undefined && v !== null ? <>{VIEC[f.k](v)}<span>you chose this in lesson {f.bai}</span></> : <>{f.ten}: not chosen yet<span><a href={`#/bai/${f.bai}`}>Lesson {f.bai}</a> will ask you for this number</span></>}</li>)}
          <li>The algorithm and the account don’t agree<span>a stuck position, a duplicate order, data that has stopped updating</span></li>
        </ul>
      </section>
      <GhiBan k="luatNghiNgo"><p>{desk.aiTra === 'chua-biet' ? 'In lesson 25 you said you didn’t know who pays you. That should be the first line in your idea log.' : 'Any doubt that isn’t on the list above gets handled the way you choose here.'}</p></GhiBan>
    </>
  );
}

const TAT = nhieuNam(MAU.tat).tb, DAO = nhieuNam(MAU.dao).tb, QT = nhieuNam(MAU.quyTrinh).tb, DAU = muoi(SU[0]);
export default function Lesson51() {
  return (
    <LessonShell id={51}
      intro={
        <div class="prose">
          <p>Your algorithm has made 20 <Term k="lenh">trades</Term> with real money. In the backtest it earned 100,000 VND per trade on average, with a <Term k="mdd">maximum drawdown</Term> of 8 million. Before you went live, you set a <Term k="nguongdung">stop threshold</Term>: stop if the drawdown goes past {NGUONG} million VND.</p>
          <p>This morning, every news site says the market is about to plunge, and your algorithm is getting ready to go <Term k="vithemua">long</Term>. No threshold has been hit, but your finger is already on the stop button.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'What do you do?',
        options: [
          { id: 'tat', text: 'Stop the algorithm, and restart it when the market calms down' },
          { id: 'dao', text: 'Stop the algorithm, and trade the other way by hand' },
          { id: 'ghi', text: 'Let it run, and write your doubt in the idea log' },
          { id: 'nho', text: 'Let it run, and place a very small trade in another account' },
        ],
        say: (g) => ({ tat: 'stop the algorithm', dao: 'stop it and trade the other way', ghi: 'let it run and write the doubt down', nho: 'let it run and trade small in another account' })[g],
      }}
      sim={(p) => <MotNam {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{{
            tat: `You stopped the algorithm and avoided a loss of ${trieu(DAU)}. But do that at every scare and you average ${trieu(TAT)} a year, down from ${trieu(QT)}.`,
            dao: `You traded the other way and made ${trieu(-DAU - DOAN * PHI)}. But do that at every scare and you average ${trieu(DAO)} a year, down from ${trieu(QT)}.`,
            ghi: `You let it run and lost ${trieu(DAU)} on those ten trades. But over 1,000 years, following the procedure averages ${trieu(QT)} a year, and stopping at every scare only ${trieu(TAT)}.`,
            nho: `The algorithm lost ${trieu(DAU)} on those ten trades. But over 1,000 years, following the procedure averages ${trieu(QT)} a year, and stopping at every scare only ${trieu(TAT)}.`,
          }[g]}</p>
          <p>Because you built the algorithm, it’s easy to feel you know better than it does. The book lists four things that go wrong when you interfere (<Page n="193–194" />). You’re trading on emotion again. You feel more stressed, since a win makes you trust the algorithm less and a loss fills you with regret. You give up your free time to sit and watch it. And its statistics no longer mean anything.</p>
          <p>When in doubt, ask whether you can measure it (<Page n="195" />). If you can, save it in the <Term k="soytuong">idea log</Term> as a possible new algorithm or feature. If it’s only a feeling, do nothing, or make small trades in another account to take the pressure off.</p>
          <p>A real failure is different. When the system can’t close a position, or the drawdown hits the threshold you set, you have to step in (<Page n="145" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={<LuatCuaBan />}
    />
  );
}
