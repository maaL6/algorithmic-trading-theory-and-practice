import { Chu, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num, pct } from '../../core/format.js';
import { A, B, dem, GIAY, GIONG_A, khung, SO, XU } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 310, tren = 52, day = H - 48;
function ve(t, W) {
  const k = khung(t), l = 46, phai = W - 12 - 60 * k.z, L = Math.log, xl = thang(L(k.x0), L(B.n), l, phai), x = (n) => xl(L(n)), y = thang(k.y[0], k.y[1], day, tren);
  const d = (ds) => ds.map(([a, b], i) => `${i ? 'L' : 'M'}${(x(a) - l).toFixed(1)} ${(y(b) - tren).toFixed(1)}`).join('');
  const trong = (v, a, b) => v >= a - 1e-9 && v <= b + 1e-9, a = [x(A.n), y(A.thang / A.n)], b = [x(B.n), y(B.thang / B.n)];
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.truc}</Chu>
      <Chu x={W} y={18} g="end">{NHAN.sau(num(k.n))}</Chu>
      {(k.z < 0.5 ? [0, 0.5, 1] : [0.45, 0.5, 0.55]).filter((v) => trong(v, ...k.y)).map((v) => <g key={v}><line class={v === 0.5 ? 'ref' : 'grid'} x1={l} x2={W} y1={y(v)} y2={y(v)} /><Chu x={l - 8} y={y(v) + 5} g="end">{pct(v)}</Chu></g>)}
      {[1, 10, 100, 500, 1000].filter((v) => (k.z < 0.5 ? v !== 500 : v >= 500) && trong(v, k.x0, B.n)).map((v) => <Chu key={v} x={x(v)} y={day + 20} g={v === B.n ? 'end' : v === 1 ? 'start' : 'middle'}>{num(v)}</Chu>)}
      <Chu x={W} y={H - 6} g="end">{NHAN.soLenh}</Chu>
      {/* Khung svg con cắt phần chưa tung tới và phần nằm ngoài khung nhìn. */}
      <svg x={l} y={tren - 1} width={Math.max(0, x(k.n) - l)} height={day - tren + 2}>
        {[false, true].map((m) => XU.map((ds, j) => GIONG_A[j] === m && <path key={j} class={m && k.a > 0 && k.i < 2 ? 'net' : 'net mo'} style={m && k.a > 0 && k.i < 2 ? undefined : { strokeWidth: 1, opacity: 0.6 }} d={d(ds)} />))}
      </svg>
      {k.z < 0.3 && k.a > 0 && <g style={{ opacity: k.a }}><circle class="dot" cx={a[0]} cy={a[1]} r="7" /><Chu c="to" x={a[0] + 12} y={a[1] - 9}>{NHAN.a(pct(A.thang / A.n))}</Chu></g>}
      {k.i === 0 && <Chu c="dam" x={a[0] + 12} y={a[1] + 14} o={k.a}>{NHAN.bang(dem(GIONG_A), SO)}</Chu>}
      {k.b > 0 && <g style={{ opacity: k.b }}><circle class="dot" cx={b[0]} cy={b[1]} r="7" /><Chu c="to" x={W} y={b[1] + 7} g="end">{NHAN.b(pct(B.thang / B.n))}</Chu></g>}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
