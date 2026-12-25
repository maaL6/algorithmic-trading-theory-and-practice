import { Canh } from '../../ui/canh.jsx';
import { num, signed } from '../../core/format.js';
import { MAY, PHI, TAY, TRE_MAX } from './mo-phong.js';
import { GIAY, khung, QT } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 310, TREN = 40, DAY = H - 34, LO = -0.75, HI = 1.9;
const y = (v) => DAY - ((v - LO) / (HI - LO)) * (DAY - TREN);

function Lenh({ x, mua, ban, lai, cot, ten, W, duoi }) {
  const hoa = mua + PHI, den = (v) => mua + (v - mua) * cot, r = Math.min(30, W * 0.06);
  return (
    <g>
      {cot > 0 && <>
        <rect class="b01-phi" x={x - r / 2} width={r} y={y(den(hoa))} height={y(mua) - y(den(hoa))} />
        <rect class={lai > 0 ? 'up' : 'down'} x={x - r / 2 + (lai > 0 ? 0 : r + 3)} width={lai > 0 ? r : r * 0.6} y={y(Math.max(den(hoa), den(ban)))} height={Math.abs(y(den(ban)) - y(den(hoa)))} />
      </>}
      <circle class="dot" cx={x} cy={y(mua)} r="6.5" />
      <text class="dam" x={x + (x < 80 ? -8 : 0)} y={y(duoi) + 25} text-anchor={x < 80 ? 'start' : 'middle'}>{ten}</text>
      {cot === 1 && <text class={`to ${lai > 0 ? 'up' : 'down'}`} x={x + (x < 80 ? -8 : 0)} y={y(Math.max(hoa, ban)) - 10} text-anchor={x < 80 ? 'start' : 'middle'}>{signed(lai, 1)}</text>}
    </g>
  );
}
function ve(t, W) {
  const k = khung(t), s = QT[k.q], l = 30, cuoi = W - 40, x = (g) => l + (g / TRE_MAX) * (cuoi - l) * 0.8, n = Math.floor(k.giay / 0.5), duoi = Math.min(...s.duong.map(([, v]) => v)); // duoi: chỗ thấp nhất của đường giá, tên ghi dưới đó để không bị cắt ngang
  const d = s.duong.slice(0, n + 1).map(([g, v], i) => `${i ? 'L' : 'M'}${x(g).toFixed(1)} ${y(v).toFixed(1)}`).join('');
  const [g1, v1] = s.duong[n];
  return (
    <>
      {[-0.5, 0.5, 1, 1.5].map((v) => <line key={v} class="grid" x1={l} x2={W} y1={y(v)} y2={y(v)} />)}
      {[0, 1].map((v) => <text key={v} x={l - 8} y={y(v) + 5} text-anchor="end">{signed(v)}</text>)}
      <line class="ref" x1={l} x2={W} y1={y(0)} y2={y(0)} />
      <text class="dam" x={0} y={18}>{NHAN[k.q]}</text>
      <text x={W} y={18} text-anchor="end">{NHAN.giay(num(k.giay))}</text>
      <path class="line" d={d} />
      {k.ban > 0 && <path class="line dash" d={`M${x(g1)} ${y(v1)}L${x(g1) + (cuoi - x(g1)) * k.ban} ${y(v1 + (s.ban - v1) * k.ban)}`} />}
      {k.ban === 1 && <><circle class="dot" cx={cuoi} cy={y(s.ban)} r="5" /><text class="dam" x={W} y={y(s.ban) - 14} text-anchor="end">{NHAN.ban}</text></>}
      {k.giay < TRE_MAX && k.giay > 0 && <circle class="dot" cx={x(g1)} cy={y(v1)} r="4" />}
      {k.giay >= MAY && <Lenh x={x(MAY)} mua={s.may} ban={s.ban} lai={s.laiMay} cot={k.cot} ten={NHAN.may} W={W} duoi={duoi} />}
      {k.giay >= TAY && <Lenh x={x(TAY)} mua={s.tay} ban={s.ban} lai={s.laiTay} cot={k.cot} ten={NHAN.tay} W={W} duoi={duoi} />}
      {[0, 30, 60].map((g) => <text key={g} x={x(g)} y={H - 8} text-anchor={g ? 'middle' : 'start'}>{NHAN.moc(g)}</text>)}
    </>
  );
}
export default ({ tu }) => <Canh ten={NHAN.ten} tu={tu} cao={H} buoc={GIAY.map((s, i) => ({ s, chu: CHU[i] }))} ve={ve} />;
