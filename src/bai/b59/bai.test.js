import { test } from 'node:test';
import assert from 'node:assert/strict';
import { HIEN_NAY } from '../../data/hien-nay.js';
import { BAN_TIN, CUOI, DINH, DUONG, gio, HOI, KHOP, MAU_SO, MUC, mucPt, mucTy, quyDoi, ROI, SAN, TONG } from './mo-phong.js';
import ND from './noi-dung.js';

test('b59: đường đọc từ Hình 27 khớp các mốc đọc bằng mắt trên trang sách', () => {
  assert.equal(DUONG.length, CUOI + 1);
  assert.equal(gio(ROI), '10:48');
  assert.deepEqual([gio(0), gio(150), gio(151), gio(240)], ['9:00', '11:30', '13:01', '14:30']);
  assert.ok(Math.abs(DUONG[ROI][1] + 12.9) < 0.1);
  assert.equal(gio(DINH[0]), '10:00'); assert.ok(Math.abs(DINH[1] - 8.4) < 0.1);
  assert.equal(gio(HOI[0]), '13:16'); assert.ok(Math.abs(HOI[1] - 6.1) < 0.2);
  assert.ok(Math.abs(DUONG[CUOI][1] + 20) < 0.3 && Math.abs(Math.min(...DUONG.map((d) => d[1])) + 21.3) < 0.1);
  assert.ok(DUONG.every(([, v]) => Math.abs(v) < 50), 'cả phiên không ra khỏi mức 50 tỷ');
  assert.ok(DUONG[150][1] >= DUONG[ROI][1], 'tới trưa không rơi thêm so với 10:48');
  // Phương án “chờ tới trưa”: so với 11:28 thì đường vừa rơi thêm 3,8 tỷ.
  assert.equal(gio(148), '11:28'); assert.ok(Math.abs(DUONG[148][1] - DUONG[150][1] - 3.8) < 0.05);
});

test('b59: hai bảng ngưỡng ở tr. 233 cùng ngầm một mẫu số', () => {
  for (const m of MAU_SO) assert.ok(Math.abs(m - 25000) < 1e-6);
  assert.deepEqual([49, 99, 199, 499, 999, 1001].map(mucTy), [0, 1, 2, 3, 4, 5]);
  assert.deepEqual([0.001, 0.003, 0.006, 0.01, 0.03, 0.05].map(mucPt), [0, 1, 2, 3, 4, 5]);
  assert.equal(mucTy(-12.9), 0);
  for (const x of [30, 75, 150, 300, 700, 1500]) assert.equal(mucTy(x), mucPt(x / 25000));
});

test('b59: phiên thứ hai qua ba bước kiểm', () => {
  assert.equal(MUC.length, 6);
  assert.equal(mucTy(BAN_TIN), 5); // rất mạnh
  assert.equal(KHOP, 250);
  assert.equal(mucTy(KHOP), 3); // tốt trong ngắn hạn
  assert.equal(quyDoi(KHOP, 1250), 2000);
  assert.equal(TONG, -1400);
  assert.deepEqual(SAN.map((s) => mucPt(KHOP / s)), [4, 3, 3, 2]);
  // Bảng tr. 234 chỉ dùng khi mua ròng trên 0,8%.
  assert.ok(KHOP / 25000 > 0.008);
});

test('b59: ví dụ quy đổi của sách, các câu vận dụng và ngưỡng ngày nay', () => {
  assert.equal(quyDoi(200, 1000), 2000);
  assert.equal(quyDoi(200, 1000) - 500, 1500);
  assert.equal(quyDoi(240, 1600), 1500);
  assert.equal((4500 * 1600 * 100_000) / 1e9, 720);
  assert.equal(mucPt(150 / 10000), 3); assert.equal(mucTy(150), 2); assert.equal(mucPt(0.15) - mucPt(0.015), 2);
  assert.equal(40 / 20000, 0.002); assert.equal(mucTy(40), 0);
  assert.equal(Math.round((HIEN_NAY['thanh-khoan-hose'].so * 0.008) / 10) * 10, 120);
});

test('b59: ván lưu', () => {
  assert.ok(ND.kiemVan({ thuoc: true, daThuoc: true, daChay: true, buoc: 2, lenh: 'ban', luc: 2, san: 8000 }));
  assert.ok(ND.kiemVan({ lenh: null }));
  assert.ok(!ND.kiemVan({ buoc: 4 }) && !ND.kiemVan({ lenh: 'x' }) && !ND.kiemVan({ san: 1 }));
});
