// Tính lại số vốn mất của từng phương án từ tình huống của vòng đó.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import B from './noi-dung.js';
import { THANG, quyCan } from './mo-phong.js';
import { PHI_THAT, TRUOT_THAT } from '../../sim/ban.js';

const D = 0.1; // một điểm của một hợp đồng, triệu đồng
const von = (id) => Object.fromEntries(B.vong.find((v) => v.id === id).options.map((o) => [o.id, o.von]));
const khop = (id, mong) => { const v = von(id); assert.deepEqual(Object.keys(v).sort(), Object.keys(mong).sort()); for (const [k, x] of Object.entries(mong)) assert.ok(Math.abs(v[k] - x) < 0.5, `${id}/${k}: ghi ${v[k]}, tính ra ${x}`); };
const HAO = PHI_THAT + TRUOT_THAT;

test('Vòng 1: đặt ngược một thuật toán chỉ thua vì phí', () => {
  const truocPhi = -1 + HAO, nguoc = -truocPhi - HAO;
  assert.ok(Math.abs(HAO - 0.95) < 1e-9 && Math.abs(nguoc + 0.9) < 1e-9);
  khop('x10-dao-chieu', { khong: 0, dao: 200 * nguoc * D, nua: 100 * nguoc * D, tang: 300 * nguoc * D });
});

test('Vòng 2: 3.200 người chia đôi năm lần', () => {
  assert.equal(3200 / 2 ** 5, 100);
  khop('x10-nam-tin', { 'bao-nhieu': 0, tra: -15, 'them-hai': -15 / 4, theo: -60 * HAO * D });
});

test('Vòng 3: lãi 1,1 điểm trên phần mềm thành lỗ 0,15 điểm', () => {
  const that = 1.1 - HAO - 0.3;
  khop('x10-cai-dat', { 'cai-lai': 0, chay: 120 * 10 * that * D, 'tru-phi': 120 * 10 * that * D, nua: 120 * 5 * that * D });
});

test('Vòng 4: công của bàn bằng 10% số tiền khách được lợi', () => {
  const a = 40_000 * (0.009 - 0.005) * 0.1, b = 60 * 1 * 0.1;
  assert.ok(Math.abs(a - 16) < 1e-9);
  khop('x10-suat-cuoi', { a: 0, b: b - a, c: -a, chia: b / 2 - a });
});

test('Vòng 5: quỹ tiền sống', () => {
  assert.equal(THANG.reduce((s, x) => s + x, 0) / 12, 40);
  assert.deepEqual(THANG.slice(4, 7), [-40, 10, -30]);
  const can = quyCan(THANG, 30);
  assert.equal(can, 150);
  khop('x10-quy-song', { du: 0, khong: -0.1 * can, song: -0.1 * (can - 90), lo: -0.1 * (can - 60) });
});

test('Vòng 6: cỡ lệnh bằng 4 triệu chia khoảng cắt lỗ', () => {
  const co = (k) => Math.floor(4 / (k * D) + 1e-9), mat = (k, dung) => -co(k) * (dung + 1) * D;
  assert.deepEqual([10, 8, 13.3, 0.4].map(co), [4, 5, 3, 100]);
  khop('x10-chia-nho', { chan: 0, 'toi-thieu': mat(1, 1), try: mat(0.4, 0.4), 'nhat-ky': mat(0.4, 0.4) });
});

test('Vòng 7: 30 lệnh sửa tay so với để yên', () => {
  const may = 14, tay = -6, dangLe = 6;
  assert.equal(may + tay, 8); assert.equal(may + dangLe, 20);
  const moiLenh = (dangLe - tay) / 30;
  khop('x10-so-pha', { 'chay-lai': 0, tat: -(may + dangLe), 'de-yen': -30 * moiLenh, 'sua-them': -60 * moiLenh });
});
