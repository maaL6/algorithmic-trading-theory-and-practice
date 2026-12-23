import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chanBan, chanMua, haiNam, RO, SEED, soCan, THANG, thangXau, TIEN_COC, tienCoc, tong } from './mo-phong.js';
import ND from './noi-dung.js';

const gan = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} khác ${b}`);

test('Bài 13: bảng tr. 42 tính lại đúng', () => {
  gan(chanMua(0.1, 0.02), 60); gan(chanMua(-0.1, 0.02), -40);
  gan(chanBan(0.1, 5), -50); gan(chanBan(-0.1, 5), 50);
  gan(tong(0.1, 0.02, 1, 5), 10); gan(tong(-0.1, 0.02, 1, 5), 10);
  assert.equal(RO + TIEN_COC, 600);
});

test('Bài 13: beta 1 và 5 hợp đồng thì thị trường không đổi được kết quả, chỉ phần hơn kém mới đổi được', () => {
  for (let r = -15; r <= 15; r++) for (let a = -5; a <= 5; a++) gan(tong(r / 100, a / 100, 1, 5), a * 5);
});

test('Bài 13: beta 1,3 cần 6,5 hợp đồng, bán 6 hay 7 đều lệch 10 triệu', () => {
  gan(soCan(1.3), 6.5);
  const lech = (n) => tong(-0.1, 0.02, 1.3, n) - tong(0.1, 0.02, 1.3, n);
  gan(tong(-0.1, 0.02, 1.3, 5), -5); gan(tong(0.1, 0.02, 1.3, 5), 25);
  gan(lech(6), -10); gan(lech(7), 10);
  for (let n = 0; n <= 10; n++) assert.ok(Math.abs(lech(n)) >= 10 - 1e-9);
});

test('Bài 13: cọc 100 triệu, thị trường +10% thì phải nộp thêm 60 triệu', () => {
  const c = tienCoc(0.1);
  gan(c.con, 50); gan(c.can, 110); gan(c.nop, 60);
  assert.equal(tienCoc(-0.1).nop, 0);
});

test('Bài 13: leg short làm tháng tệ nhất nhẹ đi nhiều lần', () => {
  assert.equal(Math.round(thangXau(0)), -79);
  assert.equal(Math.round(thangXau(6)), -20);
  assert.equal(haiNam(SEED, 6).cong.length, THANG + 1);
  // Câu "rổ không có chân bán cuối cùng lãi hơn" đúng với mọi số hợp đồng người học có thể chốt.
  for (let n = 1; n <= 10; n++) assert.ok(haiNam(SEED, 0).cong[THANG] > haiNam(SEED, n).cong[THANG], `n=${n}`);
  for (let n = 0; n <= 10; n++) for (const v of haiNam(SEED, n).cong) assert.ok(v > -180 && v < 220, `n=${n} ra ngoài hình: ${v}`);
});

test('Bài 13: đáp số câu vận dụng', () => {
  gan(soCan(0.9, 800, 1200), 6);
  assert.equal(Math.round(soCan(1, 800, 1200)), 7); gan(soCan(1, 800, 1000), 8);
  assert.ok(ND.kiemVan({ lo: true, ca: 3, n: 0, nop: 0 }) && !ND.kiemVan({ n: 11 }) && !ND.kiemVan({ nop: 20 }));
});
