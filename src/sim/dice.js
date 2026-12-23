import { rng } from '../core/rng.js';
import { normCdf } from '../core/stats.js';

export const FAIR = Array(6).fill(1 / 6);
// Con đổ chì: bớt 0,04 xác suất của mặt 1 dồn sang mặt 6, nên trung bình tăng 0,04 × 5 = 0,2.
export const LOADED = [1 / 6 - 0.04, 1 / 6, 1 / 6, 1 / 6, 1 / 6, 1 / 6 + 0.04];

export const dieMean = (p) => p.reduce((s, x, i) => s + x * (i + 1), 0);
const dieVar = (p) => p.reduce((s, x, i) => s + x * (i + 1 - dieMean(p)) ** 2, 0);

export function rollSeries(p, n, seed) {
  const r = rng(seed);
  const out = new Array(n);
  for (let i = 0; i < n; i++) {
    let u = r(), k = 0;
    while (k < 5 && u >= p[k]) { u -= p[k]; k++; }
    out[i] = k + 1;
  }
  return out;
}

export function runningMeans(rolls) {
  let s = 0;
  return rolls.map((x, i) => (s += x) / (i + 1));
}

function sumDist(p, n) {
  let d = [1];
  for (let k = 0; k < n; k++) {
    const next = new Array(d.length + 6).fill(0);
    d.forEach((v, i) => p.forEach((q, f) => { next[i + f + 1] += v * q; }));
    d = next;
  }
  return d;
}

// Xác suất chỉ nhầm nếu dừng sau n lần tung và chọn con có trung bình cao hơn (hòa thì đoán bừa).
// n nhỏ: chập phân phối, đúng tuyệt đối. n lớn: xấp xỉ chuẩn.
const memo = new Map();
export function errorRate(n) {
  if (memo.has(n)) return memo.get(n);
  let e;
  if (n <= 200) {
    const f = sumDist(FAIR, n), l = sumDist(LOADED, n);
    let below = 0;
    e = 0;
    for (let s = 0; s < f.length; s++) {
      e += f[s] * (below + 0.5 * (l[s] ?? 0));
      below += l[s] ?? 0;
    }
  } else {
    const gap = dieMean(LOADED) - dieMean(FAIR);
    e = normCdf(-gap / Math.sqrt((dieVar(FAIR) + dieVar(LOADED)) / n));
  }
  memo.set(n, e);
  return e;
}
