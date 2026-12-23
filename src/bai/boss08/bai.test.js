// Tính lại số tiền hụt của từng phương án từ tình huống của vòng đó.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import B from './noi-dung.js';
import { binomTail, maxDrawdown } from '../../core/stats.js';
import { kellyInvest } from '../../sim/kelly.js';

const von = (id) => Object.fromEntries(B.vong.find((v) => v.id === id).options.map((o) => [o.id, o.von]));
const gan = (a, b, sai = 0.5) => assert.ok(Math.abs(a - b) <= sai, `${a} không gần ${b}`);
const khop = (id, m, sai) => { const v = von(id); assert.deepEqual(Object.keys(v).sort(), Object.keys(m).sort()); for (const k in m) gan(v[k], m[k], sai); };

test('Vòng 1: trừ phần thị trường trên 100 triệu', () => {
  const x = 26 - 34, y = 8, tot = Math.max(x, y);
  khop('x08-hai-thuoc', { y: 0, x: x - tot, chia: (x + y) / 2 - tot, gui: 4 - tot }, 1e-9);
});

test('Vòng 2: cùng trần dao động 16%, vay và gửi 3%', () => {
  const lai = (L, r) => 3 + L * (r - 3), q2 = lai(2, 13);
  assert.equal(q2, 23); assert.equal(2 * 8, 16); assert.equal(0.64 * 25, 16); assert.deepEqual([(13 - 3) / 8, (28 - 3) / 25], [1.25, 1]);
  khop('x08-cung-dao-dong', { 'q-hai': 0, 'p-bot': lai(0.64, 28) - q2, 'q-mot': 13 - q2, 'p-het': -(q2 - 3) / 4 }, 1e-9);
});

test('Vòng 3: may rủi trong 200 hồ sơ, và kỳ vọng của 100 lệnh', () => {
  gan(binomTail(6, 5, 0.5) * 100, 11, 0.2); gan(200 * binomTail(6, 5, 0.5), 22, 0.3); gan(1e6 * binomTail(2000, 1100, 0.5), 4, 0.5); assert.ok(200 * binomTail(2000, 1100, 0.5) < 0.001);
  const w = 100 * (2 * (1100 / 2000) - 1); gan(w, 10, 1e-9);
  khop('x08-hai-tram-ho-so', { w: 0, z: -w, nua: -w / 2, cho: 1 - w }, 1e-9);
});

test('Vòng 4: mức sụt của tám tháng', () => {
  const v = [200, 260, 221, 234, 208, 300, 252, 290], m = maxDrawdown(v);
  assert.deepEqual([m.from, m.to], [1, 4]); gan(m.mdd, 0.2, 1e-12); gan((300 - 252) / 300, 0.16, 1e-12); gan(290 / 200 - 1, 0.45, 1e-12);
  const hut = (x) => (x > 100 ? -(x * m.mdd - 20) : -(100 - x) * 0.1);
  khop('x08-tim-sut', { tram: 0, 'tram-hai-lam': hut(125), 'tram-sau': hut(160), sau: hut(60) }, 1e-9);
  gan(20 / 0.16, 125, 1e-9); gan(20 / ((300 - 200) / 300), 60, 1e-9);
});

test('Vòng 5: hồi vốn 33,3% với 8% mỗi quý', () => {
  let q = 0, t = 120; while (t < 160) { t *= 1.08; q++; } assert.equal(q, 4);
  gan(120 * 1.08 ** 2, 140, 0.1); assert.equal(120 * 1.25, 150); gan(1.08 ** 3, 1.26, 0.001); gan(1.08 ** 4, 1.36, 0.001);
  const hut = (h) => (h < q ? -6 * (q - h) : -2 * (h - q));
  khop('x08-hen-ve-dinh', { bon: hut(4), ba: hut(3), hai: hut(2), bay: hut(7) }, 1e-9);
});

test('Vòng 6: đòn bẩy dưới trần sụt 30%', () => {
  const ky = (L) => (10 * 1.5 * L > 30 ? (2 / 3) * 6 * L - (1 / 3) * 30 : 6 * L);
  assert.equal(ky(2), 12); gan(ky(3), 2, 1e-9); gan(ky(2.5), 0, 1e-9);
  khop('x08-tran-sut', { hai: 0, ba: ky(3) - 12, mot: ky(1) - 12, 'hai-ruoi': ky(2.5) - 12 }, 1e-9);
});

test('Vòng 7: người đứng giữa sau 500 lệnh, 20 triệu', () => {
  gan(kellyInvest(0.52, 0.02, 0.02), 2, 1e-9);
  const cuoi = (L) => 20 * ((1 + 0.02 * L) ** 260 * (1 - 0.02 * L) ** 240 - 1), d = cuoi(2);
  gan(d, 10); gan(cuoi(1), 7, 0.1); gan(cuoi(4), 0, 0.1); gan(cuoi(5), -8, 0.1);
  khop('x08-nam-tram-lenh', { hai: 0, mot: cuoi(1) - d, bon: cuoi(4) - d, nam: cuoi(5) - d });
});
