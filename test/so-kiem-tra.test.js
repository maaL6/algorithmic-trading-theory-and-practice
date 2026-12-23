// Các con số người học yêu cầu phải khớp. Chạy lại sau mỗi chương.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FAIR, LOADED, dieMean, rollSeries, runningMeans, errorRate } from '../src/sim/dice.js';
import { kellyBet, kellyInvest, pairReturn, typicalReturn, breakEvenLeverage, typicalPath, desks } from '../src/sim/kelly.js';
import { shortfall } from '../src/sim/shortfall.js';
import { maxDrawdown, binomTail } from '../src/core/stats.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg ?? ''} ${a} lệch ${b}`);

test('Xúc xắc: kỳ vọng 3,5 (tr. 5)', () => {
  near(dieMean(FAIR), 3.5, 1e-12);
  near(dieMean(LOADED), 3.7, 1e-12);
  near(FAIR.reduce((a, b) => a + b, 0), 1, 1e-12);
  near(LOADED.reduce((a, b) => a + b, 0), 1, 1e-12);
});

test('Xúc xắc: tung vài nghìn lần thì trung bình sát 3,5; cùng seed cho cùng kết quả', () => {
  const a = rollSeries(FAIR, 5000, 7);
  assert.deepEqual(a, rollSeries(FAIR, 5000, 7));
  assert.ok(a.every((x) => x >= 1 && x <= 6 && Number.isInteger(x)));
  near(runningMeans(a).at(-1), 3.5, 0.08);
  near(runningMeans([6, 4, 5]).at(-1), 5, 1e-12, 'ví dụ 6, 4, 5 của sách');
});

test('Tỷ lệ chỉ nhầm xúc xắc giảm theo số lần tung, khớp mô phỏng', () => {
  const ns = [1, 3, 10, 30, 100, 300, 1000, 3000];
  const e = ns.map(errorRate);
  for (let i = 1; i < e.length; i++) assert.ok(e[i] < e[i - 1]);
  assert.ok(e[0] < 0.5 && e.at(-1) < 0.001);
  // đối chiếu bằng Monte Carlo ở N = 30
  let wrong = 0; const M = 4000;
  for (let k = 0; k < M; k++) {
    const s = (p, seed) => rollSeries(p, 30, seed).reduce((a, b) => a + b, 0);
    const f = s(FAIR, 10_000 + k), l = s(LOADED, 90_000 + k);
    wrong += f > l ? 1 : f === l ? 0.5 : 0;
  }
  near(wrong / M, errorRate(30), 0.025, 'Monte Carlo');
  // hai cách tính (chập đúng và xấp xỉ chuẩn) phải nối liền nhau
  near(errorRate(200), errorRate(201), 0.002, 'chỗ nối hai cách tính');
});

test('Đồng xu nộp hồ sơ: 8/10 dễ ăn may hơn 540/1.000', () => {
  near(binomTail(10, 8, 0.5), 56 / 1024, 1e-12);
  near(binomTail(1000, 540, 0.5), 0.0062, 0.0003);
});

test('Kelly cá cược: p = 60%, b = 1 cho 20% (tr. 175)', () => {
  near(kellyBet(0.6, 1), 0.2, 1e-12);
  near(0.6 * Math.log(1.2) + 0.4 * Math.log(0.8), 0.0201, 0.0001, 'đỉnh Hình 19 khoảng 2,0%');
});

test('Kelly đầu tư: 2,17 lần (tr. 178); đòn bẩy 5 lần lỗ 0,12% mỗi cặp (tr. 177)', () => {
  assert.equal(kellyInvest(0.5, 0.0184, 0.02).toFixed(2), '2.17');
  assert.equal((pairReturn(1) * 100).toFixed(2), '0.12');
  assert.equal((pairReturn(5) * 100).toFixed(2), '-0.12');
  near(breakEvenLeverage(), 2 * kellyInvest(0.5, 0.0184, 0.02), 1e-9, 'hòa vốn ở gấp đôi Kelly');
});

test('Bảng tr. 177: lợi nhuận sau 3.000 giao dịch', () => {
  const book = { 0.5: 189.1, 1: 534.0, 1.5: 955.0, 2: 1232.7, 2.5: 1177.9, 3: 830.3, 3.5: 414.0, 4: 115.5, 4.5: -31.5, 5: -83.5 };
  for (const [L, v] of Object.entries(book)) near(typicalReturn(Number(L)) * 100, v, 0.15, `đòn bẩy ${L}`);
});

test('Đường vốn điển hình kết thúc đúng bằng số trong bảng', () => {
  for (const L of [1, 2.2, 5]) {
    const p = typicalPath(L);
    assert.equal(p.length, 3001);
    near(p.at(-1) - 1, typicalReturn(L), 1e-6);
  }
});

test('200 bàn: cùng seed cho cùng kết quả, 5 lần lỗ nhiều hơn 2 lần', () => {
  const lose = (L) => desks(L).filter((x) => x < 1).length;
  assert.deepEqual(desks(3), desks(3));
  assert.equal(desks(1).length, 200);
  assert.ok(lose(5) > lose(2.2) * 2);
});

test('Drawdown 115.000 về 90.000 là 21,74%', () => {
  assert.equal((maxDrawdown([100_000, 115_000, 90_000, 110_000]).mdd * 100).toFixed(2), '21.74');
});

test('Lưới 25 × 7 = 175 bộ; ưu tiên từng tham số: 31 bộ', () => {
  assert.equal(25 * 7, 175);
  assert.equal(25 + 7 - 1, 31, 'bộ (N = 15, α = 1,0%) đã thử ở lượt đầu nên không đếm lại');
});

test('Phí 0,12% mỗi ngày mất khoảng 30% mỗi năm', () => {
  near(0.0012 * 250, 0.3, 1e-9, 'cộng đơn');
  near(1 - (1 - 0.0012) ** 250, 0.26, 0.005, 'cộng dồn theo vốn còn lại');
});

test('Hao phí thực thi ví dụ VIC: 5.700.000 đồng (tr. 162–163)', () => {
  const r = shortfall({ want: 10_000, decide: 60_000, arrive: 60_100, last: 60_800, feePerShare: 200,
    fills: [{ qty: 3000, price: 60_200 }, { qty: 2000, price: 60_300 }, { qty: 2000, price: 60_400 }, { qty: 1000, price: 60_500 }] });
  assert.deepEqual(r, { delay: 800_000, trading: 1_700_000, opportunity: 1_600_000, fee: 1_600_000, total: 5_700_000 });
});
