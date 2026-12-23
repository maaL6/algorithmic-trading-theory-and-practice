import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CAN, chayLuat, chuoiNgay, demNhat, HAN, HAT_CHUOI, HAT_NGAY, HON200, kip, kipBon, LUAT, MA, motNgay, NGUON, nhat, SO_TIN, soDo, TB200 } from './mo-phong.js';
import ND from './noi-dung.js';

const gan = (a, b, s) => assert.ok(Math.abs(a - b) < s, `${a} khác ${b}`);
const T = motNgay(HAT_NGAY);

test('b30: một ngày đua cho thứ hạng giống Hình 07, còn số tin tới kịp xếp khác', () => {
  const w = demNhat(T);
  assert.equal(w.reduce((a, b) => a + b, 0), SO_TIN);
  assert.ok(w[1] > w[2] && w[2] > w[0] && w[0] > w[3], w.join(' '));
  const tot = HAN.map((h) => { const k = MA.map((_, i) => kip(T, i, h)); return MA[k.indexOf(Math.max(...k))]; });
  assert.deepEqual(tot, ['X1', 'X2', 'X3', 'X3']);
  assert.equal(soDo(T, 3).mat, 0); assert.ok(soDo(T, 1).p99 > 4000 && soDo(T, 1).mat > 0.02);
  assert.equal(nhat([Infinity, 5, 4, 9]), 2); assert.equal(nhat([Infinity, Infinity, Infinity, Infinity]), -1);
});

test('b30: phần tin tới kịp khớp công thức mũ', () => {
  const n = 60000, L = motNgay(99, {}, n);
  MA.forEach((k, i) => { const N = NGUON[k]; gan(kip(L, i, CAN), (1 - N.mat) * (1 - N.khung) * (1 - Math.exp(-(CAN - N.nen) / N.rung)), 0.006); });
  assert.ok(kipBon(L, CAN) > 0.99);
});

test('b30: bốn luật trên 20 ngày, và trung bình 200 lần chạy', () => {
  const c = chuoiNgay(HAT_CHUOI, CAN), v = Object.fromEntries(Object.keys(LUAT).map((l) => [l, chayLuat(c, l)]));
  assert.ok(v.x1.tb < v.thang.tb && v.thang.tb < v.kip.tb && v.kip.tb < v.bon.tb);
  assert.ok(Object.values(v).every((x) => x.o.length === 20));
  const s = { x1: 0, thang: 0, kip: 0, bon: 0 };
  let hon = 0;
  for (let k = 1; k <= 200; k++) { const d = chuoiNgay(k, CAN), t = {}; for (const l in s) { t[l] = chayLuat(d, l).tb; s[l] += t[l] / 200; } hon += t.thang > t.x1; }
  assert.equal(hon, HON200);
  for (const l in s) { gan(s[l], TB200[l], 0.0006); gan(v[l].tb, TB200[l], 0.015); }
});

test('b30: đổi seed của ngày đua thì thứ hạng không đổi', () => {
  for (let s = 100; s < 120; s++) {
    const X = motNgay(s), w = demNhat(X), tot = HAN.map((h) => { const k = MA.map((_, i) => kip(X, i, h)); return MA[k.indexOf(Math.max(...k))]; });
    assert.ok(w[1] > w[2] && w[2] > w[0] && w[0] > w[3]); assert.deepEqual(tot, ['X1', 'X2', 'X3', 'X3']);
  }
});

test('b30: phép tính trong câu hỏi, và ván lưu', () => {
  gan(0.4 * 500 - 0.6 * 1, 199.4, 1e-9);
  assert.ok(ND.kiemVan({ tin: 11, han: 250, luat: 'thang', thu: ['x1', 'bon'] }));
  assert.ok(!ND.kiemVan({ tin: 3442 }) && !ND.kiemVan({ han: 251 }) && !ND.kiemVan({ luat: 'x2' }) && !ND.kiemVan({ thu: ['x1', 'x1'] }));
});
