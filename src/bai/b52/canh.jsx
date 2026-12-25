import { Chu, Duong, Luoi, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { giua } from '../../core/nhip.js';
import { num, signed } from '../../core/format.js';
import { BUOC, gio, TIN, TIN_MAU as T } from './mo-phong.js';
import { BAN, DAU, GIA, GIAY, HET, HO, khung, LUI } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 330;
function ve(t, W) {
  const k = khung(t);
  if (k.i === 2) {
    const l = 46, x = thang(0, TIN.length, l, W - 8), y = thang(400, -60, 40, H - 30), n = Math.floor(k.theo + 1e-9);
    return (
      <>
        <Chu c="dam" x={0} y={18}>{NHAN.cong}</Chu><Chu x={W} y={18} g="end">{NHAN.sauTin(n)}</Chu>
        <Luoi y={y} vach={[100, 200, 300, 400]} l={l} W={W} fmt={(v) => signed(v)} />
        <line class="ref" x1={l} x2={W} y1={y(0)} y2={y(0)} /><Chu x={l - 8} y={y(0) + 5} g="end">0</Chu>
        <Duong c="dash" ds={HO} x={x} y={y} den={k.theo} dau="dash" /><Duong ds={BAN} x={x} y={y} den={k.theo} dau />
        {n === TIN.length && <>
          <Chu x={x(43)} y={y(HO[48][1]) - 22} g="end">{NHAN.nhom}</Chu><Chu c="to" x={x(43)} y={y(HO[48][1]) + 2} g="end">{signed(HO[n][1])}</Chu>
          <Chu x={W} y={y(0) - 40} g="end">{NHAN.taiKhoan}</Chu><Chu c="to down" x={W} y={y(0) - 14} g="end">{signed(BAN[n][1], 1)}</Chu>
        </>}
      </>
    );
  }
  const l = 58, x = thang(DAU, HET, l, W - 12), y = thang(1701, 1692, 82, H - 34), gx = giua(T.t, LUI, k.lui), gy = giua(T.gia, T.khoe, k.lui);
  return (
    <>
      {k.tin > 0 ? <g style={{ opacity: k.tin }}><rect class="o" x={0} y={0} width={W} height={52} /><Chu x={12} y={20}>{NHAN.thay(gio(T.t))}</Chu><Chu c="dam" x={12} y={41}>{NHAN.tin(num(T.khoe, 1), num(BUOC))}</Chu></g>
        : <Chu c="dam" x={0} y={18}>{NHAN.gia}</Chu>}
      <Luoi y={y} vach={[1693, 1695, 1697, 1699]} l={l} W={W} fmt={(v) => num(v)} />
      <line class="mark" x1={x(T.t)} x2={x(T.t)} y1={y(T.gia) - 12} y2={H - 30} style={{ opacity: k.tin }} />
      <Duong ds={GIA} x={x} y={y} den={k.den} dau={k.den < T.t || (k.i === 1 && k.den < HET && k.den > T.t)} />
      <Chu x={x(DAU)} y={H - 10}>{gio(DAU)}</Chu><Chu c="dam" x={x(T.t)} y={H - 10} g="middle" o={k.tin}>{gio(T.t)}</Chu>
      {k.tin > 0 && <><circle class={`dot ${k.i ? 'dash' : ''}`} cx={x(gx)} cy={y(gy)} r="7" />{k.lui === 1 && <Chu c={k.i ? '' : 'dam'} x={l + 2} y={y(T.khoe) + 26}>{NHAN.hoGhi(num(T.khoe, 1))}</Chu>}</>}
      {k.i === 0 && <Chu x={x(T.t) - 14} y={y(T.gia) + 2} g="end" o={k.tin}>{NHAN.luc(num(T.gia, 1))}</Chu>}
      {k.i === 1 && <><circle class="dot" cx={x(T.t)} cy={y(T.gia)} r="7" /><Chu c="dam" x={x(T.t) - 12} y={y(T.gia) + 2} g="end">{NHAN.banMua(num(T.gia, 1))}</Chu></>}
      {k.ra > 0 && <><circle class="dot" cx={x(HET)} cy={y(T.ra)} r="7" /><Chu c="dam" x={W} y={y(T.ra) + 25} g="end" o={k.ra}>{NHAN.thoat(num(T.ra, 1))}</Chu><Chu c="to down" x={W} y={y(T.gia) - 22} g="end" o={k.ra}>{NHAN.diem(signed(T.ban, 1))}</Chu></>}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
