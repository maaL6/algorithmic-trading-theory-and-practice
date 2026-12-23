// Tính lại số tiền hụt của từng phương án từ tình huống của vòng đó.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import B from './noi-dung.js';

const von = (id) => Object.fromEntries(B.vong.find((v) => v.id === id).options.map((o) => [o.id, o.von]));
const khop = (id, m, sai = 1e-9) => { const v = von(id); assert.deepEqual(Object.keys(v).sort(), Object.keys(m).sort()); for (const k in m) assert.ok(Math.abs(v[k] - m[k]) <= sai, `${id}/${k}: ${v[k]} không gần ${m[k]}`); };
const DIEM = 0.1; // triệu đồng mỗi điểm mỗi hợp đồng

test('Vòng 1: thử mọi thứ tự của bốn tín hiệu, tìm ra 11 triệu', () => {
  const T = { P: [10, 4], Q: [20, 6], R: [-10, 1], S: [20, 0] };
  const di = (ds) => { let cho = 20, lai = 0; for (const k of ds) if (T[k][0] <= cho) { cho -= T[k][0]; lai += T[k][1]; } return lai; };
  const hoan = (a) => (a.length ? a.flatMap((x) => hoan(a.filter((y) => y !== x)).map((r) => [x, ...r])) : [[]]);
  const cao = Math.max(...hoan(['P', 'Q', 'R', 'S']).map(di));
  assert.equal(cao, 11); assert.equal(di(['R', 'P', 'Q']), cao);
  khop('x09-hang-doi', { 'r-truoc': 0, q: di(['Q']) - cao, p: di(['P']) - cao, s: di(['S']) - cao });
});

test('Vòng 2: lãi thuật toán cộng tiền cho thuê vốn thừa', () => {
  const lai = { 120: 72, 80: 69, 60: 54, 40: 33 }, tong = (k) => lai[k] + ((120 - k) / 20) * 9;
  assert.equal(Math.max(...Object.keys(lai).map(tong)), tong(80)); assert.equal(tong(80), 87);
  assert.equal(Object.keys(lai).sort((a, b) => lai[b] / b - lai[a] / a)[0], '60');
  khop('x09-muc-von', { 'tam-muoi': 0, 'sau-muoi': tong(60) - 87, du: tong(120) - 87, 'bon-muoi': tong(40) - 87 });
});

test('Vòng 3: A lãi 15, B lỗ 11', () => {
  assert.equal(15 - 11, 4);
  khop('x09-tach-so', { 'tat-b': 0, giu: 4 - 15, 'tat-het': 0 - 15, 'gap-doi': 8 - 15 });
});

test('Vòng 4: beta và cú rơi 5%', () => {
  const beta = (n) => (600 + n * 160) / 500, mat = (n) => beta(n) * 500 * 0.05;
  assert.deepEqual([beta(2), beta(1), beta(0)], [1.84, 1.52, 1.2]); assert.deepEqual([mat(2), mat(0)], [46, 30]);
  khop('x09-ha-beta', { 'dong-hai': 0, 'dong-mot': mat(0) - mat(1), 'cat-lo': mat(0) - mat(2), chan: mat(0) - mat(2) });
});

test('Vòng 5: phần tự làm ra của M', () => {
  const a = 14 - 1.5 * 12; assert.equal(a, -4);
  khop('x09-co-alpha', { chua: 0, rot: a * 3, nua: a * 1.5, ha: (a * 1.2 / 1.5) * 3 }, 0.5);
});

test('Vòng 6: 45 lệnh lãi 0,8 và 25 lệnh lỗ 1,2', () => {
  const tien = (d) => d * 3 * DIEM, that = tien(45 * 0.8 - 25 * 1.2), kt = tien(45 * 0.8), nhan = kt * 70 / 45;
  assert.ok(Math.abs(that - 1.8) < 1e-9 && Math.abs(kt - 10.8) < 1e-9 && Math.abs(nhan - 16.8) < 1e-9);
  khop('x09-hua-lai', { 'so-that': 0, 'kiem-thu': that - kt, nhan: that - nhan, tat: -that }, 0.5);
});

test('Vòng 7: 100 lệnh trong giờ nóng', () => {
  const n1 = 100 * (1 - 1.5) * DIEM, n2 = 100 * 0.5 * DIEM;
  assert.ok(Math.abs(n2 - 5) < 1e-9);
  khop('x09-gio-nong', { 'nhom-hai': 0, 'nhom-mot': n1 - n2, chia: (n1 + n2) / 2 - n2, ngung: -n2 });
});

test('Sai hết mọi vòng thì vốn vẫn chưa xuống dưới 0', () => {
  assert.ok(B.vong.reduce((s, v) => s + Math.min(...v.options.map((o) => o.von)), B.von.dau) >= 0);
});
