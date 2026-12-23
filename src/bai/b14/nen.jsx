// Biểu đồ nến nhỏ, dùng chung cho bài 14, 15 và 16.
import { useState } from 'preact/hooks';
import { useWidth } from '../../core/app.jsx';
import { num } from '../../core/format.js';
import CHU from './chu.js';
import './b14.css';

// nen: [[mở, cao, thấp, đóng]], ngay: ['28/3'], den: chỉ số nến cuối được hiện. muc: [{ v, ten, kieu: 'tc' | 'trang' | 'cham' }]
// dau: [{ t, v, mua }] là chỗ khớp lệnh. che: chữ ghi ở phần chưa mở.
export function BieuDoNen({ nen, ngay, den = nen.length - 1, muc = [], dau = [], y, vach, che, cao = 270, label }) {
  const [ref, w] = useWidth();
  const [at, setAt] = useState(null);
  const m = { l: 58, r: 10, t: 12, b: 26 }, W = Math.max(w, 240), iw = W - m.l - m.r, ih = cao - m.t - m.b, b = iw / nen.length;
  const sx = (t) => m.l + (t + 0.5) * b, sy = (v) => m.t + ((y.max - v) / (y.max - y.min)) * ih;
  const t = at === null ? den : Math.min(at, den), [o, h, l, c] = nen[t];
  const chon = (e) => { const r = e.currentTarget.getBoundingClientRect(); setAt(Math.max(0, Math.min(den, Math.floor((e.clientX - r.left - m.l) / b)))); };
  const phim = (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); setAt(Math.max(0, Math.min(den, t + d))); } };
  return (
    <div class="b14-nen" ref={ref}>
      <p class="b14-doc">{CHU.phien(CHU.ngay(ngay[t]))}: {CHU.mo} {num(o)}, {CHU.cao} {num(h)}, {CHU.thap} {num(l)}, {CHU.dong} <b class={c > o ? 'up' : c < o ? 'down' : 'tc'}>{num(c)}</b></p>
      {w > 0 && (
        <svg width={W} height={cao} role="img" aria-label={label} tabindex={0} onPointerMove={chon} onPointerDown={chon} onPointerLeave={(e) => { if (e.pointerType === 'mouse') setAt(null); }} onBlur={() => setAt(null)} onKeyDown={phim}>
          {y.ticks.map((v) => <g key={v}><line class="grid" x1={m.l} x2={m.l + iw} y1={sy(v)} y2={sy(v)} /><text class="tick" x={m.l - 8} y={sy(v) + 4} text-anchor="end">{num(v)}</text></g>)}
          {vach.map((v) => <text key={v.t} class="tick" x={sx(v.t)} y={cao - 6} text-anchor="middle">{v.ten}</text>)}
          {den < nen.length - 1 && <><rect class="b14-che" x={sx(den) + b / 2} y={m.t} width={m.l + iw - sx(den) - b / 2} height={ih} />
            {che && nen.length - den > 18 && <text class="tick" x={(sx(den) + m.l + iw) / 2} y={m.t + ih / 2} text-anchor="middle">{che}</text>}</>}
          {nen.slice(0, den + 1).map(([mo, ca, th, do_], i) => {
            const len = do_ >= mo, tren = sy(Math.max(mo, do_)), rong = Math.max(2, b * 0.66);
            return <g key={i} class={len ? 'b14-len' : 'b14-xuong'}><line x1={sx(i)} x2={sx(i)} y1={sy(ca)} y2={sy(th)} /><rect x={sx(i) - rong / 2} width={rong} y={tren} height={Math.max(1.5, sy(Math.min(mo, do_)) - tren)} /></g>;
          })}
          {muc.map((k) => <line key={k.ten} class={`b14-muc ${k.kieu}`} x1={m.l} x2={m.l + iw} y1={sy(k.v)} y2={sy(k.v)} />)}
          {dau.map((d) => <g key={`${d.t}${d.mua}`} class="b14-dau"><path d={d.mua ? `M${sx(d.t)} ${sy(d.v) + 5}l7 13h-14z` : `M${sx(d.t)} ${sy(d.v) - 5}l7 -13h-14z`} /></g>)}
          {at !== null && <line class="cross" x1={sx(t)} x2={sx(t)} y1={m.t} y2={m.t + ih} />}
        </svg>
      )}
    </div>
  );
}
