import { Canh } from '../../ui/canh.jsx';
import { giua } from '../../core/nhip.js';
import { num } from '../../core/format.js';
import { SU_THAT } from './mo-phong.js';
import { GIAY, khung } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 348, CAO = 82, PH = 44; // CAO: bề cao một quầy. PH: bề cao phiếu lệnh
const Phieu = ({ x, y, PW, nghieng = 0, mo }) => (
  <g transform={`translate(${x} ${y}) rotate(${nghieng})`} class={mo ? 'b29-phieu trong' : 'b29-phieu'}>
    <rect x={-PW / 2} y={-PH / 2} width={PW} height={PH} rx="2" /><text class="b29-mua" x={0} y={-3} text-anchor="middle">{NHAN.mua}</text><text x={0} y={14} text-anchor="middle">B-0417</text>
  </g>
);
const rongTin = (chu) => chu.length * 7.4 + 18;
const Tin = ({ x, y, chu, hoi }) => { const w = rongTin(chu); return <g class={hoi ? 'b29-tin hoi' : 'b29-tin'} transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-14} width={w} height={28} rx="14" /><text x={0} y={5} text-anchor="middle">{chu}</text></g>; };

function Quay({ h, k, i, W }) {
  const tam = giua(H / 2, 64 + i * 110, k.tach), x0 = W * 0.52, rong = W - x0 - 2, tren = tam - CAO / 2, y = tam + 1, PW = Math.min(72, rong / 2 - 6);
  const dau = PW / 2 + 2, o1 = x0 + rong * 0.25, o2 = x0 + rong * 0.75, roi = giua(dau, x0 - PW / 2 - 16, k.di); // roi: phiếu chưa tới nơi, nằm lại ngoài cửa
  const lo = h.id === 'chua', di = (den) => giua(dau, den, h.hai), an = i > 0 && k.tach === 0;
  // Màn hình hẹp không đủ chỗ cho câu trả lời bên cạnh phiếu nằm ngoài cửa, nên câu “không có” ở lại trong quầy trống.
  const rt = rongTin(NHAN.dap[h.id]), chat = lo && rt + 6 > x0 - PW - 24;
  const tinHoi = giua(42, o2, k.hoi), tinDap = chat ? x0 + rong / 2 : giua(o2, rt / 2 + 2, k.dap);
  if (an) return null;
  return (
    <g>
      <rect class="b29-trong" x={x0} y={tren} width={rong} height={CAO} />
      {/* Quầy còn đóng thì chỉ có một phiếu trượt vào; mở ra mới biết phiếu đang ở đâu. */}
      {lo ? k.tach > 0 && <Phieu PW={PW} x={roi} y={y + 7} nghieng={-14} mo={h.hai > 0.05} /> : <Phieu PW={PW} x={giua(dau, o1, k.di)} y={y} />}
      {h.id === 'khop' && k.mo === 1 && <text class="b29-dau up" x={o1 + PW / 2} y={y - PH / 2 + 6} text-anchor="middle">✓</text>}
      {h.hai > 0 && <Phieu PW={PW} x={di(lo ? o1 : o2)} y={y} />}
      <rect class="b29-cua" x={x0} y={tren} width={rong} height={CAO * (1 - k.mo)} />
      <rect class="b29-khung" x={x0} y={tren} width={rong} height={CAO} />
      {k.tach === 0 && <text class="dam" x={x0 + rong / 2} y={tam + 5} text-anchor="middle">{NHAN.quay}</text>}
      {k.mo > 0 && <text style={{ opacity: k.mo }} x={W - 2} y={tren - 7} text-anchor="end">{NHAN.that(h.id, num(SU_THAT[h.id].lan))}</text>}
      {k.mo === 1 && <text class={`dam ${h.lenh > 1 ? 'down' : ''}`} x={0} y={tren - 7}>{NHAN.lenh(h.lenh)}</text>}
      {k.hoi > 0 && k.hoi < 1 && <Tin x={tinHoi} y={tam} chu="B-0417?" hoi />}
      {k.dap > 0 && !(lo && h.hai > 0) && <Tin x={tinDap} y={tam} chu={NHAN.dap[h.id]} />}
    </g>
  );
}
function ve(t, W) {
  const k = khung(t);
  return (
    <>
      {k.im > 0 && <text class="to" style={{ opacity: k.im }} x={W * 0.24} y={H / 2 + 8} text-anchor="middle">{NHAN.im}</text>}
      {k.tach === 0 && <text x={W * 0.24} y={H / 2 + 58} text-anchor="middle">{k.giay > 0 ? NHAN.cho(num(k.giay, 1)) : NHAN.chuongTrinh}</text>}
      {k.hang.map((h, i) => <Quay key={h.id} h={h} k={k} i={i} W={W} />)}
    </>
  );
}
export default ({ tu }) => <Canh ten={NHAN.ten} tu={tu} cao={H} buoc={GIAY.map((s, i) => ({ s, chu: CHU[i] }))} ve={ve} />;
