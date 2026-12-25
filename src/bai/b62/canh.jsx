import { Chu, taoCanh } from '../../ui/canh-ve.jsx';
import { giua } from '../../core/nhip.js';
import { num } from '../../core/format.js';
import { DOAN, GIAY, KEY, khung, MOI_PHUT, PHUT } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 330, tr = (x) => num(x / 1000, 1);
// Chìa khóa vẽ bằng nét: vòng tròn, thân và hai răng.
const Khoa = ({ x, y, c = 'net', o }) => <g transform={`translate(${x} ${y})`} style={{ opacity: o }}><circle class={c} cx={-17} cy={0} r="9" /><path class={c} d="M-8 0H24M24 0V9M15 0V7" /></g>;
const Lenh = ({ x, y, chu }) => <g transform={`translate(${x} ${y})`}><rect class="trang" x={-38} y={-13} width={76} height={26} /><Chu c="toi" x={0} y={5} g="middle">{chu}</Chu></g>;
const Gach = ({ x, y }) => <path class="net" d={`M${x - 34} ${y + 14}L${x + 34} ${y - 14}`} />;

function ve(t, W) {
  const k = khung(t), cw = Math.min(170, (W - 40) / 2), a = cw / 2, b = W - cw / 2, y0 = 26, y1 = 74, y2 = 122, y3 = y2 + 104;
  const giuaTk = y2 + 46, xoa = k.xong.includes('xoaTep'), mo = k.chan ? 'net mo' : 'net';
  return (
    <>
      <Chu c="dam" x={a} y={16} g="middle">{NHAN.ban}</Chu><Chu c="dam" x={b} y={16} g="middle">{NHAN.keLa}</Chu>
      <rect class="o" x={0} y={y0} width={cw} height={y1 - y0} /><rect class="o" x={W - cw} y={y0} width={cw} height={y1 - y0} />
      <Khoa x={a} y={(y0 + y1) / 2} c={xoa || k.chan ? 'net mo' : 'net'} />{xoa && <Gach x={a} y={(y0 + y1) / 2} />}
      {k.chep > 0 && <Khoa x={giua(a, b, k.chep)} y={(y0 + y1) / 2} c={mo} />}{k.chan && <Gach x={b} y={(y0 + y1) / 2} />}
      {!k.chan && <path class="net mo" d={`M${a} ${y1}V${y2}`} />}
      {k.chep === 1 && !k.chan && <path class="net" d={`M${b} ${y1}V${y1 + 20}H${a + 24}V${y2}`} />}
      <rect class="khung" x={1} y={y2} width={W - 2} height={y3 - y2} />
      <rect class="o" x={10} y={y2 + 10} width={cw - 14} height={62} />
      <Chu x={(cw + 6) / 2} y={y2 + 28} g="middle">{NHAN.tkBan}</Chu>
      {k.i > 0 && <><rect class="o" x={W - cw + 4} y={y2 + 10} width={cw - 14} height={62} /><Chu x={W - (cw + 6) / 2} y={y2 + 28} g="middle">{NHAN.tkLa}</Chu></>}
      <Chu x={W / 2} y={y3 - 11} g="middle">{NHAN.congTy}</Chu>
      {k.i === 0 && k.lenh > 0 && <Lenh x={k.lenh < 0.75 ? giua(b, a + 24, k.lenh / 0.75) : a + 24 + ((cw + 6) / 2 - a - 24) * ((k.lenh - 0.75) / 0.25)} y={k.lenh < 0.75 ? y1 + 20 : giua(y1 + 20, giuaTk + 8, (k.lenh - 0.75) / 0.25)} chu={NHAN.lenh} />}
      {k.i === 0 && k.cua > 0 && k.cua < 1 && <Lenh x={a} y={giua(y1 + 10, giuaTk + 8, k.cua)} chu={NHAN.lenh} />}
      {k.i === 0 && <Nhan k={k} W={W} y={y3 + 24} />}
      {k.i === 1 && <Lenh x={giua(giua(W - (cw + 6) / 2, (cw + 6) / 2, k.mua), W - (cw + 6) / 2, k.ban)} y={giuaTk + 8} chu={NHAN.hopDong} />}
      {k.i === 1 && <Tien k={k} W={W} y={y3 + 30} />}
      {k.i === 2 && <Phut k={k} W={W} y={y3 + 34} />}
    </>
  );
}
// Những gì công ty chứng khoán nhìn thấy ở mỗi lệnh: hai dòng giống hệt nhau.
const Nhan = ({ k, W, y }) => (
  <>
    <Chu x={0} y={y}>{NHAN.thay}</Chu>
    {[k.cua, k.lenh].map((p, j) => p === 1 && <g key={j}><rect class="o" x={0} y={y + 10 + j * 32} width={W} height={28} /><Chu c="dam" x={12} y={y + 29 + j * 32}>{`${KEY}, ${NHAN.lenh}`}</Chu><Chu c="dam" x={W - 12} y={y + 29 + j * 32} g="end">{`✓ ${NHAN.nhan}`}</Chu></g>)}
  </>
);
// Tiền đi ngược chiều hợp đồng. Lượt mua trả nhiều, lượt bán nhận về ít hơn, phần chênh nằm lại bên kẻ lạ.
function Tien({ k, W, y }) {
  const dai = W * 0.34, ve = dai * 0.62, x = giua(0, W - dai, k.mua);
  return (
    <>
      {k.ban < 1 && <Chu x={W / 2} y={y - 6} g="middle">{k.ban > 0 ? NHAN.banRe : NHAN.muaDat}</Chu>}
      <rect class="xam2" x={k.ban > 0 ? W - dai + ve : x} y={y + 4} width={k.ban > 0 ? dai - ve : dai} height={22} />
      {k.ban > 0 && <rect class="xam2" x={giua(W - dai, 0, k.ban)} y={y + 4} width={ve} height={22} />}
      {k.du > 0 && <><rect class="down" x={W - dai + ve} y={y + 4} width={dai - ve} height={22} style={{ opacity: k.du }} /><Chu c="to down" x={W} y={y + 56} g="end" o={k.du}>{NHAN.matPhut(num(MOI_PHUT))}</Chu></>}
      <Chu x={0} y={y + 50} o={k.ban === 1 ? 1 : 0}>{NHAN.nhanVe}</Chu>
    </>
  );
}
function Phut({ k, W, y }) {
  const o = W / PHUT;
  return (
    <>
      <Chu c="dam" x={0} y={y - 10}>{NHAN.moiO}</Chu><Chu c="to down" x={W} y={y - 8} g="end">{NHAN.trieu(tr(k.mat))}</Chu>
      {Array.from({ length: PHUT }, (_, j) => <rect key={j} class={j < Math.floor(k.phut + 1e-9) ? 'down' : 'o'} x={j * o + 1.5} y={y} width={o - 3} height={22} />)}
      {DOAN.map((d, j) => k.phut > d.tu && <g key={d.k}><path class="net mo" d={`M${d.tu * o + 2} ${y + 28}H${d.den * o - 2}`} /><Chu c={j === DOAN.length - 1 ? 'dam' : ''} x={j === DOAN.length - 1 ? W : ((d.tu + d.den) / 2) * o} y={y + (j % 2 ? 64 : 46)} g={j === DOAN.length - 1 ? 'end' : 'middle'}>{NHAN.viec[d.k]}</Chu></g>)}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
