// Tính lại số vốn mất của từng phương án từ tình huống của vòng đó. Một điểm của một hợp đồng là 0,1 triệu đồng.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import B from './noi-dung.js';

const D = 0.1;
const von = (id) => Object.fromEntries(B.vong.find((v) => v.id === id).options.map((o) => [o.id, o.von]));
const dung = (id, mong) => { const v = von(id); assert.deepEqual(Object.keys(v).sort(), Object.keys(mong).sort()); for (const k in mong) assert.ok(Math.abs(v[k] - mong[k]) < 1e-9, `${id}/${k}: ghi ${v[k]}, tính ra ${mong[k]}`); };

test('Vòng 1: máy gửi lặp tới khi hết ký quỹ, giá ngược 10 điểm', () => {
  const mat = (nap) => Math.floor(nap / 29) * 10 * D;
  assert.ok(35 - mat(35) >= 29 && 29 - mat(29) < 29, '35 triệu còn chạy tiếp được, 29 triệu thì không');
  dung('x12-tran-tien', { 'ba-lam': -mat(35), 'hai-chin': -mat(29) - 2, 'mot-tram-hai': -mat(120), 'nam-tram': -mat(500) });
});

test('Vòng 2: cộng 201 giá rồi chia 200', () => {
  const tb = 1039.7;
  assert.equal(Math.round((tb * 201) / 200 * 10) / 10, 1044.9); assert.equal(1040 / 200, 5.2); assert.equal(1040 / 2000, 0.52);
  assert.ok(tb > 1036.5 && tb < 1042);
  dung('x12-trung-binh', { dem: 0, cho: -5, 'hai-nghin': -3 * 5, tru: -2 * 5 });
});

test('Vòng 3: 0,6 triệu mỗi phút', () => dung('x12-trang-theo-doi', { 'chi-doc': 0, chung: -20 * 0.6, 'mat-khau': -20 * 0.6, 'tu-khoa': -10 * 0.6 }));

test('Vòng 4: bán 15 trong khi chỉ có 10', () => {
  const giu = 10 - 5 - 5 - 5; assert.equal(giu, -5);
  const mat = (hd, phut) => hd * phut * D; // giữ bên bán, giá tăng 1 điểm mỗi phút
  dung('x12-ban-du', { 'mua-lai': 0, yen: mat(giu, 12), 'ban-not': mat(giu - 5, 12), 'khoi-dong': mat(giu, 6) });
});

test('Vòng 5: thắng 40%, cắt 4, chốt 6, phí 1', () => {
  const kv = (p, tp) => p * (tp - 1) - (1 - p) * (4 + 1), ngau = (tp) => 4 / (4 + tp), gan = (a, b, s = 1e-9) => assert.ok(Math.abs(a - b) < s, `${a} ${b}`);
  gan(ngau(6), 0.4); gan(kv(0.4, 6), -1); gan(kv(ngau(9), 9), -1);
  gan(5 / 10, 0.5); gan(5 / 13, 0.38, 0.006); gan(ngau(9), 0.31, 0.003);
  assert.equal(400 * 0.4, 160);
  // Lỗ 1 điểm mỗi vòng cách mức hòa hơn 4 lần sai số chuẩn của 400 vòng.
  assert.ok(1 / (Math.sqrt(0.4 * 0.6) * 10 / Math.sqrt(400)) > 4);
  dung('x12-bon-muoi-phan-tram', { ngung: 0, 'tam-vong': -8 * 20 * D, giu: -3 * 20 * D, 'chot-xa': -3 * 20 * D });
});

test('Vòng 6: mỗi hợp đồng trên bản mới mất 20 điểm', () => {
  const loi = (hd, diem = 20) => -hd * diem * D;
  dung('x12-doi-api', { 'song-song': loi(1), 'cuoi-tuan': loi(5), 'tuan-cuoi': loi(5) + loi(5, 10), tay: -5 * 3 * 1 * D * 8 });
});

test('Vòng 7: 120 vòng, lỗ 118 điểm', () => {
  assert.equal(-118 + 120, 2);
  dung('x12-buoc-tiep', { 'gia-thuyet': 0, 'do-lai': -120 * D, 'bo-het': -6 * 2, 'nguoi-quen': -5 * 20 * D });
});

test('Sai đúng một vòng nào cũng còn thắng được, chọn tệ nhất cả trận thì thua', () => {
  const r = (v) => v.options.find((o) => o.right).von, te = (v) => Math.min(...v.options.map((o) => o.von));
  const het = B.vong.reduce((s, v) => s + r(v), 100);
  assert.equal(het, 97);
  for (const v of B.vong) assert.ok(het - r(v) + te(v) >= 80, v.id);
  const nat = B.vong.reduce((s, v) => s + te(v), 100);
  assert.ok(nat < 80 && nat >= 0, 'thua cả trận thì vốn cũng không xuống dưới 0');
});
