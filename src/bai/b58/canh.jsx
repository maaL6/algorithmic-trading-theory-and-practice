import { Chu, Duong, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { signed } from '../../core/format.js';
import { GIA, GIAY, khung, LAI, SO, SO_LIEU, TONG } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 306, mau = (v) => (v > 0 ? 'up' : 'down');
function ve(t, W) {
  const k = khung(t), le = W > 480 ? 32 : 20, x = thang(0, SO, le, W - le), b = x(1) - x(0), w = Math.min(54, b - 4), y = thang(Math.min(...GIA) - 0.3, Math.max(...GIA) + 0.3, H - 74, 78), xong = k.kq === SO;
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.dau[k.i]}</Chu>
      {xong && <Chu c={`to ${mau(TONG[k.luat])}`} x={W} y={20} g="end">{NHAN.trieu(signed(TONG[k.luat], 1))}</Chu>}
      {GIA.map((_, i) => <line key={i} class="grid" x1={x(i)} x2={x(i)} y1={62} y2={H - 52} />)}
      <Duong ds={GIA.map((v, i) => [i, v])} x={x} y={y} den={k.den} dau={k.den < SO} />
      {GIA.slice(1).map((v, i) => { const l = LAI[k.luat][i]; return k.kq >= i + 1 && (
        <g key={i}>
          <Duong ds={[[i, GIA[i]], [i + 1, v]]} x={x} y={y} c={mau(l)} />
          <Chu c={`nho ${mau(l)}`} x={x(i + 0.5)} y={H - 34} g="middle">{signed(l, 1)}</Chu>
        </g>); })}
      {SO_LIEU.map((d, i) => { const o = i === 0 ? Math.max(0, 1 - k.lui * 3.5) : k.den >= i ? 1 : 0, cx = i === 0 ? x(0) : x(i - k.lui); return o > 0 && (
        <g key={i} style={{ opacity: o }}>
          <rect class={d > 0 ? 'trang' : 'xam'} x={cx - w / 2} width={w} y={36} height={24} rx="2" />
          <Chu c={d > 0 ? 'toi nho' : 'dam nho'} x={cx} y={53} g="middle">{d > 0 ? NHAN.mua : NHAN.ban}</Chu>
        </g>); })}
      <Chu x={x(0)} y={H - 10} g="middle">9:00</Chu><Chu x={x(1)} y={H - 10} g="middle">15:00</Chu>
      <Chu x={W} y={H - 10} g="end">{NHAN.truc}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
