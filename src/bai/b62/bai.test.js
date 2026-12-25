import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dienBien, gio, lamDuoc, PHIEU, sachSe, TEP, TOT_NHAT, VIEC } from './mo-phong.js';
import ND from './noi-dung.js';
import * as CANH from './canh.js';

test('b62: ai cầm tệp thì làm được gì', () => {
  assert.deepEqual(lamDuoc(PHIEU.ca), { gia: true, xem: true, dat: true, lua: true, chay: true });
  assert.equal(lamDuoc(PHIEU['bo-secret']).dat, true, 'xóa một dòng vẫn lộ mã phiên');
  assert.deepEqual(lamDuoc(PHIEU.mau), { gia: false, xem: false, dat: false, lua: false, chay: true });
  assert.deepEqual(lamDuoc(['key', 'secret']), { gia: true, xem: true, dat: false, lua: false, chay: false });
  assert.ok(!lamDuoc(['key']).xem);
  assert.ok(sachSe(PHIEU.mau) && !sachSe(PHIEU.ca) && !sachSe([...PHIEU.mau, 'tk']) && !sachSe(PHIEU.mau.slice(1)));
  assert.deepEqual([PHIEU.mau.length, TEP.length - PHIEU.mau.length], [5, 4]);
});

test('b62: thời gian và tiền mất', () => {
  assert.equal(TOT_NHAT, 1200);
  const tot = dienBien(['xoaKhoa', 'soLenh']);
  assert.deepEqual([tot.mat, tot.phut, tot.xong], [1200, 3, true]);
  const vong = dienBien(['xoaTep', 'matKhau', 'tatMay', 'goi', 'soLenh']);
  assert.deepEqual([vong.mat, vong.phut, vong.xong], [7200, 13, true]);
  const som = dienBien(['soLenh', 'xoaKhoa']);
  assert.ok(som.chan && !som.xong, 'đóng vị thế trước khi chặn khóa thì phải đóng lại lần nữa');
  const hai = dienBien(['soLenh', 'xoaKhoa', 'soLenh']);
  assert.deepEqual([hai.mat, hai.phut, hai.xong], [1800, 4, true]);
  for (const x of dienBien(['xoaKhoa', 'xoaTep', 'matKhau', 'tatMay', 'soLenh']).dong.slice(1)) assert.ok(x.y && x.y === VIEC[x.k].sau, 'chặn rồi thì không kể lệnh lạ vẫn vào');
  for (const x of vong.dong.slice(0, 4)) assert.equal(x.y, VIEC[x.k].y);
  assert.ok(!dienBien(['xoaTep', 'matKhau', 'tatMay', 'soLenh']).chan);
  assert.equal(gio(tot.dong[1].gio), '10:06');
});

test('b62: key trong bài đều ghi rõ là giả, trang không có ô nhập', () => {
  for (const d of TEP.filter((x) => x.nhom !== 'chung')) assert.match(d.gia, globalThis.__CHIN_EN__ ? /FAKE/ : /GIA/);
  for (const f of ['./index.jsx', './index.en.jsx']) assert.ok(!/<input|type="password"|<textarea/.test(readFileSync(new URL(f, import.meta.url), 'utf8')));
});

test('b62: ba tham số ghi đúng tên và đúng dấu như file config của sách (tr. 256, p. 246)', () => {
  assert.deepEqual(TEP.slice(-3).map((d) => `${d.ten}=${d.gia}`), ['CUT_LOSS_THRESHOLD=-3', 'TAKE_PROFIT_THRESHOLD=4', 'MAX_ROUND=3']);
});

test('b62: dữ liệu lưu', () => {
  assert.ok(ND.kiemVan({ chang: 3, viec: ['xoaTep', 'xoaKhoa', 'soLenh'], gui: PHIEU.mau, cham: true, lan: 2 }));
  assert.ok(!ND.kiemVan({ viec: ['toString'] }) && !ND.kiemVan({ gui: ['la'] }) && !ND.kiemVan({ chang: 0 }));
});

const cuoiBuoc = () => CANH.GIAY.map((_, i) => CANH.khung(CANH.GIAY.slice(0, i + 1).reduce((a, b) => a + b)));
test('b62: cảnh khớp mô phỏng', () => {
  const [a, b, c] = cuoiBuoc();
  assert.equal(a.lenh, 1); assert.equal(b.ban, 1); assert.ok(TEP.some((d) => d.gia === `"${CANH.KEY}"`));
  assert.deepEqual([c.phut, c.mat, c.chan], [8, 4800, true]); assert.equal(c.mat, dienBien(CANH.VIEC_LAM).mat);
  assert.deepEqual(CANH.VIEC_LAM.map((k) => VIEC[k].dung), [false, false, false, true], 'chỉ việc cuối mới chặn được');
  assert.deepEqual(CANH.DOAN.map((d) => [d.tu, d.den]), [[0, 2], [2, 5], [5, 6], [6, 8]]);
});
