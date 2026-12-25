import { test } from 'node:test';
import assert from 'node:assert/strict';
import { binomTail } from '../../core/stats.js';
import { chay, CHAY_LIEU, congDon, DOAN, DUNG_OAN, lenhBan, MAU, MDD, motNam, N, NGUONG, nhieuNam, SEED, SU, sut, tong } from './mo-phong.js';
import * as C from './canh.js';
import ND from './noi-dung.js';

const X = motNam(SEED), gan = (a, b, s = 0.05) => assert.ok(Math.abs(a - b) <= s, `${a} không gần ${b}`);
const q = (k) => tong(X, SU[k].tai, SU[k].tai + DOAN);
test('Bài 51: lời kể khớp dãy lệnh đã chơi', () => {
  assert.equal(NGUONG, 1.5 * MDD);
  gan(q(0), -5.1); gan(q(1), 6.5); gan(q(2), 2.9);
  assert.ok(X.slice(61, 64).every((x) => x < 0), 'ba lệnh lỗ liền trước lệnh 64');
  const c = congDon(X);
  assert.equal(c[75], Math.max(...c.slice(0, 76)), 'lệnh 75 là đỉnh từ đầu năm');
  // Ngưỡng 12 triệu bị vượt lần đầu đúng ở lệnh 200.
  let dau = 0; for (let i = 1; i <= N && !dau; i++) if (sut(c.slice(0, i + 1)) > NGUONG) dau = i;
  assert.equal(dau, 200);
});
test('Bài 51: bốn cách làm trong năm đã chơi', () => {
  gan(tong(chay(X, MAU.quyTrinh)), 7.8); gan(tong(chay(X, MAU.tat)), 0.8); gan(tong(chay(X, MAU.dao)), -9.1); gan(tong(chay(X, MAU.ke)), -8);
  gan(tong(X, 200, 210), 5); gan(tong(X, 200), -12.3);
  assert.ok(tong(chay(X, [...MAU.ke.slice(0, 6), 'dao']), 200) < 0, 'đặt ngược sau ngưỡng cũng lỗ');
  assert.equal(lenhBan(MAU.tat), 50); assert.equal(lenhBan(MAU.quyTrinh), 0);
  assert.equal(chay(X, ['ghi']).length, SU[1].tai);
});
test('Bài 51: một nghìn năm khác', () => {
  const r = Object.fromEntries(Object.entries(MAU).map(([k, m]) => [k, nhieuNam(m)]));
  gan(r.quyTrinh.tb, 19.4); gan(r.tat.tb, 14.3); gan(r.dao.tb, 6.1); gan(r.ke.tb, 3.1);
  assert.equal(r.tat.hon, 244); assert.equal(r.dao.hon, 171); assert.ok(r.ke.tb < r.dao.tb, 'không bao giờ can thiệp là tệ nhất');
  // Kỳ vọng tính tay: 200 lệnh × 0,1 trừ 0,5 lúc kẹt = 19,5; bỏ 50 lệnh mất thêm 5.
  gan(r.quyTrinh.tb, 19.5, 0.8); gan(r.tat.tb, 14.5, 0.8);
});
test('Bài 51: hai kiểu sai ở lần chạm ngưỡng', () => {
  gan(DUNG_OAN, 5, 1e-9); gan(CHAY_LIEU, 12.5, 1e-9);
  // Đo lại trên 1.000 năm: phần còn lại của năm nếu cứ chạy khi thuật toán hỏng thật.
  let s = 0; for (let i = 1; i <= 1000; i++) s += tong(motNam(i), 200); gan(-s / 1000, CHAY_LIEU, 0.7);
});
test('Bài 51: câu 8 trên 12', () => gan(binomTail(12, 8, 0.5), 0.194, 0.001));
test('Bài 51: tiến độ lưu dở', () => {
  assert.ok(ND.kiemVan({ chon: ['tat', 'dao', 'ghi', 'nho', 'tat', 'ghi', 'tat'], nam: true }) && !ND.kiemVan({ chon: ['x'] }));
});
const cuoiBuoc = (n) => C.khung(C.GIAY.slice(0, n).reduce((a, b) => a + b));
test('Bài 51: cảnh cắt lệnh khớp mô phỏng', () => {
  assert.deepEqual(C.SO.map((s) => Math.round(s.bo * 10) / 10), [-5.1, 6.5, 2.9, 5, -2.2]);
  gan(C.SO.reduce((a, s) => a + s.bo, 0), C.LO_MUON, 1e-9); gan(C.LO_MUON, tong(chay(X, MAU.quyTrinh)) - tong(chay(X, MAU.tat)), 1e-9);
  gan(C.SUT, sut(congDon(X.slice(0, 200))), 1e-9); assert.ok(C.SUT > NGUONG && C.QT[200] < C.VACH); gan(C.THEM, tong(X, 200), 1e-9);
  assert.equal(cuoiBuoc(1).den, 30); assert.equal(cuoiBuoc(2).den, 200); assert.equal(cuoiBuoc(3).sau, N);
});
