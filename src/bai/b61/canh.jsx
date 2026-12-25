import { Chu, Duong, Luoi, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num } from '../../core/format.js';
import { diem, sang, SANG } from './mo-phong.js';
import { CAT_DUNG, DEN, duongSma, GIA, GIA_CA, GIAY, khung, LECH, LECH_NHO, nang, NHO, TU } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 300, l = 48;
const giaO = (t) => diem(sang()[t]);
function ve(t, W) {
  const k = khung(t);
  if (k.i === 2) {
    const x = thang(0, SANG, l, W - 4), y = thang(1035, 1100, H - 30, 44), sma = nang(k.p), xa = x(SANG * 0.72), giua = SMA_O(sma, SANG * 0.72);
    return (
      <>
        <Chu c="dam" x={0} y={18}>{NHAN.nho(num(NHO))}</Chu>
        <Luoi y={y} vach={[1040, 1060, 1080, 1100]} l={l} W={W} fmt={(v) => num(v)} />
        <Duong ds={GIA_CA} x={x} y={y} /><Duong ds={sma} x={x} y={y} c="dash" />
        {k.p === 1 && <><line class="net mo" x1={xa} x2={xa} y1={y(giua) + 6} y2={y(giua - LECH_NHO) - 6} /><Chu c="to" x={xa - 10} y={y(giua - LECH_NHO / 2) + 8} g="end">{NHAN.diem(num(LECH_NHO))}</Chu></>}
        <Chu x={l + 4} y={y(1040) + 24}>{NHAN.gia}</Chu><Chu x={l + 4} y={y(1085)} o={k.p === 1 ? 1 : 0}>{NHAN.smaSai}</Chu>
      </>
    );
  }
  const x = thang(TU, DEN, l, W - 4), y = thang(1041.6, 1045.8, H - 34, 40), sma = duongSma(k.p), co = k.den >= k.cat, sai = k.p === 1;
  return (
    <>
      <Chu c="dam" x={0} y={18}>{sai ? NHAN.sai : k.p ? NHAN.dangNang : NHAN.dung}</Chu>
      <Luoi y={y} vach={[1042, 1043, 1044, 1045]} l={l} W={W} fmt={(v) => num(v)} />
      {k.i === 1 && <Duong ds={duongSma(0)} x={x} y={y} c="ghost" />}
      <Duong ds={GIA} x={x} y={y} den={k.den} />
      <Duong ds={sma} x={x} y={y} den={k.den} c="dash" />
      {k.i === 1 && <circle class="net" cx={x(CAT_DUNG)} cy={y(giaO(CAT_DUNG))} r="8" />}
      {co && <circle class="dot" cx={x(k.cat)} cy={y(giaO(k.cat))} r="7" />}
      {co && k.i === 0 && <Chu c="dam" x={x(k.cat) - 12} y={y(giaO(k.cat)) + 28} g="end">{NHAN.short}</Chu>}
      {sai && <><Chu c="dam" x={x(k.cat)} y={y(1042.25)} g="middle">{NHAN.som}</Chu><line class="net mo" x1={x(k.cat)} x2={x(k.cat)} y1={y(1042.25) - 16} y2={y(giaO(k.cat)) + 10} /></>}
      <Chu x={l} y={H - 6}>{k.i ? NHAN.nangLen(num(LECH * k.p, 2)) : NHAN.chuGiai}</Chu>
    </>
  );
}
// Giá trị của đường ở hoành độ t, lấy điểm gần nhất.
const SMA_O = (ds, t) => ds.reduce((a, b) => (Math.abs(b[0] - t) < Math.abs(a[0] - t) ? b : a))[1];
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
