import { test } from 'node:test';
import assert from 'node:assert/strict';
import { canL, donBay, HO_SO, hon, INDEX, nhom, RF, sharpeCua, TEN, tungXu, tyLe, xep } from './mo-phong.js';
import { XEP } from './chu.js';
import { num } from '../../core/format.js';
import { rng } from '../../core/rng.js';

const EN = globalThis.__CHIN_EN__ === true, le = (s) => (EN ? s.replace(',', '.') : s); // 2,13 hay 2.13 tùy bản
const tron = (x, d = 2) => Math.round(x * 10 ** d) / 10 ** d;

test('b43: hai phép trừ của sách, tr. 167', () => {
  assert.equal(tron(HO_SO.A.lai - INDEX), -0.14);
  assert.equal(tron(HO_SO.B.lai - RF), 0.17);
  assert.deepEqual(TEN.map((k) => tron(hon(k))), [-0.14, 0.17, 0.26, 0.34]);
});

test('b43: tiền trong lời kết bước 1, trên 1 tỷ đồng', () => {
  assert.deepEqual([HO_SO.A.lai, INDEX, HO_SO.B.lai, RF].map((x) => Math.round(x * 1000)), [200, 340, 200, 30]);
});

test('b43: Sharpe và nhóm theo ngưỡng của sách', () => {
  assert.deepEqual(TEN.map((k) => num(sharpeCua(k), 2)), ['0,71', '2,13', '1,04', '2,13'].map(le));
  assert.deepEqual(TEN.map((k) => nhom(sharpeCua(k))), [0, 2, 1, 2]);
  assert.deepEqual([0.99, 1, 1.99, 2, 2.99, 3, 3.5].map(nhom), [0, 1, 1, 2, 2, 3, 3]);
  assert.deepEqual(XEP, EN ? ['not good', 'average', 'good', 'excellent'] : ['không tốt', 'khá tốt', 'tốt', 'rất tốt']);
  assert.equal(xep(1.04), XEP[1]);
});

test('b43: D là B với đòn bẩy 2, và B phải vay 3,35 lần mới lãi bằng C', () => {
  const d = donBay('B', 2);
  assert.equal(tron(d.lai, 6), HO_SO.D.lai); assert.equal(tron(d.sd, 6), HO_SO.D.sd);
  assert.equal(tron(canL('B', HO_SO.C.lai)), 3.35);
  const c = donBay('B', 3.35);
  assert.equal(tron(c.lai), 0.6); assert.equal(tron(c.sd), 0.27); assert.ok(c.sd < HO_SO.C.sd / 2);
  for (let L = 1; L <= 3.5; L += 0.05) { const x = donBay('B', L); assert.equal(num(tyLe(x.lai, x.sd), 2), le('2,13')); }
});

test('b43: số người tung xu đạt ngang từng hồ sơ, tính bằng công thức và đếm lại', () => {
  assert.deepEqual(TEN.map((k) => Math.round(tungXu(k))), [41, 9, 344, 9]);
  const r = rng(43); let n = 0;
  for (let i = 0; i < 60000; i++) { let t = 0; for (let j = 0; j < 6; j++) t += r() < 0.5; n += t >= 4; }
  assert.ok(Math.abs(n / 60 - tungXu('C')) < 6);
});

test('b43: thước hiện nay làm Sharpe của B rời nhóm tốt', () => {
  assert.deepEqual([tron(sharpeCua('B', 0.0433)), tron(sharpeCua('B', 0.068))], [1.96, 1.65]);
  assert.equal(nhom(1.96), 1); assert.equal(nhom(1.65), 1);
});

test('b43: các phép tính trong câu vận dụng', () => {
  assert.equal(-1 - 5, -6); assert.equal(9 - 34, -25);
  assert.equal(tron((15 - 3) / 6), 2); assert.equal(tron((24 - 3) / 14), 1.5);
  assert.equal(tron(1.75 * 15 - 0.75 * 3), 24); assert.equal(tron(1.75 * 6), 10.5);
  assert.equal(tron(0.1 * Math.sqrt(250), 1), 1.6); assert.equal(tron(Math.sqrt(250), 1), 15.8);
});

test('b43: cảnh giải thích, B vay thành D rồi thành mức lãi của C', async () => {
  const { BC, GIAY, HANG, khung, LC, LD, NHU } = await import('./canh.js');
  const [a, b, c] = [GIAY[0], GIAY[0] + GIAY[1], GIAY[0] + GIAY[1] + GIAY[2]].map(khung);
  assert.equal(tron(LD), 2); assert.equal(LC, 3.35); assert.equal(tron(BC.lai), 0.6); assert.equal(tron(BC.sd), 0.27);
  assert.equal(a.tia, 1); assert.equal(b.L, LC); assert.deepEqual(NHU, { C: 344, B: 9 });
  assert.equal(HANG.filter((v) => v < c.sang).length, 9); assert.equal(c.doi, false);
});
