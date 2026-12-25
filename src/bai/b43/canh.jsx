import { Chu, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num, pct } from '../../core/format.js';
import { donBay, HO_SO, RF, TEN } from './mo-phong.js';
import { BC, GIAY, HANG, khung, NGUOI, SHARPE } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 312;
function Nguoi({ k, W }) {
  const c0 = Math.ceil(Math.sqrt((NGUOI * W) / (H - 100))), du = (n) => (n - (NGUOI % n)) % n, c = [0, 1, 2, 3, 4].map((i) => c0 + i).sort((a, b) => du(a) - du(b))[0], r = Math.ceil(NGUOI / c), o = (W + 2) / c, h = HO_SO[k.nhu], rong = Math.max(2, o - 2.5);
  return (
    <>
      {!k.doi && <Chu c="to" x={0} y={24}>{NHAN.nguoi(num(k.sang))}</Chu>}
      <Chu x={0} y={48}>{NHAN.nhu(num(h.thang), num(h.lenh), k.nhu)}</Chu>
      {HANG.map((v, i) => <rect key={i} class={v < k.sang ? 'trang' : 'o'} x={(i % c) * o} width={rong} y={68 + Math.floor(i / c) * o} height={rong} />)}
      <Chu x={0} y={Math.min(H - 4, 68 + r * o + 20)}>{NHAN.motO}</Chu>
    </>
  );
}
function ve(t, W) {
  const k = khung(t);
  if (k.i === 2) return <Nguoi k={k} W={W} />;
  const l = 44, x = thang(0, 0.62, l, W - 6), y = thang(0, 0.7, H - 48, 34), b = donBay('B', k.L), v = (s) => s * k.ra;
  // A và B trùng nhau khi chỉ nhìn mức lãi, nên tên của B chỉ hiện riêng khi hai chấm đã tách ra.
  const ten = { A: [12, 18], B: [-10, -12], C: [0, -15], D: [-12, -10] };
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.lai}</Chu>
      {[0, 0.2, 0.4, 0.6].map((g) => <g key={g}><line class="grid" x1={l} x2={W} y1={y(g)} y2={y(g)} /><Chu x={l - 8} y={y(g) + 5} g="end">{pct(g)}</Chu>{k.ra > 0.5 && <Chu x={x(g)} y={H - 28} g={g ? 'middle' : 'start'}>{pct(g)}</Chu>}</g>)}
      <Chu x={W} y={H - 6} g="end">{NHAN.dao}</Chu>
      {k.tia > 0 && TEN.map((n) => { const h = HO_SO[n], p = k.tia; return <line key={n} class="net mo" style={{ strokeWidth: n === 'B' || n === 'D' ? 2 : 1.5, opacity: k.i && (n === 'A' || n === 'C') ? 0.4 : 0.9 }} x1={x(0)} y1={y(RF)} x2={x(h.sd * p)} y2={y(RF + (h.lai - RF) * p)} />; })}
      {k.i === 1 && <><line class="net" x1={x(HO_SO.B.sd)} y1={y(HO_SO.B.lai)} x2={x(b.sd)} y2={y(b.lai)} /><line class="mark" x1={x(BC.sd) + 12} x2={x(HO_SO.C.sd) - 8} y1={y(BC.lai)} y2={y(HO_SO.C.lai)} style={{ opacity: k.so }} /></>}
      {TEN.map((n) => { const h = HO_SO[n], [dx, dy] = ten[n], gop = k.ra < 0.35; return (
        <g key={n}>
          <circle class="dot" cx={x(v(h.sd))} cy={y(h.lai)} r="6.5" />
          {gop ? n !== 'B' && <Chu c="dam" x={x(v(h.sd)) + 14} y={y(h.lai) + 5}>{n === 'A' ? NHAN.haiHoSo : n}</Chu>
            : k.ra === 1 && <Chu c="dam" x={x(h.sd) + dx} y={y(h.lai) + dy} g={n === 'C' ? 'middle' : dx < 0 ? 'end' : 'start'}>{k.i === 0 && k.tia === 1 ? `${n} ${num(SHARPE[n], 2)}` : n}</Chu>}
        </g>); })}
      {k.i === 0 && <Chu x={x(0.62)} y={y(0.05)} g="end" o={k.tia}>{NHAN.doc}</Chu>}
      {k.i === 1 && <><circle class="net" cx={x(b.sd)} cy={y(b.lai)} r="12" /><Chu c="dam" x={W} y={y(0.08)} g="end">{NHAN.vay(num(k.L, 2))}</Chu><Chu x={W} y={y(0.08) + 20} g="end">{NHAN.bLai(pct(b.lai), pct(b.sd))}</Chu></>}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
