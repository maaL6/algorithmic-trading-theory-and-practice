import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chay, loiTrenVon, MUC, nhoNhat, rong, SACH, taiMuc, TOI_DA, vonSach } from './mo-phong.js';
import { pct } from '../../core/format.js';

// Con số trong test viết kiểu Việt Nam; ở chế độ tiếng Anh thì đổi 33,33% thành 33.33%.
const so = (s) => (globalThis.__CHIN_EN__ ? s.replace(/[.,]/g, (c) => (c === ',' ? '.' : ',')) : s);

test('b46: ví dụ của sách, tr. 180–182', () => {
  assert.equal(rong(SACH), -10); assert.equal(vonSach(SACH), 80);
  assert.equal(pct(1 - 80 / 120, 2), so('33,33%'));
  assert.deepEqual([[0.2, 120], [0.198, 80], [0.19, 60]].map(([l, k]) => pct(loiTrenVon(l, k), 1)), ['20,0%', '29,7%', '38,0%'].map(so));
});

test('b46: 120 không bao giờ kẹt, 80 thì có', () => {
  assert.equal(3 * TOI_DA, 120); assert.ok(rong({ A: 40, B: 40, C: 40 }) > 80);
  for (const k of ['khac', 'giong']) assert.equal(taiMuc(k, 120).lo, 0);
});

test('b46: cả hai bộ ba cùng lãi 20%, cùng sụt 12% khi đủ vốn', () => {
  for (const k of ['khac', 'giong']) { const o = taiMuc(k, 120); assert.equal(pct(o.lai, 1), so('20,0%')); assert.equal(pct(o.sut, 1), so('12,0%')); }
});

test('b46: vốn nhỏ nhất bỏ lỡ không quá 5%', () => {
  assert.equal(nhoNhat('khac'), 70); assert.equal(nhoNhat('giong'), 100);
  for (const k of ['khac', 'giong']) for (let i = 1; i < MUC.length; i++) { const a = chay(k).theo[i - 1], b = chay(k).theo[i]; assert.ok(a.lo > b.lo && a.lai > b.lai && a.sut > b.sut); }
  assert.equal(pct(taiMuc('khac', 70).lo), '3%'); assert.equal(pct(taiMuc('giong', 70).lo), '16%');
  assert.ok(taiMuc('khac', 60).lo > 0.05 && taiMuc('giong', 90).lo > 0.05);
});

test('b46: lệnh bị bỏ đắt hơn lệnh trung bình, và lãi chia sụt không khá lên', () => {
  const s = taiMuc('khac', 60);
  assert.ok(1 - s.goc / 0.2 > 2.5 * s.lo);
  assert.ok(taiMuc('khac', 70).cungPhia > 0.8);
  assert.ok(taiMuc('khac', 70).lai / taiMuc('khac', 70).sut < 0.2 / 0.12);
});

test('b46: hình vẽ khớp với luật nhận lệnh', () => {
  for (const k of ['khac', 'giong']) for (const K of MUC) for (const v of taiMuc(k, K).giu) assert.ok(Math.abs(v) <= K);
  assert.ok(taiMuc('khac', 70).cam.length > 0 && taiMuc('giong', 70).cam.length > taiMuc('khac', 70).cam.length);
});

test('b46: phép tính trong câu vận dụng và hạn mức gửi lệnh', () => {
  assert.equal(vonSach({ A: 15, B: -35 }), 50); assert.equal(Math.abs(rong({ A: 15, B: -35 })), 20);
  // Với vốn 20: B short thêm thì vượt, còn A long thêm lại làm net position nhỏ đi.
  assert.ok(Math.abs(rong({ A: 15, B: -36 })) > 20 && Math.abs(rong({ A: 16, B: -35 })) < 20);
  assert.ok(50_000 / 50 / 60 < 17 && 50_000 / 50 / 60 > 16);
});

test('b46: cảnh cộng vị thế đúng và dùng chung số bỏ lỡ với phần thử', async () => {
  const C = await import('./canh.js');
  assert.equal(C.noi(SACH).at(-1)[1], -10); assert.equal(C.noi(C.CUNG).at(-1)[1], 120); assert.equal(C.VON, 80); assert.equal(C.K, nhoNhat('khac'));
  for (const k of C.NHOM) assert.equal(C.nam(k).lo, taiMuc(k, 70).lo);
  assert.deepEqual(C.khung(C.GIAY.reduce((a, b) => a + b)).den, [79, 79]);
});
