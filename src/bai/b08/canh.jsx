import { Canh } from '../../ui/canh.jsx';
import { num } from '../../core/format.js';
import { GIA, VANG_TU } from './mo-phong.js';
import { GAP, GIAY, khung, nguoiKhac, PHIEN } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 340, DAY = H - 30, K = 26, GIA_DAY = 142; // K: điểm ảnh cho mỗi triệu cổ phiếu
const yg = (g) => GIA_DAY - ((g - GIA) / GIA) * 100 * 34; // mỗi 1% đắt thêm cao 34 điểm ảnh
const tyDong = (x) => num(x / 1e9, 1);

function ve(t, W) {
  const k = khung(t), kho = Math.min(58, W * 0.13), l = kho + 26, cw = (W - l) / PHIEN, xem = Math.ceil(k.n);
  const x = (i) => l + i * cw, duong = (d, n) => d.slice(0, n).map((g, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${yg(g).toFixed(1)}L${x(i + 1).toFixed(1)} ${yg(g).toFixed(1)}`).join('');
  return (
    <>
      <line class="ref" x1={l} x2={W} y1={yg(GIA)} y2={yg(GIA)} />
      <text class="tc" x={W} y={yg(GIA) + 18} text-anchor="end">{NHAN.gia(num(GIA))}</text>
      {!k.gap && <path class="line ghost b08-gap" d={duong(GAP.khop, 2)} />}
      {!k.gap && <text x={x(2) + 8} y={yg(GAP.khop[1]) + 5}>{NHAN.gap(tyDong(GAP.them))}</text>}
      <path class="line b08-gia" d={duong(k.x.khop, xem)} />
      <text class="dam" x={0} y={18}>{k.gap ? NHAN.muaGap : NHAN.chiaDeu}</text>
      <text class="to down" x={W} y={20} text-anchor="end">{NHAN.them(tyDong(k.them))}</text>
      {k.con > 0.005 && <rect class="trang" x={0} width={kho} y={DAY - k.con * K} height={k.con * K} />}
      <line class="grid" x1={0} x2={W} y1={DAY + 0.5} y2={DAY + 0.5} />
      <text x={0} y={DAY + 20}>{k.con > 0.005 ? NHAN.con(num(k.con, 1)) : NHAN.du}</text>
      {Array.from({ length: PHIEN }, (_, i) => {
        const v = i < xem || (i < 5 && !k.gap) || (k.gap && i < 5) ? nguoiKhac(i) : 0;
        return (
          <g key={i}>
            {v > 0 && <rect class="b08-ho" x={x(i) + 1} width={cw - 2} y={DAY - v * K} height={v * K} />}
            {k.cot[i] > 0 && <rect class="trang" x={x(i) + 1} width={cw - 2} y={DAY - (v + k.cot[i]) * K - 1} height={k.cot[i] * K} />}
          </g>
        );
      })}
      {[1, VANG_TU, PHIEN].map((p) => <text key={p} x={p === PHIEN ? W : x(p - 1)} y={DAY + 20} text-anchor={p === PHIEN ? 'end' : 'start'}>{NHAN.phien(p)}</text>)}
    </>
  );
}
export default ({ tu }) => <Canh ten={NHAN.ten} tu={tu} cao={H} buoc={GIAY.map((s, i) => ({ s, chu: CHU[i] }))} ve={ve} />;
