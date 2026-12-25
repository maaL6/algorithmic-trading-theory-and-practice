// Đo tương phản của mọi chữ đang hiện so với nền thật phía sau nó. Dưới 4,5 (chữ lớn: 3) thì báo.
// Bỏ qua nút đang tắt, chữ nằm trên nền chuyển màu và lớp chữ trong suốt của ô gõ Python.
export const tuongPhan = (p) => p.evaluate(() => {
  const cv = document.createElement('canvas'); cv.width = cv.height = 1;
  const g = cv.getContext('2d', { willReadFrequently: true }), nho = new Map();
  const mau = (s) => { if (!nho.has(s)) { g.clearRect(0, 0, 1, 1); g.fillStyle = s; g.fillRect(0, 0, 1, 1); const d = g.getImageData(0, 0, 1, 1).data; nho.set(s, [d[0], d[1], d[2], d[3] / 255]); } return nho.get(s); };
  const sang = (c) => { const [r, x, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * x + 0.0722 * b; };
  const tron = (tren, a, duoi) => tren.map((v, i) => v * a + duoi[i] * (1 - a));
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), kq = new Map();
  for (let n; (n = w.nextNode());) {
    const e = n.parentElement;
    if (!n.data.trim() || !e || e.closest('script, style, noscript, .sr, :disabled, [aria-disabled="true"], .o-ma-viet textarea')) continue;
    if (!e.checkVisibility({ visibilityProperty: true })) continue;
    const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
    const cs = getComputedStyle(e), svg = e instanceof SVGElement;
    let mo = 1, nen = null, bo = false; const lop = [];
    for (let x = e; x; x = x.parentElement) {
      const c = getComputedStyle(x); mo *= Number(c.opacity);
      if (nen) continue;
      if (c.backgroundImage !== 'none') { bo = true; break; }
      const b = mau(c.backgroundColor); if (b[3] === 1) nen = b.slice(0, 3); else if (b[3] > 0) lop.push(b);
    }
    if (bo) continue;
    nen ??= [255, 255, 255]; for (const b of lop.reverse()) nen = tron(b.slice(0, 3), b[3], nen);
    // Chữ trong svg: nền là những hình đã tô nằm dưới giữa chữ. Có hình tô kín vẽ sau đè lên thì chữ đang bị che, bỏ qua. Có viền dày quanh chữ thì viền là nền.
    if (svg && e.ownerSVGElement) {
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2; let che = false;
      for (const h of e.ownerSVGElement.querySelectorAll('rect, circle')) {
        const q = h.getBoundingClientRect(); if (cx < q.left || cx > q.right || cy < q.top || cy > q.bottom) continue;
        const k = getComputedStyle(h); if (k.fill === 'none') continue;
        const f = mau(k.fill); let a = f[3]; for (let x = h; x && x !== e.ownerSVGElement; x = x.parentElement) a *= Number(getComputedStyle(x).opacity);
        if (e.compareDocumentPosition(h) & Node.DOCUMENT_POSITION_FOLLOWING) { if (a > 0.95) che = true; } else if (a > 0) nen = tron(f.slice(0, 3), a, nen);
      }
      if (che) continue;
      if (cs.stroke !== 'none' && parseFloat(cs.strokeWidth) >= 3 && cs.paintOrder.startsWith('stroke')) nen = mau(cs.stroke).slice(0, 3);
    }
    const m = mau(svg ? cs.fill : cs.color), chu = tron(m.slice(0, 3), m[3] * mo, nen);
    const [a, b] = [sang(chu), sang(nen)].sort((x, y) => y - x), tl = (a + 0.05) / (b + 0.05);
    const co = parseFloat(cs.fontSize), can = co >= 24 || (co >= 18.6 && Number(cs.fontWeight) >= 700) ? 3 : 4.5;
    if (tl < can - 0.05) { const ten = `${e.tagName.toLowerCase()}.${String(e.className?.baseVal ?? e.className) || String(e.parentElement?.className?.baseVal ?? e.parentElement?.className)}`; if (!kq.has(ten)) kq.set(ten, `${ten} ${tl.toFixed(1)} “${n.data.trim().slice(0, 30)}”`); }
  }
  return [...kq.values()];
});
