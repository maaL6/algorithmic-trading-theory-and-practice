import { Canh } from '../../ui/canh.jsx';
import { num, signed } from '../../core/format.js';
import { GIAY, khung } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 310, GIUA = 172, K = 1.62; // K: điểm ảnh cho mỗi triệu đồng
const mau = (v) => (v > 0.5 ? 'up' : v < -0.5 ? 'down' : '');

function BaCot({ k, W }) {
  const rong = Math.min(96, W * 0.21), x = [0.2, 0.5, 0.82].map((f) => W * f);
  return (
    <g style={{ opacity: 1 - k.qua }}>
      <text class="dam" x={0} y={18}>{NHAN.thiTruong(signed(k.r * 100))}</text>
      <text class={k.hon < 0 ? 'down' : ''} x={W < 330 ? 0 : W} y={W < 330 ? 38 : 18} text-anchor={W < 330 ? 'start' : 'end'}>{NHAN.ro(signed(k.hon * 100))}</text>
      {[['long', k.mua], ['short', k.ban], ['tong', k.tong]].map(([id, v], i) => (
        <g key={id}>
          <rect class={v >= 0 ? 'up' : 'down'} x={x[i] - rong / 2} width={rong} y={GIUA - Math.max(0, v) * K} height={Math.abs(v) * K} />
          <text class={`to ${mau(v)}`} x={x[i]} y={v >= 0 ? GIUA - v * K - 9 : GIUA - v * K + 25} text-anchor="middle">{signed(v)}</text>
          <text class={i === 2 ? 'dam' : ''} x={x[i]} y={H - 6} text-anchor="middle">{NHAN[id]}</text>
        </g>
      ))}
      <line class="ref" x1={0} x2={W} y1={GIUA} y2={GIUA} />
      <line class="grid" x1={W * 0.66} x2={W * 0.66} y1={44} y2={H - 26} />
    </g>
  );
}
function Margin({ k, W }) {
  const D = H - 34, K2 = 2, rong = Math.min(150, W * 0.34), a = W * 0.24, b = W * 0.74, c = k.coc;
  return (
    <g style={{ opacity: k.qua }}>
      <rect class="up" x={a - rong / 2} width={rong} y={D - k.lai * K2} height={k.lai * K2} />
      <text class="to up" x={a} y={D - k.lai * K2 - 10} text-anchor="middle">{signed(k.lai)}</text>
      <text x={a} y={H - 10} text-anchor="middle">{NHAN.coPhieu}</text>
      <rect class="b13-day" x={b - rong / 2} width={rong} y={D - c.can * K2} height={(c.can - c.con) * K2} />
      <rect class="trang" x={b - rong / 2} width={rong} y={D - c.con * K2} height={c.con * K2} />
      <line class="ref" x1={b - rong / 2 - 8} x2={b + rong / 2 + 8} y1={D - c.can * K2} y2={D - c.can * K2} />
      <text class="tc" x={b} y={D - c.can * K2 - 10} text-anchor="middle">{NHAN.can(num(c.can))}</text>
      {c.nop > 14 && <text class="to down" x={b} y={D - ((c.can + c.con) / 2) * K2 + 8} text-anchor="middle">{NHAN.thieu(num(c.nop))}</text>}
      <text class="b13-toi" x={b} y={D - 14} text-anchor="middle">{NHAN.con(num(c.con))}</text>
      <text x={b} y={H - 10} text-anchor="middle">{NHAN.taiKhoan}</text>
    </g>
  );
}
const ve = (t, W) => { const k = khung(t); return <>{k.qua < 1 && <BaCot k={k} W={W} />}{k.qua > 0 && <Margin k={k} W={W} />}</>; };
export default ({ tu }) => <Canh ten={NHAN.ten} tu={tu} cao={H} buoc={GIAY.map((s, i) => ({ s, chu: CHU[i] }))} ve={ve} />;
