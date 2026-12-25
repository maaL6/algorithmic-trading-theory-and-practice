import { test } from 'node:test';
import assert from 'node:assert/strict';
import { HIEN_NAY } from '../../data/hien-nay.js';
import { chayDu, chayTuan, dat, DEM_XAU, KY_QUY, matKhiLoi, nguoi, soHopDong, THANG, THUA, tuan } from './mo-phong.js';
import ND from './noi-dung.js';
import * as CANH from './canh.js';

test('b60: tiền ký quỹ khớp số liệu hiện nay', () => {
  assert.equal(KY_QUY * 1000, HIEN_NAY['tien-mo-mot-hop-dong'].so);
  assert.equal(Math.round(1705 * 100_000 * 0.17), KY_QUY * 1000);
  assert.deepEqual([THANG, THUA, (THANG + THUA) / 2], [200, -400, -100]);
});

test('b60: tuần của người học', () => {
  const a = chayTuan(29);
  assert.equal(a.length, 1); assert.ok(a[0].tuChoi); assert.equal(a[0].cuoi, 28_800); assert.equal(KY_QUY - 28_800, 185);
  assert.deepEqual(a[0].vong, [true, false]);
  const b = chayTuan(36), c = chayTuan(120);
  assert.equal(b.length, 5); assert.equal(b[3].loi.so, 1); assert.equal(b[3].loi.mat, 900); assert.ok(b.every((d) => !d.tuChoi));
  assert.equal(c[3].loi.so, 4); assert.equal(c[3].loi.mat, 3600);
  assert.equal(chayTuan(20)[0].vong.length, 0);
  assert.equal(tuan().length, 5);
});

test('b60: khoản đệm', () => {
  assert.equal(DEM_XAU, 5600); assert.ok(Math.ceil((KY_QUY + DEM_XAU) / 1000) === 35);
  assert.equal(chayDu(35), 1000); assert.ok(chayDu(29) < 50);
  assert.deepEqual([28, 29, 32, 33, 57, 58].map(dat), [false, false, false, true, true, false]);
  assert.equal(soHopDong(58_000), 2); assert.equal(matKhiLoi(150_000), 4500);
});

test('b60: một nghìn người', () => {
  assert.equal(nguoi(1).lai, 57); assert.equal(nguoi(4).lai, 3); assert.equal(nguoi(12).lai, 0);
  assert.ok(Math.abs(nguoi(1).tb + 1500) < 100); assert.ok(Math.abs(nguoi(12).tb + 18_000) < 300);
  // Tính thẳng: lãi sau 15 vòng cần thắng từ 11 vòng, xác suất 5,9%.
  let p = 0; for (let k = 11; k <= 15; k++) { let c = 1; for (let i = 0; i < k; i++) c = (c * (15 - i)) / (i + 1); p += c / 2 ** 15; }
  assert.ok(Math.abs(p - 0.0592) < 0.0005);
});

test('b60: số trong câu vận dụng và dữ liệu lưu', () => {
  assert.equal(30 + 7 * 0.5, 33.5); assert.equal(5 * 0.4, 2);
  assert.ok(ND.kiemVan({ nap: 36, ngay: 5, lan: [29, 31, 36], chot: 36, tuan: 12 }));
  assert.ok(!ND.kiemVan({ nap: 5 }) && !ND.kiemVan({ tuan: 3 }) && !ND.kiemPhieu(29.5));
});

const cuoiBuoc = () => CANH.GIAY.map((_, i) => CANH.khung(CANH.GIAY.slice(0, i + 1).reduce((a, b) => a + b)));
test('b60: cảnh khớp mô phỏng', () => {
  const [a, b, c] = cuoiBuoc();
  assert.deepEqual([CANH.SAT, CANH.DEM], [29, 35]);
  assert.equal(CANH.DUONG_SAT[a.sat][1], chayTuan(29)[0].cuoi / 1000); assert.ok(CANH.DUONG_SAT.at(-1)[1] < CANH.CAN && a.tuChoi === 1);
  assert.equal(b.dem, 14); assert.ok(Math.abs(CANH.DUONG_DEM.at(-1)[1] - 29.4) < 1e-9 && CANH.DUONG_DEM.every(([, y]) => y >= CANH.CAN));
  assert.deepEqual(CANH.BINH.map((x) => [x.tien, x.so, x.mat]), [[35, 1, 0.9], [120, 4, 3.6]]);
  assert.ok(c.lenh.every((p) => p === 1) && c.lenh.length === 5 && c.mat === 1);
});
