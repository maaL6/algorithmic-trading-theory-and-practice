import { Chu, Duong, Luoi, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num } from '../../core/format.js';
import { GIEO, TEN, TOI_DA } from './mo-phong.js';
import { CHON, DINH, GIAY, khung, NEN, TB, TEN_CHON, THEM } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 316, HANG = 15, s2 = (x) => num(x, 2);
// 14 luật, mỗi luật một hàng. Vạch vàng là điểm trước khi thêm luật.
function muoiBon(k, W) {
  const x = thang(-0.2, 3, 0, W - 8), tren = 82, y = (n) => tren + n * HANG, c = THEM.findIndex((b) => b.j === CHON);
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.dau[k.i]}</Chu>
      <Chu x={0} y={40} o={k.chon}>{NHAN.chon(TEN[TEN_CHON])}</Chu>
      <Chu c="tc" x={x(k.nen) - 6} y={tren - 14} g="end">{k.sang === 0 || k.sang === 1 ? NHAN.truoc(s2(k.i ? NEN.ns : NEN.hl)) : ''}</Chu>
      <line class="ref" x1={x(k.nen)} x2={x(k.nen)} y1={tren - 24} y2={y(13) + 10} />
      {THEM.map((b, n) => { const la = b.j === CHON && k.chon > 0; return (
        <g key={b.j}>
          <line class="grid" x1={0} x2={W} y1={y(n)} y2={y(n)} />
          <rect class={la ? (k.diem[n] < k.nen ? 'down' : 'up') : 'xam'} x={x(Math.min(k.diem[n], k.nen))} width={Math.abs(x(k.diem[n]) - x(k.nen))} y={y(n) - (la ? 3 : 1)} height={la ? 6 : 2} />
          <circle class={`dot ${la ? '' : 'dash'}`} cx={x(k.diem[n])} cy={y(n)} r={la ? 7.5 : 4.5} />
        </g>); })}
      <Chu c="dam" x={x(k.diem[c]) + (k.i ? -12 : 0)} y={k.i ? y(c) + 5 : tren - 14} g={k.i ? 'end' : 'middle'} o={k.i ? k.kq : k.chon}>{s2(k.i ? THEM[c].ns : THEM[c].hl)}</Chu>
      <Chu x={0} y={H - 5}>{NHAN.truc[k.i]}</Chu>
    </>
  );
}
function ve(t, W) {
  const k = khung(t);
  if (k.i < 2) return muoiBon(k, W);
  const l = 24, x = thang(1, TOI_DA, l + 8, W - 46), y = thang(0, 3.5, H - 52, 44), a = GIEO.hl[TOI_DA - 1], b = GIEO.ns[TOI_DA - 1];
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.dau[2]}</Chu>
      <Luoi y={y} vach={[0, 1, 2, 3]} l={l} W={W} fmt={(v) => num(v)} />
      {TB.hl.map(([n]) => <Chu key={n} x={x(n)} y={H - 30} g="middle">{num(n)}</Chu>)}
      <Duong ds={TB.hl} x={x} y={y} den={k.den} c="dash" dau="dash" />
      <Duong ds={TB.ns} x={x} y={y} den={k.den} dau />
      <Chu x={x(4)} y={y(GIEO.hl[3]) + 28}>{NHAN.training}</Chu>
      <Chu x={x(4)} y={y(GIEO.ns[3]) + 32}>{NHAN.namSau}</Chu>
      {k.den >= DINH + 1 && <circle class="dot" cx={x(DINH + 1)} cy={y(GIEO.ns[DINH])} r="7" />}
      {k.den >= DINH + 1 && <Chu c="dam" x={x(DINH + 1)} y={y(GIEO.ns[DINH]) - 14} g="middle">{s2(GIEO.ns[DINH])}</Chu>}
      <Chu c="dam" x={x(TOI_DA) + 10} y={y(a) + 5} o={k.kq}>{s2(a)}</Chu><Chu c="dam" x={x(TOI_DA) + 10} y={y(b) + 5} o={k.kq}>{s2(b)}</Chu>
      <Chu x={0} y={H - 6}>{NHAN.truc[2]}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
