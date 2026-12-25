import { Chu, Duong, Luoi, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num, signed } from '../../core/format.js';
import { MOI } from './mo-phong.js';
import { GIAY, HAO, KHACH2, khung, TIEN_BOT } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 296, tien = (x) => signed(x, Math.abs(x) < 10 ? 1 : 0), mau = (x) => (x > 0 ? 'up' : 'down');
// n ô vuông cạnh c, cot ô một hàng. Vẽ một mảng liền rồi kẻ vạch đen lên trên, vì cả nghìn ô thì vẽ từng ô sẽ nặng.
function O({ x, y, c, cot, n, lop }) {
  const hang = Math.floor(n / cot), du = n % cot, cao = Math.ceil(n / cot), ke = Math.min(1.5, c * 0.25);
  return (
    <>
      {hang > 0 && <rect class={lop} x={x} y={y} width={cot * c} height={hang * c} />}
      {du > 0 && <rect class={lop} x={x} y={y + hang * c} width={du * c} height={c} />}
      {n > 0 && Array.from({ length: cot }, (_, i) => <rect key={`c${i}`} class="den" x={x + (i + 1) * c - ke} y={y} width={ke} height={cao * c} />)}
      {Array.from({ length: cao }, (_, i) => <rect key={`h${i}`} class="den" x={x} y={y + (i + 1) * c - ke} width={cot * c} height={ke} />)}
    </>
  );
}
function ve(t, W) {
  const k = khung(t);
  if (k.i < 2) { // số ô mỗi hàng chọn sao cho 1.200 ô luôn cao không quá 176 điểm ảnh
    const w = (W - 24) / 2, cot = Math.ceil(Math.sqrt((w * KHACH2[0].bot) / 176)), c = w / cot, goc = Math.abs(KHACH2[0].moi);
    return KHACH2.map((m, j) => {
      const x = j * (w + 24), canh = c * Math.sqrt(Math.abs(m.moi) / goc), n = k.lenh[j], cotJ = Math.floor(w / canh + 1e-6);
      return (
        <g key={m.id}>
          <Chu c="dam" x={x} y={18}>{NHAN.khach[m.id]}</Chu>
          <Chu x={x} y={39}>{NHAN.moiLenh[m.id]}</Chu>
          <O x={x} y={54} c={canh} cot={cotJ} n={n} lop={mau(m.moi)} />
          <Chu c={`to ${mau(m.moi)}`} x={x} y={H - 30} o={k.xong ? 1 : 0}>{NHAN.trieu(tien(m.moi * n))}</Chu>
          <Chu x={x} y={H - 8}>{NHAN.lenh(num(n))}</Chu>
        </g>);
    });
  }
  const l = 42, x = thang(0, MOI.may, l, W - 6), y = thang(-130, 130, H - 46, 36), cuoi = TIEN_BOT(k.lai), ds = (v) => [[0, 0], [MOI.may, TIEN_BOT(v)]];
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.lai(num(k.lai, 1))}</Chu>
      <Luoi y={y} vach={[-100, 0, 100]} l={l} W={W} fmt={(v) => signed(v)} />
      <line class="ref" x1={l} x2={W} y1={y(0)} y2={y(0)} />
      <Duong ds={ds(0)} x={x} y={y} c="down" dau="down" />
      <Chu c="dam down" x={x(5.5)} y={y(TIEN_BOT(0, 5.5)) + 24} g="end">{NHAN.trieu(tien(TIEN_BOT(0)))}</Chu>
      {k.lai > 0 && <Duong ds={ds(k.lai)} x={x} y={y} c={mau(k.lai - HAO)} dau={mau(k.lai - HAO)} />}
      {cuoi > 40 && <Chu c="dam up" x={x(7)} y={y(TIEN_BOT(k.lai, 7)) - 14} g="end">{NHAN.trieu(tien(cuoi))}</Chu>}
      <Chu x={l} y={H - 26}>0</Chu><Chu x={W} y={H - 26} g="end">{num(MOI.may)}</Chu>
      <Chu x={W} y={H - 6} g="end">{NHAN.truc}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
