import { Canh } from '../../ui/canh.jsx';
import { num } from '../../core/format.js';
import { BUOC, DA_CHOT, GIUA, MUC } from './mo-phong.js';
import { GIAY, khung } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 314, TREN = 46, DAY = H - 30, O = (DAY - TREN) / MUC;
function ve(t, W) {
  const { g, o, lo, xep } = khung(t), l = 46, cw = Math.min(44, (W - l) / (MUC + 1.7)), x0 = l + cw * 1.7, y = (b) => DAY - b * O, r = 1.5;
  const phai = x0 + MUC * cw, lai = DA_CHOT / BUOC;
  return (
    <>
      {xep < 1 && <g style={{ opacity: 1 - xep }}>
        {[0, 5, 10].map((k) => <g key={k}><line class="grid" x1={x0} x2={phai} y1={y(k)} y2={y(k)} /></g>)}
        <text class="tc" x={x0 + 2} y={y(g) - 7}>{num(GIUA + Math.round(g) * BUOC)}</text>
      </g>}
      {Array.from({ length: Math.ceil(lai) }, (_, i) => { const h = Math.min(1, lai - i); return <rect key={i} class="up" x={r} width={cw - 2 * r} y={y(i + h) + r} height={h * O - 2 * r} />; })}
      <text class="up" x={r} y={y(lai) - 8}>{NHAN.diem(num(DA_CHOT))}</text>
      <text x={r} y={DAY + 20}>{NHAN.lai}</text>
      {o.map((c) => <rect key={c.id} class="down" x={x0 + c.cot * cw + r} width={cw - 2 * r} y={y(c.bac + c.day) + r} height={Math.max(0, c.day * O - 2 * r)} />)}
      {Array.from({ length: MUC }, (_, i) => i + 1).filter((k) => g >= k - 0.01).map((k) => <line key={k} class="net" x1={x0 + (k - 1) * cw + 2} x2={x0 + k * cw - 2} y1={y(k)} y2={y(k)} style={{ opacity: 1 - xep }} />)}
      <line class="ref" x1={x0} x2={phai} y1={y(g)} y2={y(g)} style={{ opacity: 1 - xep }} />
      <text class="to down" x={phai} y={21} text-anchor="end">{NHAN.lo(num(Math.round(lo / BUOC) * BUOC))}</text>
      <text x={phai} y={DAY + 20} text-anchor="end">{xep > 0.5 ? NHAN.xep : NHAN.cot}</text>
    </>
  );
}
export default ({ tu }) => <Canh ten={NHAN.ten} tu={tu} cao={H} buoc={GIAY.map((s, i) => ({ s, chu: CHU[i] }))} ve={ve} />;
