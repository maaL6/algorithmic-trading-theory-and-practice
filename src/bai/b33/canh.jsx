import { Chu, Duong, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num, signed } from '../../core/format.js';
import { giaThat, NHIP } from './mo-phong.js';
import { CHAM, GIAY, khung, LO_MOI_O, X, XUYEN } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 344;
function ve(t, W) {
  const k = khung(t), L = k.i < 2 ? CHAM : XUYEN, l = 54, x = thang(0, NHIP, l, W - 8), y = thang(-6, 6, 204, 36);
  // Một ô là 10 lô, đầu hàng ở bên trái, bạn đứng cuối. Bề rộng ô tính theo hàng dài hơn để hai lệnh so được với nhau.
  const c = (W - 26) / Math.ceil(CHAM.o.truoc / LO_MOI_O), so = Math.ceil(L.o.truoc / LO_MOI_O), het = L.o.truoc - k.hang, ban = so * c + 2, ly = 244, toi = k.hang === 0;
  const dong = (n, ten, chu, mau) => <><Chu x={0} y={n}>{ten}</Chu><Chu c={`dam ${mau}`} x={W} y={n} g="end">{chu}</Chu></>, mau = L.lai > 0 ? 'up' : 'down';
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.gia}</Chu>
      {[4, 0, -4].map((v) => <g key={v}><line class="grid" x1={l} x2={W} y1={y(v)} y2={y(v)} /><Chu x={l - 8} y={y(v) + 5} g="end">{num(giaThat('vang', v))}</Chu></g>)}
      <line class="ref" x1={l} x2={W} y1={y(X)} y2={y(X)} /><Chu c="tc" x={l - 8} y={y(X) + 5} g="end">{num(giaThat('vang', X))}</Chu>
      <Duong ds={L.duong} x={x} y={y} den={k.lan} dau />
      {k.bao && <circle class="dot tc" cx={x(L.cham)} cy={y(X)} r="6" />}
      {k.hien < 1 && <g style={{ opacity: 1 - k.hien }}><rect class="vien" x={1} y={ly - 24} width={W - 2} height={50} /><Chu x={W / 2} y={ly + 6} g="middle">{NHAN.dong}</Chu></g>}
      {k.hien > 0 && (
        <g style={{ opacity: k.hien }}>
          <Chu c="dam" x={0} y={ly - 12}>{NHAN.hang}</Chu>
          {Array.from({ length: so }, (_, i) => { const lo = Math.min(LO_MOI_O, L.o.truoc - i * LO_MOI_O), con = lo - Math.min(lo, Math.max(0, het - i * LO_MOI_O)), w = Math.max(1, c - 1.5); return <g key={i}><rect class="o" x={i * c} y={ly} width={w} height={26} />{con > 0 && <rect class="xam2" x={i * c + w * (1 - con / lo)} y={ly} width={(w * con) / lo} height={26} />}</g>; })}
          <rect class={toi ? 'trang' : 'khung'} x={ban + 1} y={ly + 1} width={20} height={24} />
          <Chu c="dam" x={ban + 22} y={ly + 43} g="end">{NHAN.ban}</Chu>
        </g>
      )}
      {k.bao && dong(H - 30, NHAN.baoCao, k.xong ? NHAN.daMua(signed(L.lai)) : NHAN.mua, k.xong ? mau : '')}
      {k.i > 0 && k.bao && (toi ? dong(H - 6, NHAN.thucTe, k.xong ? NHAN.daMua(signed(L.lai)) : NHAN.mua, k.xong ? mau : '') : dong(H - 6, NHAN.thucTe, NHAN.con(num(k.hang)), ''))}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
