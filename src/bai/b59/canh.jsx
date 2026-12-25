import { Chu, Cot, Duong, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num, signed } from '../../core/format.js';
import { DUONG, ROI } from './mo-phong.js';
import { DAY, GIAY, khung, NGUONG, THAC } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 310;
function ve(t, W) {
  const k = khung(t);
  if (k.i === 2) {
    const n = THAC.length, buoc = W / n, y = thang(1050, -200, 56, H - 74), w = Math.min(84, buoc - 12);
    return (
      <>
        <Chu c="dam" x={0} y={18}>{NHAN.truc}</Chu>
        <line class="ref" x1={0} x2={W} y1={y(0)} y2={y(0)} />
        {THAC.map((c, i) => { const v = c.den - c.tu, p = k.cot[i], x = buoc * (i + 0.5), cuoi = c.tu + v * p; return p > 0 && (
          <g key={c.id}>
            <Cot x={x} w={w} y={y} a={c.tu} b={cuoi} c={i === 0 || i === n - 1 ? (v > 0 ? 'up' : 'down') : 'xam2'} />
            {p === 1 && <Chu c={`dam ${i === 0 || i === n - 1 ? (v > 0 ? 'up' : 'down') : ''}`} x={x} y={i === n - 1 ? y(0) - 10 : y(Math.max(c.tu, c.den)) - 8} g="middle">{signed(v)}</Chu>}
            {NHAN.cot[c.id].map((d, j) => <Chu key={j} c="nho" x={x} y={H - 24 + j * 17} g="middle">{d}</Chu>)}
          </g>); })}
      </>
    );
  }
  const x = thang(0, DUONG.length - 1, 0, W), y = thang(k.tam, -k.tam, 40, H - 30), toi = NGUONG <= k.tam;
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.duong}</Chu>
      <Chu x={W} y={18} g="end">{NHAN.khung(num(k.tam))}</Chu>
      <line class="grid" x1={0} x2={W} y1={y(0)} y2={y(0)} />
      {toi && [NGUONG, -NGUONG].map((v) => <g key={v}><line class="ref" x1={0} x2={W} y1={y(v)} y2={y(v)} /><Chu c="tc" x={0} y={v > 0 ? y(v) + 18 : y(v) - 8}>{NHAN.nguong(signed(v))}</Chu></g>)}
      <Duong ds={DUONG} x={x} y={y} den={k.den} />
      {k.den >= ROI && <><circle class="dot down" cx={x(ROI)} cy={y(DAY)} r="6" /><Chu c="dam down" x={x(ROI)} y={y(DAY) + 24} g="middle">{NHAN.ty(signed(DAY, 1))}</Chu></>}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
