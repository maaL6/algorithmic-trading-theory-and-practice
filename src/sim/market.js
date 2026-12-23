import { rng, normal } from '../core/rng.js';

// Thị trường mô phỏng: lợi suất ngày = xu hướng ẩn (thay đổi chậm) + nhiễu.
// drift = 0 là thị trường thuần ngẫu nhiên, không chiến lược nào có lợi thế thật.
export function makeMarket({ seed, days, vol = 0.012, drift = 0.0025, persist = 0.94, start = 1200 }) {
  const r = rng(seed);
  const prices = [start];
  const returns = [0];
  let mu = 0;
  const shock = drift * Math.sqrt(1 - persist ** 2);
  for (let t = 1; t < days; t++) {
    mu = persist * mu + shock * normal(r);
    const x = mu + vol * normal(r);
    returns.push(x);
    prices.push(prices[t - 1] * (1 + x));
  }
  return { prices, returns };
}

// Chiến lược quán tính: giá hôm qua cao hơn trung bình N phiên quá α thì mua, thấp hơn quá α thì bán,
// giữ trọn một phiên. Tín hiệu của phiên t chỉ dùng giá tới phiên t − 1.
export function signals(prices, N, alpha) {
  const out = new Int8Array(prices.length);
  let sum = 0;
  for (let t = 0; t < prices.length; t++) {
    if (t >= N) {
      const gap = prices[t - 1] / (sum / N) - 1;
      out[t] = gap > alpha ? 1 : gap < -alpha ? -1 : 0;
      sum -= prices[t - N];
    }
    sum += prices[t];
  }
  return out;
}
