import { Chu, Duong, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { giua, ra } from '../../core/nhip.js';
import { num } from '../../core/format.js';
import { BINH, CAN, DUONG_DEM, DUONG_SAT, GIAY, khung, NHIEU, SO_LENH } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 320;
function Binh({ b, x, w, y, k }) {
  const cao = y(0) - y(CAN), nhan = k.lenh.filter((p) => p === 1).length, tuChoi = nhan > b.so;
  return (
    <g>
      <rect class="o" x={x} width={w} y={y(b.tien)} height={y(0) - y(b.tien)} />
      {k.lenh.map((p, j) => j < b.so && p > 0 && (
        <g key={j}><rect class="trang" x={x + 3} width={w - 6} y={giua(34, y(CAN * (j + 1)), ra(p)) + 2} height={cao - 4} />{p === 1 && <Chu c="toi" x={x + w / 2} y={y(CAN * (j + 0.5)) + 5} g="middle">{NHAN.hopDong}</Chu>}</g>
      ))}
      <rect class="khung" x={x} width={w} y={y(b.tien)} height={y(0) - y(b.tien)} />
      <Chu c="dam" x={x + w / 2} y={18} g="middle">{NHAN.nap(num(b.tien))}</Chu>
      {tuChoi && <Chu x={x + w / 2} y={y(b.tien) - 10} g="middle">{NHAN.thua(nhan - b.so)}</Chu>}
      <Chu c="dam down" x={x + w / 2} y={H - 10} g="middle" o={k.mat}>{NHAN.mat(num(b.mat, 1))}</Chu>
    </g>
  );
}
function ve(t, W) {
  const k = khung(t);
  if (k.i === 2) {
    const y = thang(0, NHIEU, H - 34, 62), w = Math.min(190, W / 2 - 16);
    return BINH.map((b, i) => <Binh key={b.tien} b={b} x={(W / 2) * (i + 0.5) - w / 2} w={w} y={y} k={k} />);
  }
  const x = thang(0, giua(3, SO_LENH, k.z), 6, W - 6), y = thang(giua(28.6, 28, k.z), giua(29.4, 36, k.z), H - 40, 44), [xc, yc] = DUONG_SAT.at(-1), dem = DUONG_DEM.at(-1);
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.soDu}</Chu>
      <line class="ref" x1={0} x2={W} y1={y(CAN)} y2={y(CAN)} />
      {(k.i === 0 || k.z > 0.6) && <Chu c="tc" x={k.i ? W : x(0)} y={y(CAN) + 20} g={k.i ? 'end' : 'start'}>{NHAN.can(num(CAN, 2))}</Chu>}
      <Duong ds={DUONG_SAT} x={x} y={y} den={k.sat} bac dau />
      {k.z === 0 && <Chu x={x(0) + 4} y={y(DUONG_SAT[0][1]) - 10}>{NHAN.bat(num(DUONG_SAT[0][1]))}</Chu>}
      {k.i === 0 && <Chu c="dam" x={x(xc) + 10} y={y(yc) + 6} o={k.tuChoi}>{`✕ ${NHAN.tuChoi}`}</Chu>}
      {k.z === 1 && <Chu x={x(0)} y={y(yc) + 22}>{NHAN.bat(num(DUONG_SAT[0][1]))}</Chu>}
      {k.dem >= 0 && k.z === 1 && <><Duong ds={DUONG_DEM} x={x} y={y} den={k.dem} bac dau /><Chu c="dam" x={x(0) + 4} y={y(DUONG_DEM[0][1]) - 8}>{NHAN.bat(num(DUONG_DEM[0][1]))}</Chu></>}
      {k.dem === dem[0] && <Chu c="dam" x={W} y={y(dem[1]) - 46} g="end">{NHAN.conDu(num(dem[1], 1))}</Chu>}
      <Chu x={0} y={H - 6}>{k.i ? NHAN.thuaHet(dem[0]) : NHAN.haiLenh}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
