import { useMemo, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { Bars, NhatKy } from '../../ui/hinh.jsx';
import { useWidth } from '../../core/app.jsx';
import { giua, useTron } from '../../core/nhip.js';
import { useBan } from '../../ban/ban.jsx';
import { money, num, pct, signed, signedPct } from '../../core/format.js';
import { BUOC, CAT, choi, DA_CHOT, DIEM_DONG, DINH, DUONG, GIUA, hoaVon, loThang, LUOI_BAN, MUC, NGUONG_CAT, PHI, SO_THANG, THANG_QUA, thu, tronThang } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b21.css';

const HET = DUONG.length - 1;
const mau = (x) => (x > 0.5 ? 'up' : x < -0.5 ? 'down' : 'tc');
const tien = (d) => { const t = money(Math.round(d) * DIEM_DONG); return d >= 0.5 ? `+${t}` : t; };
const gia = (bac) => num(GIUA + bac * BUOC);
const TEN = { giu: 'Leave the grid alone', them: 'Sell double at higher levels', cat: `Set a ${NGUONG_CAT}-point stop-loss`, tat: 'Close everything at the start' };
const TEN_CAT = (c) => (c ? `${num(c)} points` : 'None');

// Price path on the left. On the right, each red bar is one short order, from the price it sold at up to the price now.
function BacThang({ b, t, khoa }) {
  const [ref, w] = useWidth();
  const W = Math.max(w, 280), H = 330, l = 50, tren = 26, day = H - 40, dinh = 12;
  const chia = l + (W - l) * (W < 520 ? 0.32 : 0.4), y = (g) => day - (g / dinh) * (day - tren);
  const x = (i) => l + 6 + (i / HET) * (chia - l - 22), cw = (W - chia) / MUC, xc = (k) => chia + (k - 1) * cw;
  const mo = new Map(b.lenh.map((o) => [o.k, o]));
  const s = useTron(t, khoa, 600), n = Math.floor(s), gn = n < HET ? giua(DUONG[n], DUONG[n + 1], s - n) : DUONG[HET]; // s, gn: nhịp và bậc giá đang hiện trong lúc hình trượt tới nhịp t
  const duong = [...DUONG.slice(0, n + 1).map((g, i) => [i, g]), [s, gn]].map(([i, g], v) => `${v ? 'L' : 'M'}${x(i).toFixed(1)} ${y(g).toFixed(1)}`).join('');
  const so = cw >= 18;
  return (
    <div ref={ref}>
      {w > 0 && (
        <svg class="b21-thang" width={W} height={H} role="img" aria-label={`The price is ${gia(b.g)}, level ${b.g}. ${b.hd ? `Short ${b.hd} contracts. From level 1 up, the contracts are losing ${b.lenh.map((o) => num(o.lo)).join(', ')} points, ${num(-b.treo)} points in total.` : 'No contracts are open.'}`}>
          {Array.from({ length: dinh / 2 + 1 }, (_, i) => i * 2).map((k) => <g key={k}><line class="grid" x1={l} x2={W} y1={y(k)} y2={y(k)} /><text class="tick" x={l - 6} y={y(k) + 5} text-anchor="end">{gia(k)}</text></g>)}
          {Array.from({ length: MUC }, (_, i) => i + 1).map((k) => {
            const o = mo.get(k), dau = xc(k) + cw * 0.12, rong = cw * 0.76;
            return (
              <g key={k}>
                {o && gn > k && <rect x={dau} width={rong} y={y(gn)} height={y(k) - y(gn)} />}
                <line class={o ? 'b21-ban' : 'b21-cho'} stroke-dasharray={o ? undefined : '3 4'} x1={dau} x2={dau + rong} y1={y(k)} y2={y(k)} />
                {so && o && (cw >= 25 || k % 2 === 1) && <text class={cw < 25 ? 'b21-so nho' : 'b21-so'} x={dau + rong / 2} y={y(Math.max(gn, k)) - 7} text-anchor="middle">{num(o.lo)}</text>}
                <text class="tick" x={dau + rong / 2} y={day + 17} text-anchor="middle">{k}</text>
              </g>
            );
          })}
          <line class="ref" x1={x(s)} x2={W} y1={y(gn)} y2={y(gn)} />
          <path class="line" d={duong} />
          <circle class="dot tc" cx={x(s)} cy={y(gn)} r="6" />
          <text class="axis" x={l} y={H - 5}>Price path</text>
          <text class="axis" x={W} y={H - 5} text-anchor="end">Sell order at level</text>
        </svg>
      )}
    </div>
  );
}

function Grid({ guess, play, keep, unlock, unlocked, read }) {
  const { t = 0, dong, thu: daThu = [], chieu = 2, chot } = play ?? {};
  const xong = dong !== undefined || t === HET;
  return (
    <>
      <div class="lead">
        <h2>Keep an eye on the grid</h2>
        <p>The grid is short 2 contracts, sold at levels 1 and 2. With every move the price goes up or down one level. When it goes up, the grid sells another contract. When it goes down, the grid buys one back and takes the profit.</p>
      </div>
      <TrongGrid guess={guess} t={t} dong={dong} xong={xong} keep={keep} />
      {xong && <DatStop daThu={daThu} chieu={chieu} chot={chot} keep={keep} unlock={unlock} unlocked={unlocked} read={read} />}
      <p class="fine">{!xong ? 'All prices here are simulated.' : `We drew the price path in part 1 so that it climbs. The ${SO_THANG * 2} months in part 2 are simulated from our own assumptions: in a sideways month the price keeps getting pulled back to the center, and in a trending month it travels about 180 points in one direction.`} Costs are {num(PHI, 2)} points per <Term k="vonggiaodich">round trip</Term>.</p>
    </>
  );
}

function TrongGrid({ guess, t, dong, xong, keep }) {
  const goc = useMemo(() => choi('giu'), []);
  const [xem, setXem] = useState(dong !== undefined ? DINH : t);
  const nhip = xong ? xem : t, b = goc.buoc[nhip];
  const cua = useMemo(() => (dong !== undefined ? choi('giu', dong) : goc), [dong]);
  const di = () => { keep({ t: t + 1 }); setXem(t + 1); };
  const dongHet = () => { keep({ dong: t }); setXem(DINH); };
  const luat = ['giu', 'them', 'cat', 'tat'].map((id) => ({ id, x: choi(id) }));
  const kq = cua.cuoi.tong, doan = luat.find((l) => l.id === guess).x;
  return (
    <div class="board">
      <div class="board-head"><h3>Part 1: one move at a time</h3><span>Simulated prices</span></div>
      <p class="b21-tin" aria-live="polite">{nhip === 0 ? <>The price is {gia(2)}. Last month the grid closed {THANG_QUA} round trips and made {money(Math.round(DA_CHOT) * DIEM_DONG)}.</> : <>{dong !== undefined && nhip > dong ? `You closed at move ${dong}. If you hadn’t, this is move ${nhip}` : `Move ${nhip}`}, price {gia(b.g)}: {b.viec}.</>} {!xong && b.hd > 2 && 'Hold or close?'}</p>
      {!xong && <div class="actions">
        <button type="button" class="btn led solid" onClick={di}>Hold and see the next move</button>
        <button type="button" class="btn led" onClick={dongHet}>Close it all and stop the grid</button>
      </div>}
      {xong && <div class="controls"><Slider label="Replay every move with the grid left on" min={0} max={HET} value={xem} fmt={(v) => `move ${v}`} onInput={setXem} /></div>}
      <figure class="solo">
        <figcaption>Each red bar is one contract you sold short. It runs from the price you sold at (white line) up to the price now (yellow line), so a taller bar means a bigger loss. Dotted lines are orders still waiting.</figcaption>
        <BacThang b={b} t={nhip} khoa={`${t}/${dong}`} />
      </figure>
      <div class="stats">
        <Stat label="Profit taken" value={tien(b.chot)} tone={mau(b.chot)} note={`${num(Math.round(b.chot / (BUOC - PHI)))} round trips`} />
        <Stat label={<Term k="lailochuachot">Unrealized P&L</Term>} value={tien(b.treo)} tone={mau(b.treo)} note={`${num(b.treo)} points`} />
        <Stat label="Total" value={tien(b.tong)} tone={mau(b.tong)} note="at the current price" />
        <Stat label="Short" value={`${b.hd} ${b.hd === 1 ? 'contract' : 'contracts'}`} note={b.hd >= MUC ? 'no levels left' : `${MUC - b.hd} ${MUC - b.hd === 1 ? 'level' : 'levels'} still waiting`} />
      </div>
      {xong && <div class="verdict">
        <p>{dong === undefined ? <><b>You held to the end and finished at <span class={mau(kq)}>{tien(kq)}</span></b>, before the cost of closing what’s still open.</> : <><b>You closed at move {dong} and finished at <span class={mau(kq)}>{tien(kq)}</span>.</b> If you had held to the end, it would have been {tien(goc.cuoi.tong)}.</>} When the price reaches level 10 (move 14), the ten contracts are losing 90, 80, 70… down to 0 points, which adds up to {num(loThang(10))}. At level 5 the total was only {num(loThang(5))}. The price went twice as far, and the loss is four and a half times as big.</p>
        <div class="b21-cot"><Bars label="How the four choices end on this price path" fmt={tien} rows={luat.map(({ id, x }) => ({ id, ten: TEN[id], v: x.cuoi.tong, tone: mau(x.cuoi.tong), note: id === guess ? 'your choice' : '' }))} /></div>
        <p>Your choice, <b>{TEN[guess].toLowerCase()}</b>, ends at {tien(doan.cuoi.tong)} on this path. {guess === 'tat' ? 'It was the best choice this time, but you haven’t seen the months when the price comes back.' : guess === 'cat' ? 'You give back almost all of last month’s profit and avoid everything that comes after.' : `You won ${THANG_QUA} round trips in a row last month, and one rally took back many times that amount.`} One price path doesn’t prove anything, so try it on a lot more months.</p>
      </div>}
    </div>
  );
}

function DatStop({ daThu, chieu, chot, keep, unlock, unlocked, read }) {
  const [c, setC] = useState(chot ?? daThu[daThu.length - 1] ?? 0);
  const da = daThu.includes(c), n = da && thu('ngang', c), m = da && thu('chieu', c), khoa = chot !== undefined;
  const ds = CAT.filter((v) => daThu.includes(v)), tot = CAT.reduce((a, b) => (tronThang(b, chieu) > tronThang(a, chieu) ? b : a));
  const thang = (v) => `${num(hoaVon(v) * 10, 1)} months`;
  return (
    <div class="board b21-viec">
      <div class="board-head"><h3>Part 2: set a stop-loss in advance</h3><span>Simulated prices</span></div>
      <p class="lead-in">The <Term k="catlo">stop-loss</Term> here covers the whole grid. When its <Term k="lailochuachot">unrealized P&L</Term> falls this far below zero, everything is closed and the grid stays off until next month. Test a few settings on {SO_THANG} sideways months and {SO_THANG} trending months, then choose one.</p>
      <div class="controls"><Segments label="Stop-loss for the whole grid" value={c} onChange={setC} disabled={khoa} options={CAT.map((v) => ({ v, ten: TEN_CAT(v) }))} /></div>
      {!khoa && <div class="actions">
        <button type="button" class={`btn led ${da ? '' : 'solid'}`} disabled={da} onClick={() => keep({ thu: [...daThu, c] })}>{da ? 'Already tested' : c ? `Test a stop-loss of ${TEN_CAT(c)}` : 'Test with no stop-loss'}</button>
        <button type="button" class={`btn led ${da && ds.length > 1 ? 'solid' : ''}`} disabled={!da || ds.length < 2} onClick={() => { keep({ chot: c }); unlock(); }}>Choose {c ? `a stop-loss of ${TEN_CAT(c)}` : 'no stop-loss'}</button>
        {ds.length < 2 && <span class="hint">Test at least two settings before you choose.</span>}
      </div>}
      {da && <div class="stats">
        <Stat label="Average sideways month" value={tien(n.tb)} tone={mau(n.tb)} note={c ? `${num(n.tat)} of ${SO_THANG} hit the stop-loss` : 'no stop-loss'} />
        <Stat label="Average trending month" value={tien(m.tb)} tone={mau(m.tb)} note={c ? `${num(m.tat)} of ${SO_THANG} hit the stop-loss` : 'held to the end of the month'} />
        <Stat label="Worst month" value={tien(Math.min(n.te, m.te))} tone="down" note={`of the ${SO_THANG * 2} tested`} />
        <Stat label="Profit is gone at" value={thang(c)} note="trending, out of every 10" />
      </div>}
      {ds.length > 0 && <NhatKy label="Stop-losses you’ve tested" cot={['Stop-loss', 'Sideways (million)', 'Trending (million)', 'Trending months it can take']}
        dong={ds.map((v) => ({ id: v, o: [TEN_CAT(v), signed(thu('ngang', v).tb / 10, 1), signed(thu('chieu', v).tb / 10, 1), `${num(hoaVon(v) * 10, 1)} out of 10`] }))} />}
      {ds.length > 1 && <>
        <div class="controls"><Slider label="How many months out of 10 are trending?" min={0} max={10} value={chieu} fmt={(v) => `${v} ${v === 1 ? 'month' : 'months'}`} onInput={(v) => keep({ chieu: v })} /></div>
        <div class="b21-cot"><Bars label={`Monthly average when ${chieu} out of 10 months are trending`} fmt={tien} rows={ds.map((v) => ({ id: v, ten: TEN_CAT(v), v: tronThang(v, chieu), tone: mau(tronThang(v, chieu)), note: 'per month' }))} /></div>
        <p class="hint">Nobody knows this number in advance, so choose a stop-loss that holds up across many cases.</p>
      </>}
      {unlocked && khoa && <div class="verdict">
        <p><b>You chose {chot ? `a stop-loss of ${TEN_CAT(chot)}` : 'no stop-loss'}.</b> {chot === 0 ? `With this setting, ${num(hoaVon(0) * 10, 1)} trending months out of 10 are enough to wipe out the profit, and the worst month costs ${tien(thu('chieu', 0).te).replace('−', '')}.` : chot === 30 ? `That’s too tight. Even when the market goes sideways, ${num(thu('ngang', 30).tat)} of ${SO_THANG} months hit the stop-loss, so there’s hardly any profit left.` : `The grid can now take up to ${num(hoaVon(chot) * 10, 1)} trending months out of 10. Without a stop-loss it could only take ${num(hoaVon(0) * 10, 1)}.`} A stop-loss works like insurance. You pay for it in sideways months, and in return a trending month doesn’t hurt as much. Set it too tight and the premium eats all your profit.</p>
        <p class="hint">With {chieu} trending {chieu === 1 ? 'month' : 'months'} out of 10, the best of the four settings is {tot ? TEN_CAT(tot) : 'no stop-loss'}. Real trading is harder than this, because stop-loss orders often fill at a worse price than the one you set.</p>
        <div class="actions"><button type="button" class="btn led solid" onClick={read}>See why</button></div>
      </div>}
    </div>
  );
}

const CUA_DESK = () => {
  const { desk } = useBan();
  return (
    <p>{desk.giaThuyet === 'luoi' ? 'Your desk is running a grid.' : desk.giaThuyet ? 'The grid is one of your desk’s three strategies, though you’re running a different one.' : 'The grid is one of the three strategies you can choose for your desk.'} The desk’s version is smaller: three levels at most, a third of the capital at each, held overnight with no stop-loss. In a sideways simulated market it makes about {pct(LUOI_BAN.ngang)} a year. Put the same grid in a <Term k="xuhuong">trending</Term> market and the result is {signedPct(LUOI_BAN.xuHuong)} (the <Term k="trungvi">median</Term> of {LUOI_BAN.soLan} runs). That’s why your <a href="#/ban">desk log</a> needs a <Term k="nguongdung">stop threshold</Term> you set in advance.</p>
  );
};

const DOAN = { giu: 'leave the grid alone', them: 'sell double at the higher levels', cat: `keep the grid with a ${NGUONG_CAT}-point stop-loss`, tat: 'close everything right away' };
const DOI = {
  giu: 'With the price climbing the whole way, you end up down 52.6 million VND, even after counting last month’s profit.',
  them: 'With the price climbing the whole way, you end up down 93.7 million VND, even after counting last month’s profit. That’s the worst of the four.',
  cat: 'With the price climbing the whole way, you give back almost all of last month’s profit and stop close to break-even.',
  tat: 'This time you keep 8.5 million VND. But a grid that closes every time the price reaches level 2 never gets to earn in the sideways months.',
};
export default function Bai21() {
  const hang = [[2, 'Sell', 1], [1, 'Sell', 0], [0, '', null], [-1, 'Buy', 0], [-2, 'Buy', -1]];
  return (
    <LessonShell id={21}
      intro={
        <div class="prose">
          <p>You’re running a <Term k="luoi">grid</Term> on VN30 <Term k="hopdongtuonglai">futures</Term>. The <Term k="buocluoi">grid step</Term> is {BUOC} <Term k="diem">points</Term>, with {MUC} levels on each side and 1 contract per level. These are the five levels in the middle:</p>
          <div class="board small">
            <table class="quote b21-luoi">
              <thead><tr><th scope="col">Level</th><th scope="col">Price</th><th scope="col">Order</th><th scope="col">Take profit</th></tr></thead>
              <tbody>{hang.map(([k, l, c]) => <tr key={k}><th scope="row">{num(k)}</th><td class={k ? '' : 'tc'}>{gia(k)}</td><td>{l || 'center'}</td><td>{c === null ? '' : gia(c)}</td></tr>)}</tbody>
            </table>
          </div>
          <p>The price went sideways last month. The grid closed {THANG_QUA} <Term k="vonggiaodich">round trips</Term> without losing one and made {money(Math.round(DA_CHOT) * DIEM_DONG)}. This morning the price has climbed to level 2, so the grid is <Term k="vitheban">short</Term> 2 contracts.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'The price is rising. What do you do with the grid?',
        options: [
          { id: 'giu', text: `Leave it alone, because the price came back all ${THANG_QUA} times last month` },
          { id: 'cat', text: `Keep it, but close everything if the grid is ever down ${NGUONG_CAT} points (10 million VND)` },
          { id: 'tat', text: 'Close everything now and keep about 8.5 million VND' },
          { id: 'them', text: 'Sell double at the higher levels to make more when the price comes back' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <Grid {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>You chose to {DOAN[g]}. {DOI[g]}</p>
          <p>A grid does best in a market that swings widely without going anywhere (<Page n="61" />). Yours is a neutral grid. It starts with no position, builds up shorts as the price rises and longs as it falls (<Page n="62" />). When the price keeps going one way, the old positions lose more while new ones keep opening, so the loss grows much faster than the price moves. That’s what the red bars were showing you.</p>
          <p>The book says a grid can profit “in any market” (<Page n="61" />), which contradicts its own warning on <Page n="62" /> (<a href="#/dinh-chinh">errata</a>).</p>
          <p>Settle three things before you start: the price range, the grid step (a fixed number of points or a fixed percentage) and the stop-loss (<Page n="62" />). Uptrend and downtrend grids open with a few positions already in place, so they’re a guess about direction.</p>
          <p>The rules are simple, which makes a grid easy to automate. In Vietnam, risk control comes first, because small markets are extremely volatile (<Page n="63" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={<><CUA_DESK /><HienNay k="ban-khong" gon /></>}
    />
  );
}
