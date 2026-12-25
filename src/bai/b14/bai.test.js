import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FPT, NGAY } from './gia-fpt.js';
import { choiTay, CUOI, da, DUNG, luat, NGUONG, NS, PHI, phongThu, SO_LAN, THEO, VE } from './mo-phong.js';
import ND from './noi-dung.js';
import * as CANH from './canh.js';

const p1 = (x) => Math.round(x * 1000) / 10;

test('Bài 14: dữ liệu Hình 04 hợp lệ và đúng ngày', () => {
  assert.equal(FPT.length, 62); assert.equal(NGAY.length, 62);
  for (const [o, h, l, c] of FPT) assert.ok(l <= Math.min(o, c) && h >= Math.max(o, c));
  assert.deepEqual([NGAY[0], NGAY[3], NGAY[DUNG], NGAY[26], NGAY[46], NGAY[CUOI]], ['24/2', '1/3', '28/3', '1/4', '4/5', '25/5']);
});

test('Bài 14: các con số trong lời kể', () => {
  assert.equal(FPT[DUNG][3], 79680); assert.equal(p1(da(DUNG, 10)), 6.4);
  const dinh = FPT.map((x) => x[3]).reduce((a, x, i, s) => (x > s[a] ? i : a), 0);
  assert.equal(NGAY[dinh], '14/4'); assert.equal(FPT[dinh][3], 93840);
  assert.equal(dinh - DUNG, 12); assert.equal(Math.round((93840 / 79680 - 1) * 100), 18);
  const sau = FPT.map((x, i) => [x[3], i]).filter(([, i]) => i > dinh);
  const day = sau.reduce((a, x) => (x[0] < a[0] ? x : a));
  assert.deepEqual([day[0], NGAY[day[1]]], [75870, '16/5']);
  const ve = FPT.findIndex((x, i) => i > DUNG && x[2] <= 76000);
  assert.equal(NGAY[ve], '10/5');
});

test('Bài 14: 12 cặp (N, ngưỡng) sau phí', () => {
  assert.deepEqual(NS.map((n) => NGUONG.map((g) => p1(luat(n, g).ret))), [[14.5, 7.8, 2.4], [12.9, 12.9, 5.5], [3.7, -5.5, -5.5], [6.2, -3.1, -3.1]]);
  const l = luat(10, 0.05).lenh;
  assert.equal(l.length, 1); assert.deepEqual([NGAY[l[0].t0], l[0].mua, NGAY[l[0].t1], l[0].ban], ['29/3', 80050, '22/4', 90660]);
  for (const n of NS) for (const g of NGUONG) { const k = luat(n, g).lenh; assert.ok(k.length >= 1 && k.length <= 3); for (const x of k) assert.ok(x.treo || x.t1 - x.t0 >= VE); }
});

test('Bài 14: chơi tay khớp ở giá mở cửa, trừ phí mỗi vòng', () => {
  assert.equal(choiTay([], CUOI).ret, 0);
  assert.equal(p1(choiTay([23], CUOI).ret), 5.7);
  const k = choiTay([23, 40], CUOI);
  assert.ok(Math.abs(k.ret - (FPT[40][0] / FPT[23][0] * (1 - PHI) - 1)) < 1e-12 && !k.giu);
});

test('Bài 14: phòng thí nghiệm, đà bằng 0 thì lỗ, từ 0,15 mới có lãi', () => {
  const tb = THEO.map((t) => phongThu(t).tb);
  for (let i = 1; i < tb.length; i++) assert.ok(tb[i] > tb[i - 1]);
  assert.equal(p1(phongThu(0).tb), -7.1);
  assert.ok(phongThu(0.1).tb < 0 && phongThu(0.15).tb > 0);
  assert.ok(phongThu(0).vong * PHI > 0.5 * -phongThu(0).tb, 'phần lớn khoản lỗ là phí');
  assert.equal(SO_LAN, 120);
  for (const t of THEO) for (const v of phongThu(t).von) assert.ok(v > 0.1 && v < 2.1, `${t}: ${v}`);
});

test('Bài 14: câu lãi mỏng hơn phí', () => {
  assert.equal(Math.round(100 * (0.3 - 0.35)), -5); assert.equal(Math.round(100 * 0.35), 35); assert.equal(100 * 0.3, 30);
  assert.ok(ND.kiemVan({ den: 61, moc: [23, 41], doan: 'lo', n: 20, nguong: 0.05, theo: 0.15, thay: true }));
  assert.ok(!ND.kiemVan({ moc: [30, 25] }) && !ND.kiemVan({ den: 70 }) && !ND.kiemVan({ n: 7 }));
});

test('Bài 14: cảnh giải thích dùng đúng lệnh của luật N = 10 và N = 20', () => {
  assert.deepEqual(CANH.NHIN.map((n) => [n.N, n.mua, n.ban, p1(n.ret)]), [[10, 80050, 90660, 12.9], [20, 85670, 83310, -3.1]]);
  for (const n of CANH.NHIN) { const k = luat(n.N, CANH.NGUONG_MUA); assert.equal(k.lenh.length, 1); assert.equal(k.ret, n.ret); }
  assert.equal(CANH.khung(CANH.GIAY[0]).tin, CANH.NGUOI); assert.equal(CANH.khung(99).nay, CUOI);
});
