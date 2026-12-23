export function maxDrawdown(equity) {
  let peak = equity[0], peakAt = 0;
  let best = { mdd: 0, from: 0, to: 0 };
  for (let i = 1; i < equity.length; i++) {
    if (equity[i] > peak) { peak = equity[i]; peakAt = i; }
    const dd = 1 - equity[i] / peak;
    if (dd > best.mdd) best = { mdd: dd, from: peakAt, to: i };
  }
  return best;
}

// P(X >= k), X ~ nhị thức(n, p). Cộng bằng log để n lớn không tràn số.
export function binomTail(n, k, p) {
  let logC = 0, sum = 0;
  for (let i = 0; i <= n; i++) {
    if (i > 0) logC += Math.log(n - i + 1) - Math.log(i);
    if (i >= k) sum += Math.exp(logC + i * Math.log(p) + (n - i) * Math.log(1 - p));
  }
  return sum;
}

// Hàm phân phối chuẩn tích lũy (Abramowitz–Stegun 7.1.26, sai số dưới 1,5e-7).
export function normCdf(z) {
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const erf = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return z >= 0 ? (1 + erf) / 2 : (1 - erf) / 2;
}

export const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;

export function sharpe(returns, perYear = 250) {
  const m = mean(returns);
  const sd = Math.sqrt(mean(returns.map((r) => (r - m) ** 2)));
  return sd === 0 ? 0 : (m / sd) * Math.sqrt(perYear);
}
