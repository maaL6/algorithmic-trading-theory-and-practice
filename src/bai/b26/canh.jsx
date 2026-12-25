import { Chu, taoCanh } from '../../ui/canh-ve.jsx';
import { num } from '../../core/format.js';
import { pe, Q } from './mo-phong.js';
import { GIAY, GOI_CAN, khung, RA } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 334, DAY = 240, CAO = 184, HOP = 54; // DAY: chân cột giá. CAO: cột cao bao nhiêu khi giá còn là giá cũ
function ve(t, W) {
  // Bên trái là ba gói dữ liệu, bên phải là khung của thuật toán, bên trong có cột giá.
  const k = khung(t), L = Math.min(210, W * 0.43), x1 = L + Math.max(22, W * 0.1), rong = W - x1 - 1, w = Math.min(130, rong * 0.6), cx = x1 + rong / 2, x0 = cx - w / 2;
  const cao = (v) => (v / Q.giaCu) * CAO * k.cot, tren = DAY - cao(k.gia), o = cao(k.lai), n = k.xep ? Math.ceil(k.gia / k.lai - 1e-6) : 0, xong = k.xep === 1;
  const gia = k.gia === Q.giaCu ? Q.giaCu : Q.giaMoi, lai = k.lai === Q.laiCu ? Q.laiCu : Q.laiMoi, chu = { TT: NHAN.dong(num(gia)), BC: NHAN.dong(num(lai)), CT: NHAN.thuong };
  return (
    <>
      {GOI_CAN.map((g, i) => {
        const y = 40 + i * 74, tam = y + HOP / 2, co = k.cam[i] > 0, xr = L + (x1 - L) * k.cam[i];
        return (
          <g key={g}>
            <rect class={co ? 'o' : 'vien'} x={1} y={y} width={L - 2} height={HOP} />
            <Chu c={co ? 'dam' : ''} x={9} y={y + 22}>{NHAN.goi[g]}</Chu>
            <Chu c="nho" x={9} y={y + 42}>{co ? chu[g] : NHAN.chuaCo}</Chu>
            {co && <line class="net" x1={L} x2={xr} y1={tam} y2={tam} />}
          </g>
        );
      })}
      <rect class="khung" x={x1} y={30} width={rong} height={DAY} />
      {GOI_CAN.map((g, i) => <circle key={g} class={`dot ${k.cam[i] === 1 ? '' : 'dash'}`} cx={x1} cy={40 + i * 74 + HOP / 2} r={k.cam[i] === 1 ? 7 : 4} />)}
      <Chu c="to" x={cx} y={20} g="middle">{NHAN.pe(xong ? num(pe(k.gia, k.lai)) : '?')}</Chu>
      {Array.from({ length: n }, (_, j) => { const p = Math.min(1, Math.max(0, k.xep * (Q.giaCu / Q.laiCu) - j)), a = DAY - j * o, b = Math.max(tren, a - o); return (xong || p > 0) && a - b > 2.2 && <rect key={j} class="trang" x={x0 + 4} width={w - 8} y={b + 1} height={a - b - 2} style={{ opacity: xong ? 1 : p }} />; })}
      {k.cot > 0 && <rect class="khung" x={x0} y={tren - 2} width={w} height={DAY - tren + 4} />}
      <Chu x={cx} y={DAY + 20} g="middle">{k.xep > 0 ? NHAN.motO(num(lai)) : NHAN.chuaCoLai}</Chu>
      {k.ra > 0 && <g style={{ opacity: k.ra }}><line class="net" x1={cx} x2={cx} y1={DAY + 30} y2={H - 38} /><rect class={RA[k.i] === 'nham' ? 'trang' : 'khung'} x={x1} y={H - 37} width={rong} height={34} /><Chu c={RA[k.i] === 'nham' ? 'toi' : 'dam'} x={cx} y={H - 15} g="middle">{NHAN.ra[RA[k.i]]}</Chu></g>}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
