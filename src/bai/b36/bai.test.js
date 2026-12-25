import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BOI, CHAN_LAI, cuoi, daoDong, demChan, demLo, demLoXau, HO_SO, haiMuoi, pKet, pMot, SEED_THU, SO_THU, sutCua, tangNhan, tySut } from './mo-phong.js';
import ND from './noi-dung.js';

const gan = (a, b, d) => assert.ok(Math.abs(a - b) <= d, `${a} khác ${b}`);
const [h1, h2, h3, h4] = HO_SO;
test('b36: Hình 14 đọc lại', () => {
  assert.equal(h1.trong.duong.length, 60); assert.equal(h1.ngoai.duong.length, 60);
  assert.equal(cuoi(h1.trong), 11.9); assert.equal(cuoi(h1.ngoai), 11.8);
  assert.equal(Math.min(...h1.trong.lai), -0.7); assert.equal(Math.min(...h1.ngoai.lai), -4.1); gan(4.1 / 0.7, 5.86, 0.01);
  assert.equal(h1.ngoai.lai.indexOf(-4.1) + 2, 24); // ngày 24 trên Hình 14
  assert.equal(sutCua(h1.trong.duong), 1.1); assert.equal(sutCua(h1.ngoai.duong), 8.9); gan(tySut(h1), 8.1, 0.05);
  gan(daoDong(h1.ngoai.lai) / daoDong(h1.trong.lai), 4.4, 0.15);
});
test('b36: hồ sơ 2 khác thời tiết, từng kiểu ngày giống nhau', () => {
  assert.equal(cuoi(h2.trong), 12); assert.equal(cuoi(h2.ngoai), 4.2);
  const a = tangNhan(h2.trong), b = tangNhan(h2.ngoai);
  assert.deepEqual([a[0].ngay, a[1].ngay, b[0].ngay, b[1].ngay], [39, 21, 22, 38]);
  gan(a[0].tb, b[0].tb, 0.05); gan(a[1].tb, b[1].tb, 0.05); assert.ok(cuoi(h2.toi) > 0);
});
test('b36: hồ sơ 3 là cái may nhất trong 20 cái vô giá trị', () => {
  const ds = haiMuoi(SEED_THU).map(cuoi); assert.equal(ds.length, SO_THU); assert.equal(cuoi(h3.ngoai), Math.max(...ds)); assert.equal(cuoi(h3.ngoai), 9);
  assert.ok(tySut(h3) < 1); assert.ok(ds.filter((x) => x < 0).length > 8);
});
test('b36: hồ sơ 4 quay đầu từ ngày 40', () => {
  const d = h4.ngoai.duong; assert.equal(d.indexOf(Math.max(...d)), 40); gan(tySut(h4), 1.91, 0.01); assert.ok(cuoi(h4.ngoai) > 9 && cuoi(h4.toi) < 0);
});
test('b36: mỗi ngưỡng bắt được hồ sơ nào', () => {
  const chan = (b) => HO_SO.filter((h) => tySut(h) > b).map((h) => h.id);
  assert.deepEqual(BOI.map(chan), [['h1', 'h2', 'h4'], ['h1', 'h4'], ['h1']]);
});
test('b36: 60 phiên sau, đếm trên 1.000 lần gieo; ván hiện trên bài đứng giữa', () => {
  for (const h of [h2, h3, h4]) assert.equal(demLo(h.id), h.loToi, h.id);
  assert.deepEqual([h2, h3, h4].map((h) => cuoi(h.toi)), [9.5, 0.2, -7]);
});
test('b36: gieo lại 1.000 cặp hồ sơ, ngưỡng 1,5 lần gần như không tách được hai loại', () => {
  assert.deepEqual({ h2: demChan('h2'), h4: demChan('h4') }, CHAN_LAI); assert.equal(demLoXau(), h2.loXau);
  assert.equal(tangNhan(h2.toi)[0].ngay, 34);
  assert.ok(CHAN_LAI.h2[1] > 500 && CHAN_LAI.h4[1] - CHAN_LAI.h2[1] < 100);
});
test('b36: đồng hồ két', () => {
  gan(pMot(1), 0.1587, 1e-4); gan(pMot(3), 0.0416, 1e-4);
  gan(pKet(5, 1), 0.578, 1e-3); gan(pKet(10, 1), 0.822, 1e-3); gan(pKet(20, 1), 0.968, 1e-3); gan(pKet(20, 3), 0.573, 1e-3); gan(1 - 0.841 ** 10, 0.823, 1e-3);
});
test('b36: ván lưu', () => {
  assert.ok(ND.kiemVan({ boi: 1.5, ho: [{ xin: ['ve'], dau: 'chan' }, { xin: [] }], k: 10, nam: 3 }));
  assert.ok(!ND.kiemVan({ boi: 2 })); assert.ok(!ND.kiemVan({ ho: [{ xin: ['ve', 've'] }] })); assert.ok(!ND.kiemVan({ ho: [{}] })); assert.ok(!ND.kiemVan({ k: 21 }));
});

test('b36: cảnh giải thích đọc đúng Hình 14', async () => {
  const { GIAY, HO, khung, LAI, NGOAI, SO, SUT, TE } = await import('./canh.js');
  assert.deepEqual(LAI, [11.9, 11.8]); assert.deepEqual(SUT, [1.1, 8.9]); assert.equal(SO, 60);
  assert.deepEqual(TE.map((x) => x.v), [-0.7, -4.1]); assert.equal(TE[1].ngay, 24);
  assert.ok(Math.abs(NGOAI.duong[HO.tu - 1] - NGOAI.duong[HO.den - 1] - SUT[1]) < 1e-9);
  assert.equal(khung(GIAY[0] + GIAY[1]).den, 60); assert.equal(khung(GIAY[0] + GIAY[1] + GIAY[2]).cot, 60);
});
