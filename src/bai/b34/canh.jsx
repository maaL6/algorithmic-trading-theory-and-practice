import { Chu, taoCanh } from '../../ui/canh-ve.jsx';
import { num } from '../../core/format.js';
import { A, diem, N, O_DINH, oCua, TONG } from './mo-phong.js';
import { daToi, DEN, DOAN_LEO, DUNG, GIAY, khung, LEO, sang, THA, viTri } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const TRUC = [10, 15, 20, 30, 60, 100]; // các N ghi dưới bản đồ
const O = 26, H = 62 + O * A.length + 52, MOI = Array.from({ length: TONG }, (_, k) => k), lai = (k) => NHAN.lai(num(diem('lai', k), 2));
// Bản đồ nằm ngang: N chạy từ trái sang, α từ trên xuống. Càng sáng thì lãi càng cao, chấm nhỏ là ô chưa chạy.
function ve(t, W) {
  const k = khung(t), l = 30, w = (W - l) / N.length, x = (i) => l + (i + 0.5) * w, y = (j) => 62 + (j + 0.5) * O;
  const thay = (o) => (k.i === 0 ? k.hien.includes(o) : oCua(o)[0] < k.quet || LEO.mo.includes(o));
  const daChay = MOI.filter(thay).length, [pi, pj] = oCua(O_DINH), [di, dj] = oCua(DUNG);
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.dau[k.i]}</Chu>
      <Chu c="to" x={0} y={46}>{k.i === 0 ? lai(LEO.duong[k.chang]) : k.i === 1 ? (k.thay ? lai(O_DINH) : '') : k.kq ? NHAN.toi(num(THA.toi), num(TONG)) : ''}</Chu>
      <Chu x={W} y={18} g="end">{k.i < 2 ? NHAN.lan(num(daChay)) : NHAN.dinh(num(THA.dinh))}</Chu>
      {A.map((a, j) => <Chu key={a} x={l - 8} y={y(j) + 5} g="end">{num(a, a && a < 1 ? 1 : 0)}</Chu>)}
      {N.map((n, i) => TRUC.includes(n) && <Chu key={n} x={x(i)} y={H - 32} g={i === N.length - 1 ? 'end' : 'middle'}>{n}</Chu>)}
      {MOI.map((o) => { const [i, j] = oCua(o); return thay(o)
        ? <rect key={o} class="trang" x={x(i) - w / 2 + 0.5} width={w - 1} y={y(j) - O / 2 + 0.5} height={O - 1} style={{ opacity: (0.07 + 0.88 * sang(o) ** 1.6) * (k.i === 2 ? 0.5 : 1) }} />
        : <circle key={o} class="xam2" cx={x(i)} cy={y(j)} r="1.5" />; })}
      {k.i < 2 && ['b34-vien', ''].map((c) => <path key={c} class={`net ${c}`} style={{ strokeWidth: c ? 7 : 3 }} d={LEO.duong.slice(0, k.i ? 9 : k.chang + 1).map((o, n) => { const [i, j] = oCua(o); return `${n ? 'L' : 'M'}${x(i)} ${y(j)}`; }).join('') + (k.i ? '' : `L${x(k.nguoi[0])} ${y(k.nguoi[1])}`)} />)}
      {k.i < 2 && <circle class="dot" cx={x(k.i ? di : k.nguoi[0])} cy={y(k.i ? dj : k.nguoi[1])} r="8" />}
      {k.i === 0 && k.dung && <Chu c="mark-label dam" x={x(di) + 1.5 * w + 8} y={y(dj) + 5}>{NHAN.ket}</Chu>}
      {k.i > 0 && k.thay !== null && <rect class="khung" x={x(pi) - w / 2 - 3} width={w + 6} y={y(pj) - O / 2 - 3} height={O + 6} style={{ strokeWidth: 3 }} />}
      {k.i === 2 && MOI.map((o) => { if (DOAN_LEO[o].length - 1 <= k.di) return null; const [i, j] = viTri(o, k.di); return <circle key={o} class="dot" cx={x(i)} cy={y(j)} r="4" />; })}
      {k.i === 2 && [...DEN.keys()].map((o) => { const n = daToi(o, k.di), [i, j] = oCua(o); return <circle key={o} class={`dot ${o === O_DINH ? '' : 'dash'}`} cx={x(i)} cy={y(j)} r={Math.max(3.5, Math.sqrt(n) * 2.3)} />; })}
      <Chu x={0} y={H - 8}>{NHAN.truc}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
