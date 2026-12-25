import { test } from 'node:test';
import assert from 'node:assert/strict';
import { binomTail } from '../../core/stats.js';
import { A, B, dem, GIAY, GIONG_A, GIONG_B, khung, NGHIN, SO, XU } from './canh.js';

test('b02: cảnh giải thích, 60 đồng xu và số 55, 6 trong phần giải thích', () => {
  assert.deepEqual(NGHIN, { a: 55, b: 6 });
  assert.equal(XU.length, SO); assert.equal(dem(GIONG_A), 3); assert.equal(dem(GIONG_B), 0);
  assert.ok(Math.abs(dem(GIONG_A) / SO - binomTail(A.n, A.thang, 0.5)) < 0.01, 'tỷ lệ trên hình gần với tỷ lệ thật');
  const cuoi = XU.map((d) => d.at(-1)); assert.ok(cuoi.every(([n, w]) => n === B.n && w < B.thang / B.n));
  assert.ok(Math.abs(khung(GIAY[0]).n - A.n) < 1e-9 && Math.abs(khung(GIAY[0] + GIAY[1]).n - B.n) < 1e-6);
  const c = khung(GIAY.reduce((a, b) => a + b)); assert.equal(c.b, 1); assert.ok(c.y[0] < 0.46 && c.y[1] > 0.54);
});
