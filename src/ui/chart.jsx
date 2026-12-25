import { useEffect, useId, useMemo, useRef, useState } from 'preact/hooks';
import { useWidth } from '../core/app.jsx';

const scale = (d0, d1, r0, r1, log) => {
  const f = log ? Math.log : (x) => x;
  const a = f(d0), b = f(d1);
  return (v) => r0 + ((f(v) - a) / (b - a)) * (r1 - r0);
};

function nearest(points, x) {
  let lo = 0, hi = points.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (points[m][0] < x) lo = m; else hi = m; }
  return Math.abs(points[lo][0] - x) <= Math.abs(points[hi][0] - x) ? points[lo] : points[hi];
}

// Điểm trên đường ở hoành độ x, nối thẳng giữa hai điểm có sẵn.
function toiDau(points, x) {
  const i = points.findIndex((p) => p[0] >= x);
  if (i < 1) return points[i < 0 ? points.length - 1 : 0];
  const [a, b] = points[i - 1], [c, d] = points[i];
  return [x, b + ((d - b) * (x - a)) / (c - a)];
}

// Biểu đồ đường trên bảng điện. series: [{ id, name, tone, points, width, ghost }]
// x, y: { min, max, log, ticks, fmt, label }. refs: các mức tham chiếu, vẽ vạch vàng;
// tên của vạch ghi trong chú thích của biểu đồ, vì đặt trên hình thì đè lên đường dữ liệu.
// Bỏ bớt nhãn trục x khi hẹp quá, giữ nhãn đầu và nhãn cuối. Ước chừng 7,5px mỗi ký tự.
function chonNhan(x, sx, phai) {
  const o = (t) => { const w = String(x.fmt(t)).length * 7.5, c = sx(t); return t === x.min ? [c, c + w] : c > phai - 24 ? [c - w, c] : [c - w / 2, c + w / 2]; };
  const cuoi = x.ticks[x.ticks.length - 1], giu = [];
  for (const t of x.ticks) {
    const [a, b] = o(t);
    if (giu.length && a < o(giu[giu.length - 1])[1] + 6) continue;
    if (t !== cuoi && b + 6 > o(cuoi)[0]) continue;
    giu.push(t);
  }
  if (giu[giu.length - 1] !== cuoi && x.ticks.length > 1) giu.push(cuoi);
  return giu;
}

// den: chỉ vẽ các đường chính tới hoành độ này, để đường chạy dần ra khi vừa bấm nút. Bỏ trống thì vẽ hết.
export function LineChart({ height = 260, series, x, y, refs = [], dots = [], marks = [], label, tipX, animateKey, den }) {
  const [ref, w] = useWidth();
  const [hover, setHover] = useState(null);
  const clip = useId(), svg = useRef(null);
  // Chạm trên điện thoại: nhấc ngón tay thì ô số vẫn ở lại, chạm ra ngoài mới tắt.
  useEffect(() => {
    if (hover === null) return;
    const away = (e) => { if (!svg.current?.contains(e.target)) setHover(null); };
    addEventListener('pointerdown', away);
    return () => removeEventListener('pointerdown', away);
  }, [hover === null]);
  const m = { l: 62, r: 16, t: 14, b: 40 };
  const W = Math.max(w, 240), iw = W - m.l - m.r, ih = height - m.t - m.b;
  const sx = scale(x.min, x.max, m.l, m.l + iw, x.log), sy = scale(y.min, y.max, m.t + ih, m.t, y.log);
  const paths = useMemo(() => series.map((s) => s.points.map(([a, b], i) => `${i ? 'L' : 'M'}${sx(a).toFixed(1)} ${sy(b).toFixed(1)}`).join('')),
    [series, W, height, x.min, x.max, y.min, y.max]);
  const live = series.filter((s) => !s.ghost && s.points.length);
  const main = live[0];

  const pick = (clientX, box) => {
    if (!main) return;
    const px = Math.min(Math.max(clientX - box.left, m.l), m.l + iw);
    const f = (px - m.l) / iw;
    const v = x.log ? Math.exp(Math.log(x.min) + f * (Math.log(x.max) - Math.log(x.min))) : x.min + f * (x.max - x.min);
    setHover(nearest(main.points, v)[0]);
  };
  const key = (e) => {
    if (!main || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    const n = main.points.length, step = Math.max(1, Math.round(n / 40));
    const i = hover === null ? n - 1 : main.points.findIndex((p) => p[0] === hover);
    setHover(main.points[Math.min(n - 1, Math.max(0, i + (e.key === 'ArrowRight' ? step : -step)))][0]);
  };
  const tips = hover === null ? [] : live.map((s) => ({ s, p: nearest(s.points, hover) }));
  const hx = hover === null ? 0 : sx(hover);

  return (
    <div class="chart" ref={ref}>
      {w > 0 && (
        <svg width={W} height={height} role="img" aria-label={label} tabindex={0} ref={svg}
          onPointerMove={(e) => pick(e.clientX, e.currentTarget.getBoundingClientRect())}
          onPointerDown={(e) => pick(e.clientX, e.currentTarget.getBoundingClientRect())}
          onPointerLeave={(e) => { if (e.pointerType === 'mouse') setHover(null); }} onBlur={() => setHover(null)} onKeyDown={key}>
          <defs><clipPath id={clip}><rect x={m.l} y={m.t - 2} width={iw + 6} height={ih + 4} /></clipPath>
            {den !== undefined && <clipPath id={`${clip}d`}><rect x={m.l} y={m.t - 2} width={Math.max(0, sx(den) - m.l)} height={ih + 4} /></clipPath>}</defs>
          {y.ticks.map((t) => (
            <g key={t}><line class="grid" x1={m.l} x2={m.l + iw} y1={sy(t)} y2={sy(t)} />
              <text class="tick" x={m.l - 8} y={sy(t) + 4} text-anchor="end">{y.fmt(t)}</text></g>
          ))}
          {chonNhan(x, sx, m.l + iw).map((t) => <text key={t} class="tick" x={sx(t)} y={m.t + ih + 18} text-anchor={t === x.min ? 'start' : sx(t) > m.l + iw - 24 ? 'end' : 'middle'}>{x.fmt(t)}</text>)}
          <text class="axis" x={m.l + iw} y={height - 4} text-anchor="end">{x.label}</text>
          {refs.map((v) => <line key={v} class="ref" x1={m.l} x2={m.l + iw} y1={sy(v)} y2={sy(v)} />)}
          {marks.map((k) => {
            const end = sx(k.x) > m.l + iw * 0.6;
            return (
              <g key={k.label}><line class="mark" x1={sx(k.x)} x2={sx(k.x)} y1={m.t} y2={m.t + ih} />
                <text class="mark-label" x={sx(k.x) + (end ? -6 : 6)} y={m.t + 10} text-anchor={end ? 'end' : 'start'}>{k.label}</text></g>
            );
          })}
          {/* đường mờ vẽ trước để không đè lên đường chính */}
          {[true, false].map((mo) => (
            <g key={mo} clip-path={`url(#${clip}${!mo && den !== undefined ? 'd' : ''})`}>
              {series.map((s, i) => !!s.ghost === mo && <path key={`${s.id}${animateKey ?? ''}`} class={`line ${s.tone ?? ''} ${s.ghost ? 'ghost' : ''}`} d={paths[i]} />)}
            </g>
          ))}
          {live.filter((s) => s.end !== false).map((s) => {
            const [a, b] = den === undefined ? s.points[s.points.length - 1] : toiDau(s.points, den);
            if (b < y.min || b > y.max) return null;
            return <circle key={s.id} class={`dot ${s.tone ?? ''}`} cx={sx(a)} cy={sy(b)} r="4.5" />;
          })}
          {dots.map((d, i) => <circle key={i} class={`dot ${d.tone ?? ''}`} cx={sx(d.x)} cy={sy(Math.min(d.y, y.max))} r={d.big ? 7 : 5} />)}
          {hover !== null && <line class="cross" x1={hx} x2={hx} y1={m.t} y2={m.t + ih} />}
        </svg>
      )}
      {hover !== null && (
        <div class="tip" style={hx > W / 2 ? { right: `${W - hx + 10}px` } : { left: `${hx + 10}px` }}>
          {tipX(hover)}
          {tips.map(({ s, p }) => <span key={s.id}><i class={`key ${s.tone ?? ''}`} /><b>{y.tip ? y.tip(p[1]) : y.fmt(p[1])}</b> {s.name}</span>)}
        </div>
      )}
    </div>
  );
}

// Đường vốn nhỏ trong một ô bảng điện. Thang log chung để so được giữa các bước.
export function Spark({ values, lo, hi, tone, order = 0, label }) {
  const W = 300, H = 48;
  const y = (v) => H - 3 - ((Math.log(v) - lo) / (hi - lo)) * (H - 6);
  const step = Math.max(1, Math.floor(values.length / 150));
  const pts = values.filter((_, i) => i % step === 0 || i === values.length - 1);
  const d = pts.map((v, i) => `${i ? 'L' : 'M'}${((i / (pts.length - 1)) * W).toFixed(1)} ${y(v).toFixed(1)}`).join('');
  return (
    <svg class="spark" style={{ animationDelay: `${order * 260}ms` }} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label={label}>
      <line class="ref" x1="0" x2={W} y1={y(1)} y2={y(1)} />
      <path class={`line ${tone}`} d={d} />
    </svg>
  );
}
