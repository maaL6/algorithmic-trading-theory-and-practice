import { Chu, Duong, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num } from '../../core/format.js';
import { HE, NAM } from './mo-phong.js';
import { GIA60, GIAY, khung, LENH, NAMS, TB60 } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 344, hang = (i) => 156 + i * 66; // hang: dòng tên của từng luật
const G = GIA60.concat(TB60).map((p) => p[1]), GN = NAMS.flatMap((n) => n.gia.map((p) => p[1])), VN = NAMS.flatMap((n) => n.luat.flatMap((l) => l.von.map((p) => p[1])));
function ve(t, W) {
  const k = khung(t);
  if (k.i === 0) {
    const x = thang(0, HE, 0, W), y = thang(Math.min(...G), Math.max(...G), 122, 34), w = W / HE;
    return (
      <>
        <Chu c="dam" x={0} y={18}>{NHAN.gia(HE)}</Chu><Chu c="tc" x={W} y={18} g="end">SMA</Chu>
        <Duong ds={TB60} x={x} y={y} den={k.phien} c="tc" /><Duong ds={GIA60} x={x} y={y} den={k.phien} dau={k.phien < HE - 1} />
        {LENH.map(({ id, pos }, i) => (
          <g key={id}>
            <Chu c="dam" x={0} y={hang(i)}>{NHAN.luat[id]}</Chu>
            {i === 0 && <Chu c="nho" x={W} y={hang(0)} g="end">{NHAN.chuGiai}</Chu>}
            {Array.from(pos, (p, j) => p !== 0 && j < k.phien && <rect key={j} class={p > 0 ? 'trang' : 'xam2'} x={x(j) + 0.4} width={w - 0.8} y={p > 0 ? hang(i) + 26 - 17 * p : hang(i) + 27} height={17 * Math.abs(p)} />)}
            <line class="grid" x1={0} x2={W} y1={hang(i) + 26.5} y2={hang(i) + 26.5} />
          </g>
        ))}
      </>
    );
  }
  const x = thang(0, NAM, 0, W - 6), y = thang(Math.min(...GN), Math.max(...GN), 124, 34), n = Math.round(k.phien);
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.nam[k.N.k]}</Chu><Chu x={W} y={18} g="end">{NHAN.phien(num(n))}</Chu>
      <Duong ds={k.N.gia} x={x} y={y} den={k.phien} dau={k.phien < NAM} />
      {k.N.luat.map((l, i) => {
        const v = l.von[Math.min(n, l.von.length - 1)][1], m = v > 100 ? 'up' : v < 100 ? 'down' : '', yy = thang(Math.min(...VN), Math.max(...VN), hang(i) + 48, hang(i) + 8);
        return <g key={l.id}><Chu c="dam" x={0} y={hang(i)}>{NHAN.luat[l.id]}</Chu><Chu c={`dam ${m}`} x={W} y={hang(i)} g="end">{NHAN.trieu(num(v))}</Chu><line class="ref" x1={0} x2={W} y1={yy(100)} y2={yy(100)} /><Duong ds={l.von} x={x} y={yy} den={k.phien} c={m} /></g>;
      })}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
