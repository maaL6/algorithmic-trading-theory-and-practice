import { Chu, Duong, Luoi, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num, pct, signedPct } from '../../core/format.js';
import { CUOI } from './mo-phong.js';
import { DONG, GIAY, khung, NAC, NGUOI, NHIN } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 310, mau = (x) => (x < 0 ? 'down' : 'up');
// Người: chưa biết tin thì xám và đầu rỗng, biết rồi thì trắng.
const Nguoi = ({ x, y, biet }) => (
  <g transform={`translate(${x} ${y})`}>
    <path class={`net ${biet ? '' : 'mo'}`} d="M0 -16V4M-8 -8H8M0 4L-6 18M0 4L6 18" />
    <circle class={biet ? 'dot' : 'net mo'} cx={0} cy={-24} r={biet ? 9 : 7} />
  </g>
);
function lanTin(k, W) {
  const x = thang(-0.6, NGUOI, 0, W - 2), y = thang(0, NGUOI, 190, 64);
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.tin}</Chu>
      <Duong ds={NAC} x={x} y={y} den={k.tin} bac />
      {Array.from({ length: NGUOI }, (_, i) => <g key={i}><Nguoi x={x(i)} y={250} biet={k.tin >= i} />{k.tin >= i && <circle class="dot" cx={x(i)} cy={y(i + 1)} r="6" />}</g>)}
      <Chu x={0} y={H - 14}>{NHAN.som}</Chu><Chu x={W} y={H - 14} g="end">{NHAN.muon}</Chu>
      <Chu c="dam" x={W} y={y(NGUOI) - 14} g="end" o={k.kq}>{NHAN.het}</Chu>
    </>
  );
}
function ve(t, W) {
  const k = khung(t);
  if (k.i === 0) return lanTin(k, W);
  const n = NHIN[k.i - 1], l = 38, x = thang(0, CUOI, l, W - 6), y = thang(73000, 96000, H - 44, 48);
  const truoc = DONG[k.nay - n.N][1], gia = DONG[k.nay][1], xong = k.nay === CUOI, daMua = k.nay >= n.t0, daBan = k.nay >= n.t1, tre = k.i === 2; // tre: chỗ trống quanh hai điểm mua bán của N = 20 nằm bên trái
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.nhin(n.N)}</Chu>
      <Chu c={`dam ${mau(k.da)}`} x={W} y={18} g="end">{daBan ? '' : signedPct(k.da, 1)}</Chu>
      <Luoi y={y} vach={[75000, 80000, 85000, 90000, 95000]} l={l} W={W} fmt={(v) => num(v / 1000)} />
      <path class="line ghost" d={DONG.map(([a, b], i) => `${i ? 'L' : 'M'}${x(a).toFixed(1)} ${y(b).toFixed(1)}`).join('')} style={{ opacity: k.i === 2 || xong ? 1 : 0 }} />
      <Duong ds={DONG} x={x} y={y} den={k.phien} />
      {!daBan && <>
        <line class="mark" x1={x(k.nay - n.N)} x2={x(k.nay)} y1={y(truoc)} y2={y(truoc)} />
        <path class={`line ${mau(k.da)}`} style={{ strokeWidth: 5 }} d={`M${x(k.nay)} ${y(truoc)}V${y(gia)}`} />
        <circle class="dot" cx={x(k.nay - n.N)} cy={y(truoc)} r="5" />
      </>}
      {daBan && <path class={`line ${mau(n.ret)}`} style={{ strokeWidth: 3 }} d={`M${x(n.t0)} ${y(n.mua)}L${x(n.t1)} ${y(n.ban)}`} />}
      {daMua && <><circle class="dot" cx={x(n.t0)} cy={y(n.mua)} r="6.5" /><Chu c="dam" x={x(n.t0) + (tre ? -11 : 8)} y={y(n.mua) + (tre ? 0 : 22)} g={tre ? 'end' : 'start'}>{NHAN.mua(num(n.mua))}</Chu></>}
      {daBan && <><circle class="dot" cx={x(n.t1)} cy={y(n.ban)} r="6.5" /><Chu c="dam" x={tre ? x(n.t1) - 4 : Math.min(W, x(n.t1) + 90)} y={y(n.ban) + (tre ? 26 : -8)} g="end">{NHAN.ban(num(n.ban))}</Chu></>}
      <Chu x={0} y={H - 9}>{NHAN.truc}</Chu>
      <Chu c={`to ${mau(n.ret)}`} x={W} y={H - 8} g="end" o={k.kq}>{(n.ret < 0 ? NHAN.lo : NHAN.lai)(pct(Math.abs(n.ret), 1))}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
