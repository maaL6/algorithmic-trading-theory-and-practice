import { Chu, Duong, Luoi, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { signed } from '../../core/format.js';
import { N } from './mo-phong.js';
import { CHAM, CU_CHAY, DINH, DINH_LUC, GIAY, khung, LO_MUON, QT, SO, TAT, THEM, VACH } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 344, diem = (d) => d.map((v, i) => [i, v]), mau = (v) => (v > 0 ? 'up' : 'down');
const NEO = ['middle', 'end', 'start', 'tren', 'middle']; // hai lần sợ sát nhau nên số phải né sang hai bên, lần thứ tư thì ghi số trên đầu cột
const Khoa = ({ x, c, chu }) => <><line class={`line ${c}`} x1={x} x2={x + 20} y1={37} y2={37} /><Chu x={x + 26} y={42}>{chu}</Chu></>;
function ve(t, W) {
  const k = khung(t), l = 34, x = thang(0, k.rong, l, W - 8), y = thang(-8, 22, 226, 58), z = thang(0, 7, 288, 250), ba = k.i === 2;
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.truc}</Chu>
      <Khoa x={0} c="" chu={ba ? NHAN.dungNguong : NHAN.dung} /><Khoa x={W / 2} c="dash" chu={ba ? NHAN.cuChay : NHAN.deYen} />
      {SO.map((s, i) => k.den > s.tu && <rect key={i} class="o" x={x(s.tu)} width={x(Math.min(k.den, s.den)) - x(s.tu)} y={54} height={176} />)}
      <Luoi y={y} vach={[0, 10, 20]} l={l} W={W} fmt={(v) => signed(v)} />
      {!ba && <Duong ds={diem(QT)} x={x} y={y} den={k.den} c="dash" dau="dash" />}
      {ba && k.vach > 0 && <><line class="net mo" x1={x(DINH_LUC)} x2={W} y1={y(DINH)} y2={y(DINH)} /><line class="ref" x1={x(DINH_LUC)} x2={W} y1={y(DINH + (VACH - DINH) * k.vach)} y2={y(DINH + (VACH - DINH) * k.vach)} /></>}
      {k.sau > CHAM && <><Duong ds={diem(CU_CHAY).slice(CHAM)} x={x} y={y} den={k.sau} c="dash" /><Duong ds={[[CHAM, QT[CHAM]], [N, QT[CHAM]]]} x={x} y={y} den={k.sau} /></>}
      <Duong ds={diem(ba ? QT : TAT)} x={x} y={y} den={k.den} dau />
      {ba ? (
        <>
          <Chu x={0} y={H - 56} o={k.vach}>{NHAN.nguong}</Chu>
          <Chu x={0} y={H - 22} o={k.sau === N ? 1 : 0}>{NHAN.neuChay}</Chu><Chu c="to down" x={W} y={H - 20} g="end" o={k.sau === N ? 1 : 0}>{NHAN.trieu(signed(THEM, 1))}</Chu>
        </>
      ) : (
        <>
          {SO.map((s, i) => k.bo[i] > 0 && <g key={i}><rect class={mau(s.bo)} x={x(s.tu)} width={Math.max(6, x(s.den) - x(s.tu))} y={Math.min(z(0), z(s.bo * k.bo[i]))} height={Math.abs(z(s.bo * k.bo[i]) - z(0))} /><Chu c={`dam ${mau(s.bo)}`} x={NEO[i] === 'start' ? x(s.tu) + 3 : NEO[i] === 'end' ? x(s.den) - 3 : (x(s.tu) + x(s.den)) / 2} y={NEO[i] === 'tren' ? z(s.bo) - 7 : s.bo > 0 ? z(0) + 17 : z(0) - 7} g={NEO[i] === 'tren' ? 'middle' : NEO[i]}>{signed(s.bo, 1)}</Chu></g>)}
          <Chu x={0} y={H - 4}>{NHAN.bo}</Chu>
          <Chu c="to up" x={W} y={H - 4} g="end" o={k.ket}>{signed(LO_MUON)}</Chu>
        </>
      )}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
