// Mảnh vẽ dùng chung cho các cảnh giải thích, để mỗi bài chỉ còn phần riêng của nó.
import { Canh } from './canh.jsx';

// Đổi số của bài sang điểm ảnh: a ứng với c, b ứng với d.
export const thang = (a, b, c, d) => (v) => c + ((v - a) / (b - a)) * (d - c);

// Chữ trong hình. g: neo ('start', 'middle', 'end').
export const Chu = ({ x, y, c, g, o, children }) => (o === 0 ? null : <text class={c} x={x} y={y} text-anchor={g} style={o === undefined ? undefined : { opacity: o }}>{children}</text>);

// Đường nối các điểm [x, y], vẽ tới hoành độ den. dau: có chấm ở đầu đường.
export function Duong({ ds, x, y, den = Infinity, c = '', dau, bac }) {
  const cat = [];
  for (let i = 0; i < ds.length; i++) {
    if (ds[i][0] <= den) { if (bac && i) cat.push([ds[i][0], ds[i - 1][1]]); cat.push(ds[i]); continue; }
    if (i) { const [a, b] = ds[i - 1], [p, q] = ds[i]; if (den > a) cat.push([den, bac ? b : b + ((q - b) * (den - a)) / (p - a)]); }
    break;
  }
  if (!cat.length) return null;
  const [cx, cy] = cat[cat.length - 1];
  return (
    <>
      <path class={`line ${c}`} d={cat.map(([a, b], i) => `${i ? 'L' : 'M'}${x(a).toFixed(1)} ${y(b).toFixed(1)}`).join('')} />
      {dau && <circle class={`dot ${typeof dau === 'string' ? dau : ''}`} cx={x(cx)} cy={y(cy)} r="5" />}
    </>
  );
}

// Cột đứng từ mốc a tới b (đơn vị của bài), rộng w quanh giữa x.
export const Cot = ({ x, w, y, a = 0, b, c, o }) => <rect class={c} x={x - w / 2} width={w} y={Math.min(y(a), y(b))} height={Math.abs(y(a) - y(b))} style={o === undefined ? undefined : { opacity: o }} />;

// Lưới ngang có số ở lề trái.
export const Luoi = ({ y, vach, l, W, fmt }) => vach.map((v) => <g key={v}><line class="grid" x1={l} x2={W} y1={y(v)} y2={y(v)} />{fmt && <text x={l - 8} y={y(v) + 5} text-anchor="end">{fmt(v)}</text>}</g>);

// Ghép thành cảnh của một bài. chu: mảng câu, hoặc hàm nhận { guess, play } trả về mảng câu.
export const taoCanh = ({ ten, cao, giay, chu, ve }) => ({ guess, play, tu }) => {
  const p = { guess, play }, c = typeof chu === 'function' ? chu(p) : chu;
  return <Canh ten={ten} tu={tu} cao={cao} buoc={giay.map((s, i) => ({ s, chu: c[i] }))} ve={(t, W) => ve(t, W, p)} />;
};
