import { Chu, Duong, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num, pct, signed } from '../../core/format.js';
import { DOI, TUAN } from './mo-phong.js';
import { BAO, CUM, GIAY, khung, lai, MAY } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 356, DAY = 204, O = 4.8;
function ve(t, W) {
  const k = khung(t), l = 26, x = thang(0, TUAN, l, W - 6), y = thang(0, 8, 318, 250), c = x(1) - x(0), xk = x(BAO - 2) + 0.5;
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.khop}</Chu>
      {k.du >= 2 && <Chu c="to" x={W} y={20} g="end">{pct(k.hai)}</Chu>}
      <Chu x={0} y={38}>{NHAN.chuGiai}</Chu>
      {MAY.map((m, i) => Array.from({ length: k.o[i][0] }, (_, j) => <rect key={`${i}-${j}`} class={j < k.o[i][1] ? 'trang' : 'xam'} x={x(i) + 3} width={c - 6} y={DAY - (j + 1) * O} height={O - 1.2} />))}
      {k.bao && <><rect class="khung" x={xk} width={c * 2 - 1} y={DAY - 27 * O} height={27 * O + 5} /><Chu c="dam" x={xk + c} y={DAY - 27 * O - 7} g="middle">{NHAN.bao}</Chu></>}
      <Chu c="dam" x={0} y={234}>{NHAN.lai}</Chu>
      {k.du > 0 && <Chu c={`to ${lai(k.du) > 0 ? 'up' : 'down'}`} x={W} y={236} g="end">{signed(lai(k.du), 1)}</Chu>}
      <line class="ref" x1={l} x2={W} y1={y(0)} y2={y(0)} /><Chu x={l - 8} y={y(0) + 5} g="end">0</Chu>
      <Duong ds={CUM} x={x} y={y} den={k.tuan} dau />
      {k.i > 0 && <line class="mark" x1={x(DOI - 1)} x2={x(DOI - 1)} y1={244} y2={H - 18} />}
      {MAY.map((m) => <Chu key={m.t} c="nho" x={x(m.t - 0.5)} y={H - 3} g="middle">{m.t}</Chu>)}
      <Chu c="nho" x={0} y={H - 3}>{NHAN.tuan}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
