import { Chu, taoCanh } from '../../ui/canh-ve.jsx';
import { giua } from '../../core/nhip.js';
import { num, pct } from '../../core/format.js';
import { GIAY, khung } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 324, Y1 = 132, Y2 = 294, CAO = 2.1; // hai vạch gốc và số điểm ảnh cho mỗi đơn vị P/E
const mau = (m, pe) => (pe < 0 ? 'down' : m === 'E' ? 'trang' : 'xam2');
function ve(t, W) {
  const k = khung(t), n = k.ma.length, b = W / n, w = Math.min(96, b - 12), x = (c) => b * (c + 0.5);
  const Cot = ({ c, y, pe, m }) => <rect class={mau(m, pe)} x={x(c) - w / 2} width={w} y={pe > 0 ? y - pe * CAO : y} height={Math.abs(pe) * CAO} />;
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.pe}</Chu>
      <Chu c="dam" x={0} y={184}>{NHAN.chia}</Chu>
      <line class="grid" x1={0} x2={W} y1={Y1} y2={Y1} /><line class="grid" x1={0} x2={W} y1={Y2} y2={Y2} />
      {k.ma.map((a) => <Cot key={a.m} c={a.cot} y={Y1} pe={a.pe} m={a.m} />)}
      {k.ma.map((a) => a.bay > 0 && <Cot key={a.m} c={giua(a.cot, a.toi, a.bay)} y={giua(Y1, Y2, a.bay)} pe={a.pe} m={a.m} />)}
      {k.ma.map((a) => { const v = k.w[a.m], tay = k.i === 2 ? v < 0 || a.m === 'E' : a.m === 'A', den = k.ma.find((o) => Math.round(o.toi) === Math.round(a.cot)); return (
        <g key={a.m}>
          <Chu c={a.pe < 0 ? 'dam down' : a.m === 'E' ? 'dam' : ''} x={x(a.cot)} y={a.pe > 0 ? Y1 - a.pe * CAO - 7 : Y1 - 7} g="middle">{num(a.pe)}</Chu>
          <Chu c="dam" x={x(a.cot)} y={Y1 + 24} g="middle">{a.m}</Chu>
          {k.xong && <Chu c={v < 0 ? 'dam down' : tay ? 'dam' : ''} x={x(a.cot)} y={v < 0 ? Y2 - 7 : Y2 - den.pe * CAO - 7} g="middle">{pct(v, 1)}</Chu>}
        </g>); })}
      <Chu x={0} y={H - 6}>{k.ma.some((a) => a.pe < 0) ? NHAN.cotLo : NHAN.cot}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
