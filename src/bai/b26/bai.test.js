import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chayThu, GOI, MA_TT, NGAN_SACH, pe, Q, THUAT_TOAN, thua, tong } from './mo-phong.js';
import * as C from './canh.js';
import ND from './noi-dung.js';

test('b26: đủ gói bắt buộc thì chạy, thiếu gói nào cũng hỏng', () => {
  for (const m of MA_TT) {
    const can = THUAT_TOAN[m].can;
    assert.equal(chayThu(m, can).trang, 'chay');
    assert.ok(tong(can) <= NGAN_SACH, `${m} phải mua nổi`);
    for (const g of can) assert.notEqual(chayThu(m, can.filter((x) => x !== g)).trang, 'chay', `${m} thiếu ${g}`);
  }
  assert.equal(GOI.length, 9);
  assert.ok(tong(GOI.map((g) => g.id)) > NGAN_SACH, 'không mua được hết');
  assert.deepEqual(MA_TT.map((m) => THUAT_TOAN[m].can.length), [1, 3, 2]);
});

test('b26: gói thừa không đổi kết quả, và gói nên có không bị tính thừa', () => {
  assert.deepEqual(chayThu('da', ['TT', 'VM', 'NN']).dong, chayThu('da', ['TT']).dong);
  assert.deepEqual(thua('da', ['TT', 'NB', 'CT']), ['NB', 'CT']);
  assert.deepEqual(thua('manh', ['TT', 'CS', 'CT', 'HH']), ['HH']);
  // Mua kín 75 điểm cho cả ba bằng cùng ba gói "giá, báo cáo, cổ tức" thì thuật toán thứ ba vẫn dừng vì thiếu chỉ số.
  assert.equal(chayThu('manh', ['TT', 'BC', 'CT']).trang, 'dung');
});

test('b26: P/E của mã Q trước và sau khi chia cổ phiếu thưởng 1:1', () => {
  assert.equal(pe(Q.giaCu, Q.laiCu), 10);
  assert.equal(pe(Q.giaMoi, Q.laiCu), 5);
  assert.equal(pe(Q.giaMoi, Q.laiMoi), 10);
  assert.equal(Q.giaMoi * 2, Q.giaCu);
  assert.equal(chayThu('re', ['TT', 'BC']).trang, 'nham');
});

test('b26: ván lưu', () => {
  assert.ok(ND.kiemVan({ dang: 're', gio: { da: ['TT'], re: [] }, chay: { da: ['TT', 'NB'] }, lan: 3 }));
  assert.ok(!ND.kiemVan({ gio: { da: ['XX'] } }) && !ND.kiemVan({ gio: { la: ['TT'] } }) && !ND.kiemVan({ chay: { da: ['TT', 'TT'] } }));
});

test('b26: cảnh dừng, mua nhầm rồi chạy đúng, P/E 10, 5, 10', () => {
  assert.deepEqual(C.RA, ['dung', 'nham', 'chay']); assert.deepEqual(C.PE, { truoc: 10, sai: 5, dung: 10 });
  const [a, b, c] = [4, 10, 15].map(C.khung);
  assert.deepEqual([a.xep, a.gia], [0, Q.giaCu]); assert.equal(pe(b.gia, b.lai), 5); assert.equal(pe(c.gia, c.lai), 10);
  assert.deepEqual([b.gia, b.lai, c.gia, c.lai], [Q.giaMoi, Q.laiCu, Q.giaMoi, Q.laiMoi]);
});
