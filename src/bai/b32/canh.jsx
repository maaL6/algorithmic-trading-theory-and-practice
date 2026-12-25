import { Chu, Duong, Luoi, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { giua } from '../../core/nhip.js';
import { num, signedPct } from '../../core/format.js';
import { PHIEN } from './mo-phong.js';
import { DAY_LUC, GIAY, khung, LAI_THAT, MOI_DAU, RA, TANG, THU_TU, VAO } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 330, diem = (d) => d.map((v, i) => [i, v]);
// Một phút: nền xám, đường giá, rồi chấm trắng lùi từ cuối phút về đáy (hoặc đỉnh), tức là đi ngược thời gian.
function Phut({ ds, tu, den, lui, x, y, ten }) {
  const cuoi = ds[ds.length - 1], kia = ds.find((p) => p[0] === tu + DAY_LUC);
  return (
    <>
      <rect class="o" x={x(tu)} width={x(tu + 1) - x(tu)} y={34} height={208} />
      <Chu x={x(tu + 0.5)} y={262} g="middle">{ten}</Chu>
      {den > 0 && <Duong ds={ds} x={x} y={y} den={tu + den} dau={lui === 0} />}
      {lui > 0 && <><circle class="dot dash" cx={x(cuoi[0])} cy={y(cuoi[1])} r="5" /><circle class="dot" cx={x(giua(cuoi[0], kia[0], lui))} cy={y(giua(cuoi[1], kia[1], lui))} r="7" /></>}
    </>
  );
}
function MotVong({ k, W }) {
  const x = thang(0, 3, 2, W - 8), y = thang(-1.45, LAI_THAT + 1.45, 242, 34), day = -MOI_DAU, dinh = LAI_THAT + MOI_DAU;
  const Do = ({ tu, a, b, g }) => <><line class="net" x1={x(tu)} x2={x(tu)} y1={y(a)} y2={y(b)} /><Chu c="dam" x={x(tu) + (g === 'end' ? -7 : 7)} y={(y(a) + y(b)) / 2 + 5} g={g}>{NHAN.diem(num(MOI_DAU, 2))}</Chu></>;
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.motVong}</Chu>
      <Phut ds={VAO} tu={0} den={k.vao} lui={k.luiVao} x={x} y={y} ten={NHAN.phutVao} />
      <Phut ds={RA} tu={2} den={k.ra} lui={k.luiRa} x={x} y={y} ten={NHAN.phutRa} />
      {k.luiVao === 1 && <><Do tu={1.06} a={day} b={0} /><Chu c="dam" x={x(DAY_LUC)} y={y(day) + 24} g="middle">{NHAN.muaDay}</Chu></>}
      {k.luiRa === 1 && <><Do tu={1.94} a={LAI_THAT} b={dinh} g="end" /><Chu c="dam" x={x(2 + DAY_LUC)} y={y(dinh) - 14} g="middle">{NHAN.banDinh}</Chu></>}
      <Chu x={0} y={H - 34} o={k.so}>{NHAN.moiVong}</Chu><Chu c="to" x={W} y={H - 32} g="end" o={k.so}>{NHAN.anGian}</Chu>
      <Chu x={0} y={H - 6} o={k.so}>{NHAN.caNam}</Chu><Chu c="to up" x={W} y={H - 4} g="end" o={k.so}>{NHAN.laiAo}</Chu>
    </>
  );
}
function ve(t, W) {
  const k = khung(t);
  if (k.i === 1) return <MotVong k={k} W={W} />;
  const l = 38, x = thang(0, PHIEN, l, W - 8), y = thang(0, 250, 214, 44), hang = (j) => 246 + j * 25;
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.taiKhoan}</Chu>
      <Luoi y={y} vach={[0, 100, 200]} l={l} W={W} fmt={(v) => num(v)} />
      <line class="ref" x1={l} x2={W} y1={y(100)} y2={y(100)} />
      {k.i === 2 && TANG.slice(0, 4).map((s, j) => (j === 0 || k.bo[j - 1] === 1) && <Duong key={j} ds={diem(s.duong)} x={x} y={y} c="ghost" />)}
      <Duong ds={diem(k.duong)} x={x} y={y} den={k.den} dau />
      {k.den === PHIEN && <Chu c={`to ${k.nam > 0 ? 'up' : 'down'}`} x={W} y={20} g="end">{signedPct(k.nam)}</Chu>}
      {k.i === 0 && NHAN.daTru.map((d, j) => <Chu key={j} x={0} y={hang(j)} o={k.den === PHIEN ? 1 : 0}>{`✓ ${d}`}</Chu>)}
      {k.i === 2 && THU_TU.map((id, j) => k.bo[j] > 0 && <g key={id}><Chu c="dam" x={0} y={hang(j)}>{`✕ ${NHAN.loi[id]}`}</Chu>{k.bo[j] === 1 && <Chu c="dam down" x={W} y={hang(j)} g="end">{signedPct(TANG[j + 1].nam)}</Chu>}</g>)}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
