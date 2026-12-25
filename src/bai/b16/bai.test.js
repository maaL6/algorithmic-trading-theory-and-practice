import { test } from 'node:test';
import assert from 'node:assert/strict';
import { NGAY, NSC } from './gia-nsc.js';
import { CHO_TOI, CUOI, DINH, HO_SO, hoa, kyVong, laiMotLan, laiNSC, nenMua, SO_LAN, TIN, trungBinh, tyLeLai, vanMay } from './mo-phong.js';
import ND from './noi-dung.js';
import * as CANH from './canh.js';

const p1 = (x) => Math.round(x * 1000) / 10;
const gan = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} khác ${b}`);

test('Bài 16: mức hòa ở 45.000 là 5/6, ở 35.000 là một nửa', () => {
  gan(hoa(45000), 5 / 6); gan(hoa(35000), 0.5); gan(hoa(41000), 0.7);
  for (const M of [22000, 35000, 41000, 45000]) gan(kyVong({ O: 50000, D: 20000, M, p: hoa(M) }), 0);
  gan(hoa(29500, 30000, 22000), 0.9375);
  gan(22000 + 0.5 * 8000, 26000);
});

test('Bài 16: ba hồ sơ nên mua, ba hồ sơ nên bỏ, và trừ phí không đổi kết luận', () => {
  assert.deepEqual(HO_SO.map(nenMua), [false, true, true, false, true, false]);
  for (const h of HO_SO) assert.equal(h.p > hoa(h.M, h.O, h.D), nenMua(h));
  assert.equal(Math.round(hoa(39500, 40000, 25000) * 100), 97);
  assert.ok(HO_SO[1].p < 0.5 && HO_SO[1].O - HO_SO[1].M === 24000 && HO_SO[1].M - HO_SO[1].D === 6000);
});

test('Bài 16: trung bình tính thẳng khớp với chạy thử, và chọn theo mức hòa tốt hơn mua cả sáu', () => {
  const nen = HO_SO.map(nenMua), het = HO_SO.map(() => true);
  const chay = (mua) => { let s = 0; for (let k = 1; k <= 20000; k++) { const v = vanMay(k); HO_SO.forEach((h, i) => { if (mua[i]) s += laiMotLan(h, v[i]); }); } return s / 20000; };
  for (const m of [nen, het]) gan(chay(m), trungBinh(m), 0.6);
  assert.ok(trungBinh(nen) > trungBinh(het)); assert.ok(trungBinh(nen, 0.1) < trungBinh(nen));
  for (let k = 0; k < 64; k++) assert.ok(trungBinh(HO_SO.map((_, i) => !!(k >> i & 1))) <= trungBinh(nen) + 1e-9);
  assert.ok(tyLeLai(nen) > 0.5 && tyLeLai(HO_SO.map(() => false)) === 0 && SO_LAN === 2000);
});

test('Bài 16: NSC, ngày và lãi lỗ theo phiên mua', () => {
  assert.equal(NSC.length, 60);
  for (const [o, h, l, c] of NSC) assert.ok(l <= Math.min(o, c) && h >= Math.max(o, c));
  assert.deepEqual([5, 8, 11, 12, 31, CUOI].map((t) => NGAY[t]), ['24/2', '1/3', '4/3', '7/3', '1/4', '16/5']);
  assert.equal(TIN, 5);
  assert.deepEqual([5, 11, 12].map((t) => p1(laiNSC(t))), [9.9, -1.9, -7.8]);
  assert.equal(NGAY[CHO_TOI], '31/3');
  for (let t = 11; t <= CHO_TOI; t++) { assert.ok(laiNSC(t) < 0); assert.ok(NSC[DINH][3] / NSC[t][3] * (1 - 0.0035) > 1, 'bán ở đỉnh thì vẫn lãi'); }
  assert.ok(DINH > CHO_TOI); assert.equal(NSC[DINH][3], 97460);
  for (const t of [11, 12]) assert.ok(NSC[t][3] / NSC[t - 1][3] - 1 > 0.06, 'gần hết biên độ 7%');
});

test('Bài 16: phiếu và ván chơi', () => {
  assert.ok(ND.kiemPhieu(83) && !ND.kiemPhieu(83.5) && !ND.kiemPhieu(101));
  assert.ok(ND.kiemVan({ tra: 41000, chon: ['mua', 'bo'], lan: 2, den: 12, ngay: 'khong' }) && !ND.kiemVan({ tra: 41001 }) && !ND.kiemVan({ ngay: 40 }));
});

test('Bài 16: cảnh giải thích, năm lần được bù vừa đúng một lần mất', () => {
  assert.equal(CANH.LAN, 5); assert.equal(CANH.LAN * CANH.DUOC, CANH.MAT); gan(CANH.LAN / (CANH.LAN + 1), hoa(45000));
  assert.deepEqual(CANH.CAN.map((x) => Math.round(x * 100)), [83, 70, 50]);
  assert.deepEqual(CANH.khung(99).hang.map((h) => h.gia), CANH.GIA);
});
