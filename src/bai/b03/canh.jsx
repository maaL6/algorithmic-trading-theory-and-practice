import { Chu, Duong, Luoi, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { giua } from '../../core/nhip.js';
import { num } from '../../core/format.js';
import { CHENH, VON } from './mo-phong.js';
import { CAT, GAN, GIAY, khung, LAP, PHUT, VON_CON, VONG } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 300, GIA = LAP.map((p) => p[1]), CAO = Math.max(...GIA), THAP = Math.min(...GIA);
const ASK = LAP.filter((_, j) => j % 2 === 0), bac = (lech) => [...ASK.map(([s, g]) => [s, g - lech]), [VONG, ASK.at(-1)[1] - lech]];
function ve(t, W) {
  const k = khung(t);
  if (k.i === 0) {
    const l = 38, x = thang(0, VONG, l, W - 6), y = thang(THAP, CAO, 164, 70), o = x(1) - x(0), xong = Math.floor(k.lap + 0.5);
    return (
      <>
        <Chu c="dam" x={0} y={18}>{NHAN.lap}</Chu>
        <Duong ds={bac(0)} x={x} y={y} c="ghost" bac /><Duong ds={bac(CHENH)} x={x} y={y} c="ghost" bac />
        <Chu x={0} y={y(ASK[0][1]) + 5}>ask</Chu><Chu x={0} y={y(ASK[0][1] - CHENH) + 5}>bid</Chu>
        <Duong ds={LAP} x={x} y={y} den={k.lap} />
        {LAP.map(([s, g], j) => s <= k.lap && k.lap > 0 && <circle key={j} class={`dot ${j % 2 ? 'dash' : ''}`} cx={x(s)} cy={y(g)} r="6" />)}
        <Chu x={0} y={206}>{NHAN.moiVong}</Chu>
        {ASK.map(([s], j) => j < xong && <rect key={j} class="down" x={x(s) + 1} width={o - 3} y={218} height={28} />)}
        <Chu c="to down" x={W} y={H - 12} g="end">{NHAN.trieu(k.mat ? num(-k.mat, 2) : '0')}</Chu><Chu x={0} y={H - 13}>{NHAN.saGiay(xong)}</Chu>
      </>
    );
  }
  const l = 40, von = VON / 1e6, x = thang(0, k.rong, l, W - 6), y = thang(k.day, von, H - 38, 52), gan = k.z === 1, xa = k.z === 0;
  return (
    <>
      <Chu c="dam" x={0} y={18}>{k.i === 1 ? NHAN.von : NHAN.vonGan(GAN)}</Chu>
      <Luoi y={y} vach={xa ? [0, 25, 50, 75, 100] : gan ? [94, 96, 98, 100] : [100]} l={l} W={W} fmt={(v) => num(v)} />
      <Duong ds={k.i === 1 ? VON_CON : VON_CON.filter((p) => p[0] <= k.rong)} x={x} y={y} den={k.i === 1 ? k.den : k.rong} c={k.i === 1 ? 'down' : 'ghost'} dau={k.i === 1 && k.den < VON_CON.at(-1)[0]} bac />
      {xa && PHUT.map((m, j) => k.den >= m.s && <g key={m.p}><circle class="dot down" cx={x(m.s)} cy={y(m.con)} r="6" /><Chu c="dam" x={j === 2 ? W : x(m.s) + 9} y={y(m.con) - (j === 2 ? 22 : 9)} g={j === 2 ? 'end' : undefined}>{NHAN.con(num(m.con, 1))}</Chu></g>)}
      {xa && PHUT.map((m, j) => <Chu key={m.p} x={j === 2 ? W : x(m.s)} y={H - 12} g={j === 2 ? 'end' : 'middle'}>{NHAN.phut(m.p)}</Chu>)}
      {gan && [0, 10, 20, 30].map((s) => <Chu key={s} x={s === 30 ? W : x(s)} y={H - 12} g={s === 30 ? 'end' : s ? 'middle' : undefined}>{s === 30 ? NHAN.giay(s) : s}</Chu>)}
      {CAT.map((c, j) => k.cat[j] > 0 && (
        <g key={j}>
          <line class="net" x1={x(c.s)} x2={giua(x(c.s), W, k.cat[j])} y1={y(c.con)} y2={y(c.con)} /><circle class="dot" cx={x(c.s)} cy={y(c.con)} r="6" />
          <Chu c="dam" x={W} y={y(c.con) + (j ? -8 : 19)} g="end" o={k.cat[j]}>{c.vong ? NHAN.lenh(c.vong, num(-c.mat, 2)) : NHAN.lo(num(c.lo * 100), num(-c.mat, 2))}</Chu>
        </g>
      ))}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
