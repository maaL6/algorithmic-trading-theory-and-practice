import { Chu, Duong, Luoi, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num, signed } from '../../core/format.js';
import { XAC_NHAN } from './mo-phong.js';
import { BAN, CAN, duong, GIAY, khung, MAT } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 300;
function ve(t, W) {
  const k = khung(t);
  if (k.i === 2) {
    const c = Math.min(22, (W - 4) / 20), x0 = (W - c * 20) / 2, y0 = 92, xa = (n) => x0 + (n % 20) * c, n = Math.round(k.o), chamHon = n > CAN[0];
    return (
      <>
        <Chu c="to" x={0} y={22}>{NHAN.can(num(n))}</Chu>
        <Chu x={0} y={48}>{chamHon ? NHAN.cham : NHAN.nhanh}</Chu>
        {Array.from({ length: 100 }, (_, j) => <rect key={j} class={j < Math.min(n, CAN[0]) ? 'trang' : j < n ? 'xam2' : 'o'} x={xa(j) + 1.5} y={y0 + Math.floor(j / 20) * 32} width={c - 3} height={28} />)}
        <Chu x={0} y={H - 14}>{NHAN.motO}</Chu>
      </>
    );
  }
  const l = 38, x = thang(0, 10, l, W - 8), y = thang(0, -3, 62, H - 62), that = k.i === 1, mat = that ? MAT.cho.that : MAT.cho.gia, moc = that ? 5 : null;
  return (
    <>
      <Chu c="dam" x={0} y={18}>{that ? NHAN.that : NHAN.gia}</Chu>
      <Luoi y={y} vach={[0, -1, -2, -3]} l={l} W={W} fmt={(v) => (v ? signed(v) : '0')} />
      <Duong ds={duong(k.i)} x={x} y={y} den={k.phut} dau={k.phut < 10} />
      {k.phut >= 1 && <><circle class="dot" cx={x(1)} cy={y(-BAN)} r="6.5" /><Chu c="dam" x={x(1) + 12} y={y(-BAN) - (that ? 6 : 14)}>{NHAN.ban}</Chu></>}
      {moc && k.phut >= moc && <><circle class="dot" cx={x(moc)} cy={y(-XAC_NHAN)} r="6.5" /><Chu c="dam" x={x(moc) + 12} y={y(-XAC_NHAN) - 6}>{NHAN.nguonHai}</Chu></>}
      <Chu x={0} y={H - 32} o={k.kq}>{NHAN.banNgay}</Chu><Chu c="to down" x={0} y={H - 8} o={k.kq}>{NHAN.trieu(signed(MAT.ban.that, 1))}</Chu>
      <Chu x={W} y={H - 32} g="end" o={k.kq}>{NHAN.cho}</Chu><Chu c={`to ${mat < 0 ? 'down' : ''}`} x={W} y={H - 8} g="end" o={k.kq}>{NHAN.trieu(mat ? signed(mat, 1) : '0')}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
