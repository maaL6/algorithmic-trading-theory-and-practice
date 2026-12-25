import { Chu, Duong, Luoi, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num, signed } from '../../core/format.js';
import { GIAY, HO, khung, LAI, NGOAI, SO, SUT, TE, TRONG } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 330, diem = (g) => g.duong.map((v, i) => [i + 1, v]), D = [diem(TRONG), diem(NGOAI)];
function Ngay({ k, W }) {
  const x = thang(1.5, SO + 0.5, 0, W), b = W / (SO - 1), M = 4.2, cao = 27; // cùng một thước đo cho cả hai hàng
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.tungNgay}</Chu>
      {[TRONG, NGOAI].map((g, h) => {
        const o = h ? 210 : 78, u = cao, te = TE[h], px = x(te.ngay), py = o - te.v * u, trai = px > W * 0.6;
        return (
          <g key={h}>
            <Chu x={W} y={o - (h ? 3.5 * u + 5 : u + 12)} g="end">{h ? NHAN.ngoai : NHAN.trong}</Chu>
            <line class="grid" x1={0} x2={W} y1={o} y2={o} />
            {g.lai.map((v, i) => { const n = i + 2; return n <= k.cot && v !== 0 && <rect key={n} class={v > 0 ? 'up' : 'down'} x={x(n) - b / 2 + 0.5} width={Math.max(1.5, b - 1)} y={v > 0 ? o - v * u : o} height={Math.abs(v) * u} style={k.te > 0 && n !== te.ngay ? { opacity: 1 - 0.5 * k.te } : undefined} />; })}
            <Chu c="to down" x={px + (trai ? -10 : 10)} y={h ? Math.min(H - 6, py) : py + 20} g={trai ? 'end' : 'start'} o={k.te}>{NHAN.trieu(signed(te.v, 1))}</Chu>
          </g>
        );
      })}
    </>
  );
}
function ve(t, W) {
  const k = khung(t);
  if (k.i === 2) return <Ngay k={k} W={W} />;
  const l = 38, x = thang(1, SO, l, W - 60), y = thang(-7, 14, H - 30, 48), dau = [LAI[0], LAI[1]].map((v) => v * k.dich);
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.truc}</Chu>
      <Luoi y={y} vach={[-5, 0, 5, 10]} l={l} W={W} fmt={(v) => (v ? signed(v) : '0')} />
      <Chu x={l} y={H - 6}>{NHAN.ngay(1)}</Chu><Chu x={x(SO)} y={H - 6} g="middle">{NHAN.ngay(SO)}</Chu>
      {k.i === 0 && <><rect class="o" x={x(1)} width={x(SO) - x(1) - 16} y={y(12.4)} height={y(-6.5) - y(12.4)} /><Chu c="dam" x={(x(1) + x(SO) - 16) / 2} y={y(3) + 5} g="middle">{NHAN.chuaXem}</Chu></>}
      {k.i === 1 && k.ho > 0 && <g style={{ opacity: k.ho }}><rect class="down" x={x(HO.tu)} width={x(HO.den) - x(HO.tu)} y={y(NGOAI.duong[HO.tu - 1])} height={y(NGOAI.duong[HO.den - 1]) - y(NGOAI.duong[HO.tu - 1])} style={{ opacity: 0.45 }} /></g>}
      {k.i === 1 && <><Duong ds={D[0]} x={x} y={y} den={k.den} c="dash" /><Duong ds={D[1]} x={x} y={y} den={k.den} dau={k.den < SO} /></>}
      {k.ho > 0 && <><Chu c="to down" x={x(HO.den) + 10} y={y(NGOAI.duong[HO.den - 1]) + 6} o={k.ho}>{signed(-SUT[1], 1)}</Chu></>}
      {/* Hai điểm cuối gần như trùng nhau: in-sample là vòng rỗng, out-of-sample là chấm đặc. */}
      <circle cx={x(SO)} cy={y(dau[0])} r="10" class="net" /><circle class="dot" cx={x(SO)} cy={y(dau[1])} r="6" />
      <Chu c="dam" x={W} y={y(LAI[0]) - 18} g="end" o={k.dich === 1 ? 1 : 0}>{NHAN.hai(signed(LAI[0], 1), signed(LAI[1], 1))}</Chu>
      {k.i === 1 && <g><line class="line dash" x1={l + 8} x2={l + 34} y1={y(12.6)} y2={y(12.6)} /><Chu x={l + 42} y={y(12.6) + 5}>{NHAN.trong}</Chu><line class="line" x1={l + 8} x2={l + 34} y1={y(12.6) + 20} y2={y(12.6) + 20} /><Chu x={l + 42} y={y(12.6) + 25}>{NHAN.ngoai}</Chu></g>}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
