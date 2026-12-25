import { Chu, Duong, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num, signedPct } from '../../core/format.js';
import { CAO, DUONG, GIAY, khung, KHOE, KY, LO, MEP, NHAT, THAP, TOP } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 330, tren = 62, day = H - 44, PHAN = [0, 0.33, 0.67, 1], p0 = (v) => signedPct(v), mau = (v) => (v > 0 ? 'up' : 'down');
const nho = new Map(); // nét của 300 đường không đổi khi cảnh chạy, chỉ đổi theo bề rộng khung
function net(W, x, y) {
  if (!nho.has(W)) { if (nho.size > 3) nho.clear(); nho.set(W, DUONG.map((ds) => ds.filter((p) => p[0] <= MEP[1]).map(([a, b], i) => `${i ? 'L' : 'M'}${x(a).toFixed(1)} ${y(b).toFixed(1)}`).join(''))); }
  return nho.get(W);
}
function ve(t, W) {
  const k = khung(t), y = thang(THAP, CAO + 0.03, day, tren), mep = PHAN.map((p) => 1 + p * (W - 8));
  const x = (v) => { const i = v <= MEP[1] ? 0 : v <= MEP[2] ? 1 : 2; return thang(MEP[i], MEP[i + 1], mep[i], mep[i + 1])(v); }; // mỗi đoạn một tỷ lệ, để đoạn ngắn vẫn đủ chỗ ghi tên
  const giua = (i) => (mep[i] + mep[i + 1]) / 2, d = net(W, x, y), chinh = k.i === 2 ? KHOE : NHAT;
  const so = k.i === 0 ? [KY[k.nhat].trong] : k.i === 1 ? [NHAT.trong, k.den === MEP[2] ? NHAT.kin : null] : [KHOE.trong, KHOE.kin, k.den === MEP[3] ? KHOE.sau : null];
  return (
    <>
      <Chu c="dam" x={0} y={18}>{k.i === 0 ? NHAN.thu(num(k.thu)) : k.i === 1 ? NHAN.nhat : NHAN.khoe}</Chu>
      <Chu x={W} y={18} g="end">{NHAN.nam}</Chu>
      {so.map((v, i) => typeof v === 'number' && <Chu key={i} c={`to ${mau(v)}`} x={giua(i)} y={48} g="middle">{p0(v)}</Chu>)}
      {NHAN.doan.map((c, i) => <Chu key={i} c={i === k.i ? 'dam nho' : 'nho'} x={giua(i)} y={H - 20} g="middle">{c}</Chu>)}
      {[1, 2].map((i) => <line key={i} class="mark" x1={mep[i]} x2={mep[i]} y1={tren - 26} y2={H - 14} />)}
      <line class="ref" x1={mep[0]} x2={mep[3]} y1={y(0)} y2={y(0)} />
      {d.slice(0, k.thu).map((s, j) => <path key={j} class="net mo" style={{ strokeWidth: 1, opacity: k.i ? 0.18 : 0.5 }} d={s} />)}
      {k.i > 0 && TOP.map((j) => <g key={j} style={{ opacity: k.i === 2 ? 0.45 : 0.9 }}><Duong ds={DUONG[j]} x={x} y={y} den={Math.min(k.den, MEP[2])} c="ghost" /></g>)}
      {k.i === 2 && <g style={{ opacity: 0.55 }}><Duong ds={DUONG[NHAT.j]} x={x} y={y} den={MEP[2]} c="dash" /></g>}
      <g style={{ opacity: k.i === 2 ? k.chon : 1 }}><Duong ds={DUONG[k.i === 0 ? k.nhat : chinh.j]} x={x} y={y} den={k.den} dau /></g>
      {k.i === 1 && k.den === MEP[2] && <Chu x={mep[2] + 8} y={y(0) + 24}>{NHAN.lo[0](LO, TOP.length)}</Chu>}
      {k.i === 1 && k.den === MEP[2] && <Chu x={mep[2] + 8} y={y(0) + 43}>{NHAN.lo[1]}</Chu>}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
