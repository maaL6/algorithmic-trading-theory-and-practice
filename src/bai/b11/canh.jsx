import { Chu, taoCanh } from '../../ui/canh-ve.jsx';
import { giua } from '../../core/nhip.js';
import { num, pct } from '../../core/format.js';
import { TUAN } from './mo-phong.js';
import { CACH, DO, GIAY, khung, LICH } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 316, COT = 25, SANG_Y = 172;
function ve(t, W) {
  const k = khung(t);
  if (k.i === 0) {
    const c = W / TUAN;
    return (
      <>
        <Chu c="dam" x={0} y={18}>{NHAN.lich(TUAN)}</Chu><Chu x={W} y={18} g="end">{NHAN.tuan(num(Math.ceil(k.tuan)))}</Chu>
        {CACH.map((n, h) => {
          const y = 74 + h * 116, dai = TUAN / n, xong = Math.floor(k.tuan / dai + 1e-9);
          return (
            <g key={n}>
              <Chu c="dam" x={0} y={y - 14}>{NHAN.xong(xong)}</Chu><Chu x={W} y={y - 14} g="end">{NHAN.tim(dai - 2)}</Chu>
              <rect class="o" x={0} width={W} y={y} height={48} />
              {LICH[h].map((o, w) => { const p = Math.min(1, k.tuan - w), hep = w % dai === dai - 1 ? 1.5 : 0; return p > 0 && <rect key={w} class={o.thu ? 'trang' : 'xam2'} x={w * c} width={Math.max(0, c * p - (p === 1 ? hep : 0)) + (hep ? 0 : 0.3)} y={y} height={48} />; })}
            </g>
          );
        })}
        <rect class="xam2" x={0} width={14} y={H - 32} height={14} /><Chu x={20} y={H - 20}>{NHAN.timHieu}</Chu><rect class="trang" x={W / 2} width={14} y={H - 32} height={14} /><Chu x={W / 2 + 20} y={H - 20}>{NHAN.backtest}</Chu>
      </>
    );
  }
  const { S } = k, c = W / COT, o = Math.min(11, c - 2.5), xa = (i) => (i % COT + 0.5) * c, ya = (i) => 46 + Math.floor(i / COT) * 14.5, hang = 15, d = Math.min(26, W / hang);
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.doVao(DO, S.tuan)}</Chu>
      {S.loai.map((l, i) => {
        const j = S.thu.indexOf(i), p = j < 0 ? 0 : k.roi, x = giua(xa(i), (j % hang + 0.5) * d, p), y = giua(ya(i), SANG_Y + 24 + Math.floor(j / hang) * 20, p), w = giua(o, 13, p);
        return <rect key={i} class={j < 0 ? (k.truot >= 1 ? 'o' : 'xam2') : k.lo && l === 'may' ? 'xam' : p > 0 ? 'trang' : 'xam2'} x={x - w / 2} y={y - w / 2} width={w} height={w} />;
      })}
      <line class="net" x1={0} x2={W} y1={SANG_Y} y2={SANG_Y} style={{ strokeDasharray: '9 6' }} />
      {k.roi === 1 && <Chu c="to" x={0} y={H - 46}>{NHAN.dat(S.dat)}</Chu>}
      {k.lo && <Chu c="dam" x={0} y={H - 22}>{NHAN.that(S.tot, S.may)}</Chu>}
      {k.lo && <Chu c="to" x={W} y={H - 46} g="end">{NHAN.phan(pct(S.that))}</Chu>}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
