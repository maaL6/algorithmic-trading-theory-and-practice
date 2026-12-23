// Số theo cách viết của từng bản: Việt Nam 1.234,5; Anh 1,234.5. Dấu trừ thật (−).
import { EN } from './lang.js';
const cache = {};
function nf(d) {
  return (cache[d] ??= new Intl.NumberFormat(EN ? 'en-US' : 'vi-VN', { minimumFractionDigits: d, maximumFractionDigits: d }));
}
const minus = (s) => s.replace(/^-/, '−');
const clean = (x, d) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x);

export const num = (x, d = 0) => minus(nf(d).format(clean(x, d)));
export const signed = (x, d = 0) => (clean(x, d) > 0 ? '+' : '') + num(x, d);
export const pct = (x, d = 0) => `${num(x * 100, d)}%`;
export const signedPct = (x, d = 0) => `${signed(x * 100, d)}%`;

// Tiền tính bằng đồng, rút gọn thành triệu, tỷ, nghìn tỷ (million, billion, trillion).
export function money(dong) {
  const a = Math.abs(dong);
  if (a >= 1e15) return `${num(dong / 1e15, a >= 1e17 ? 0 : 1)} ${EN ? 'quadrillion VND' : 'triệu tỷ đồng'}`;
  if (a >= 1e12) return `${num(dong / 1e12, a >= 1e14 ? 0 : 1)} ${EN ? 'trillion VND' : 'nghìn tỷ đồng'}`;
  if (a >= 1e9) return `${num(dong / 1e9, a >= 1e11 ? 0 : 2)} ${EN ? 'billion VND' : 'tỷ đồng'}`;
  if (a >= 1e6) return `${num(dong / 1e6, a >= 1e8 ? 0 : 1)} ${EN ? 'million VND' : 'triệu đồng'}`;
  return `${num(dong)} ${EN ? 'VND' : 'đồng'}`;
}

const THANG = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function dateVi(key) {
  const [y, m, d] = key.split('-').map(Number);
  return EN ? `${d} ${THANG[m - 1]} ${y}` : `${d}/${m}/${y}`;
}
