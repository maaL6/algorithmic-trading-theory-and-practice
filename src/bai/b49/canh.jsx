import { Chu, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { giua } from '../../core/nhip.js';
import { num, signedPct } from '../../core/format.js';
import { BIEN, DEM, LECH, SO_XAO } from './mo-phong.js';
import { GIA, GIAY, khung, kqXao, LAN, LOAI, N, PHIEN, R } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 320, mau = (v) => (v > 0 ? 'up' : 'down');
const nho = new Map(); // nét của 100 mã chỉ đổi theo bề rộng khung
function Tram({ k, W }) {
  const l = 48, phai = W - 4, y = thang(62, 144, H - 12, 62), rong = phai - l;
  if (!nho.has(W)) { if (nho.size > 3) nho.clear(); nho.set(W, GIA.map((g) => g.map((v, i) => `${i ? 'L' : 'M'}${((i / PHIEN) * rong).toFixed(1)} ${y(v).toFixed(1)}`).join(''))); }
  const d = nho.get(W), f = (v) => 100 * (1 + v);
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.tram(GIA.length, num(PHIEN * k.den))}</Chu>
      <Chu c="to up" x={0} y={46} o={k.mau}>{NHAN.tang(DEM.up)}</Chu><Chu c="to down" x={W} y={46} g="end" o={k.mau}>{NHAN.giam(DEM.down)}</Chu>
      {[LECH, 0, -LECH].map((v) => <g key={v}><line class={v ? 'grid' : 'ref'} x1={l} x2={W} y1={y(f(v))} y2={y(f(v))} /><Chu x={l - 8} y={y(f(v)) + 5} g="end">{v ? signedPct(v) : '0'}</Chu></g>)}
      <svg x={l} y={0} width={Math.max(0.01, rong * k.den + 2)} height={H}>
        {[0, 1].map((lop) => d.map((s, i) => !!LOAI[i] === !!lop && <path key={i} class={`line ${k.mau > 0 && LOAI[i] ? LOAI[i] : 'ghost'}`} style={{ strokeWidth: k.mau > 0 && LOAI[i] ? 1.5 : 1, opacity: k.mau > 0 && !LOAI[i] ? 0.5 : 0.85 }} d={s} />))}
      </svg>
    </>
  );
}
// Mỗi thanh là một phiên của giá thật. Xáo thì thanh trượt sang chỗ mới, và luật giữ những phiên khác đi.
function Xao({ k, W }) {
  const a = LAN[k.tu], b = LAN[k.tu + 1], p = k.p, dang = p > 0 && p < 1, L = p === 1 ? b : a, w = W / N, x = (i) => (i + 0.5) * w;
  const y = thang(70, 142, 168, 62), o = 236, u = 46 / BIEN, gia = a.gia.map((v, i) => giua(v, b.gia[i], p));
  return (
    <>
      <Chu c="dam" x={0} y={18}>{p === 0 && !k.tu ? NHAN.that : p === 1 || dang ? NHAN.lan(k.tu + 1) : NHAN.lan(k.tu)}</Chu>
      {!dang && <Chu c={`to ${mau(L.lai)}`} x={W} y={20} g="end">{NHAN.luat(signedPct(L.lai, 1))}</Chu>}
      <line class="ref" x1={0} x2={W} y1={y(100)} y2={y(100)} />
      <path class="line" d={gia.map((v, i) => `${i ? 'L' : 'M'}${(i * w).toFixed(1)} ${y(v).toFixed(1)}`).join('')} />
      <line class="grid" x1={0} x2={W} y1={o} y2={o} />
      {R.map((v, j) => { const giu = L.giu[L.cho[j]], h = Math.max(1, Math.abs(v) * u); return <rect key={j} class={mau(v)} x={x(giua(a.cho[j], b.cho[j], p)) - w / 2 + 0.5} width={Math.max(2, w - 1)} y={v > 0 ? o - h : o} height={h} style={{ opacity: dang ? 0.6 : giu ? 1 : 0.28 }} />; })}
      <Chu x={0} y={H - 8}>{NHAN.giu}</Chu>
    </>
  );
}
function Dem({ k, W }) {
  const q = kqXao(), n = q.cot.length, w = W / n, cao = Math.max(...q.cot.map((c) => c.n)), y = thang(0, cao, H - 30, 92), x = thang(q.cot[0].tu, q.cot[0].tu + n * (q.cot[1].tu - q.cot[0].tu), 0, W), xt = x(q.that), lon = k.xao === 1;
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.daXao(num(SO_XAO * k.xao))}</Chu>
      {lon && <><Chu c="to" x={W} y={44} g="end">{NHAN.hon(num(q.hon))}</Chu><Chu x={W} y={64} g="end">{NHAN.bangHoacHon}</Chu></>}
      {q.cot.map((c, i) => <rect key={c.k} class={c.k >= 0 ? 'trang' : 'xam2'} x={i * w + 0.5} width={Math.max(1, w - 1)} y={y(c.n * k.xao)} height={H - 30 - y(c.n * k.xao)} />)}
      <line class="ref" x1={xt} x2={xt} y1={54} y2={H - 30} /><Chu c="tc" x={xt - 8} y={64} g="end">{NHAN.giaThat(signedPct(q.that, 1))}</Chu>
      {[-0.2, 0, 0.2].map((v) => <Chu key={v} x={x(v)} y={H - 9} g="middle">{v ? signedPct(v) : '0'}</Chu>)}
    </>
  );
}
const ve = (t, W) => { const k = khung(t), C = [Tram, Xao, Dem][k.i]; return <C k={k} W={W} />; };
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
