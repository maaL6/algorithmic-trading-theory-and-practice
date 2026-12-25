import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DICH, HAN_CS, hopLe, motNam, NHAT, PHI, PHI_NAY, PHIEU, tong, tuan } from './mo-phong.js';
import ND from './noi-dung.js';
import { HIEN_NAY } from '../../data/hien-nay.js';

const gan = (a, b, s = 1e-9) => assert.ok(Math.abs(a - b) <= s, `${a} khác ${b}`);
test('b10: số của sách', () => { gan(PHI.ps / PHI.cs, 0.343, 0.001); gan(PHI.cs / PHI.ps, 2.92, 0.01); assert.equal(HAN_CS, 125); gan(PHI.ps * 0.2, 0.024); });
test('b10: từng thuật toán ở từng thị trường', () => {
  gan(motNam('a', 'ps').gop, 40); gan(motNam('a', 'ps').phi, 60); gan(motNam('a', 'ps').con, -20);
  assert.equal(motNam('a', 'cs').vong, 125); gan(motNam('a', 'cs').con, -33.75);
  gan(motNam('b', 'ps').con, 13); gan(motNam('b', 'cs').con, -10); gan(motNam('c', 'cs').con, 14.6); assert.equal(motNam('c', 'ps').con, 0);
});
test('b10: bốn phiếu và cách xếp lãi nhất', () => {
  gan(tong(PHIEU['ca-ba']), -7); gan(tong(PHIEU.ab), 7.6); gan(tong(PHIEU.b), 27.6); gan(tong(PHIEU['a-cs']), -6.15); gan(NHAT, 27.6);
});
test('b10: một tuần chỉ quay được hai vòng cổ phiếu', () => {
  assert.ok(hopLe([5, 9])); assert.ok(!hopLe([4])); assert.ok(!hopLe([5, 8]));
  assert.equal(tuan([5]).tu, 9); assert.ok(tuan([7]).het); assert.ok(tuan([5, 9]).het);
  assert.ok(3 * PHI.ps > PHI.cs && 2 * PHI.ps < PHI.cs);
});
test('b10: số vòng không cứu được A khi lãi mỗi vòng không vượt phí', () => {
  for (let v = 50; v <= 1000; v += 50) for (const l of [0.04, 0.08, 0.12]) assert.ok(v * (l - PHI.ps) < DICH);
  gan(motNam('a', 'ps', { vong: 1000, lai: 0.13 }).con, 10, 1e-6);
});
test('b10: phí hiện nay khớp mục số liệu, và cách xếp lãi nhất vẫn là B phái sinh, C cổ phiếu, bỏ A', () => {
  assert.match(HIEN_NAY['tong-phi-co-phieu-mot-vong'].nay, /0[.,]40%/); assert.match(HIEN_NAY['tong-phi-phai-sinh-mot-vong'].nay, /0[.,]15%/);
  gan(HIEN_NAY['tong-phi-co-phieu-mot-vong'].so * 100, PHI_NAY.cs);
  const c = (id, cho) => motNam(id, cho, { phi: PHI_NAY[cho] }).con;
  gan(c('a', 'ps'), -35); gan(c('b', 'ps'), 10); gan(c('c', 'cs'), 14.4); assert.ok(c('a', 'cs') < 0 && c('b', 'cs') < 0);
});
test('b10: câu ai trả nhiều phí hơn', () => { gan(200 * PHI.ps, 24); gan(40 * PHI.cs, 14); assert.equal(Math.round(14 / PHI.ps), 117); });
test('b10: ván chơi do bài ghi ra thì đọc lại được', () => {
  assert.ok(ND.kiemVan({ xep: PHIEU.b, lan: [PHIEU.b], ban: [5, 9], hut: null, quay: 10, v: 1000, l: 0.3, cuu: true })); assert.ok(!ND.kiemVan({ ban: [2] }));
});

test('b10: cảnh dùng đúng số của tuần và của cả năm', async () => {
  const C = await import('./canh.js'), cuoi = C.khung(C.GIAY.reduce((a, b) => a + b));
  // Đoạn cầm cổ phiếu phải bán đúng những buổi bán được, và mỗi tuần A làm 10 round trip phái sinh.
  assert.ok(hopLe(C.TUAN.cs.map(([, ra]) => Math.floor(ra)))); assert.equal(C.TUAN.ps.length, 500 / 50);
  gan(C.PHI_TUAN.cs, 0.7); gan(C.PHI_TUAN.ps, 1.2); gan(C.NAM.a.con, -20); gan(C.NAM.b.con, 13);
  assert.equal(cuoi.a, 500); assert.equal(cuoi.b, 100); assert.ok(C.khung(C.GIAY[0]).roi.ps.every((r) => r === 1));
});
