import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bothDesks, outOfSample, RATES, SPLIT, NS, ALPHAS } from '../src/sim/sample-desks.js';
import { signals, makeMarket } from '../src/sim/market.js';

test('Lưới tham số có đúng 25 × 7 = 175 bộ', () => assert.equal(NS.length * ALPHAS.length, 175));

test('Tín hiệu không nhìn trước tương lai', () => {
  const { prices } = makeMarket({ seed: 5, days: 400 });
  const cut = 250;
  const changed = prices.map((p, t) => (t >= cut ? p * 3 : p));
  const a = signals(prices, 12, 0.005), b = signals(changed, 12, 0.005);
  assert.deepEqual([...a.slice(0, cut + 1)], [...b.slice(0, cut + 1)]);
});

test('Bàn mẫu: quá tay rớt cửa 6, vừa đủ đi hết 9 bước', () => {
  const { over, stable } = bothDesks();
  assert.equal(over.failedAt, 6);
  assert.equal(over.stages[7], undefined, 'rớt rồi thì không chạy tiếp');
  assert.equal(stable.failedAt, null);
  assert.ok(over.stages[5].ret > stable.stages[5].ret * 3, 'trong mẫu, bàn quá tay phải trông đẹp hơn hẳn');
  assert.ok(stable.stages[4].trades >= 300);
  assert.deepEqual(bothDesks().stable.stages[9], stable.stages[9], 'chơi lại ra y hệt');
});

test('Tỷ lệ rớt cửa 6 trên 300 thị trường đúng như web ghi', () => {
  let over = 0, stable = 0, overYear = 0, stableYear = 0;
  for (let seed = 1; seed <= RATES.markets; seed++) {
    const d = bothDesks(seed);
    over += d.over.failedAt === 6;
    stable += d.stable.failedAt === 6;
    overYear += outOfSample(d.market, d.over.tuned.sigAt) / RATES.markets;
    stableYear += outOfSample(d.market, d.stable.tuned.sigAt) / RATES.markets;
  }
  assert.deepEqual({ over, stable }, { over: RATES.over, stable: RATES.stable });
  assert.equal(overYear.toFixed(2), RATES.overYear.toFixed(2));
  assert.equal(stableYear.toFixed(2), RATES.stableYear.toFixed(2));
});

test('Các giai đoạn nối tiếp nhau, không chồng dữ liệu', () => {
  const v = Object.values(SPLIT);
  for (let i = 1; i < v.length; i++) assert.ok(v[i] > v[i - 1]);
  assert.ok(Math.abs((SPLIT.inEnd - SPLIT.warm) / (SPLIT.outEnd - SPLIT.warm) - 0.7) < 1e-9, 'chia 70/30 như sách tr. 18');
});
