import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rng } from '../../core/rng.js';
import { BOT, chamCap, CO, coGioi, congDon, DAU, hoaVon, kyVong, lenhCuaBot, motLenh, PHI, SO_BOT, thangNgauNhien, TONG, tuongBot } from './mo-phong.js';
import { HIEN_NAY } from '../../data/hien-nay.js';
import ND from './noi-dung.js';

const gan = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} khác ${b}`);

test('b18: giá đi thật từng nấc 0,1 điểm cho đúng tỷ lệ cắt lỗ ÷ (chốt lời + cắt lỗ)', () => {
  for (const [a, b] of [[1, 19], [3, 3], [2, 1]]) {
    const r = rng(a * 7 + b), n = 3000;
    let w = 0;
    for (let i = 0; i < n; i++) if (motLenh(r, a, b)) w++;
    const p = thangNgauNhien(a, b);
    gan(w / n, p, 4 * Math.sqrt((p * (1 - p)) / n));
  }
});

test('b18: 20 trên 20 và nhóm bot xanh', () => {
  gan(thangNgauNhien(BOT.loi, BOT.lo), 0.95);
  gan(0.95 ** 20, 0.358, 0.001);          // "khoảng 36%", "khoảng một phần ba"
  gan(0.5 ** 20, 1e-6, 1e-7);             // phiếu "một phần triệu"
  const T = tuongBot();
  assert.equal(T.bot.length, SO_BOT); assert.equal(T.dep.length, 355); assert.equal(T.sauLai, 46);
  gan(T.dep.length / SO_BOT, 0.95 ** 20, 0.03);
  // Ô đỏ nào cũng đang lỗ, ô xanh nào cũng đang lãi.
  for (const x of T.bot) { const v = congDon(lenhCuaBot(x.b, DAU))[DAU]; assert.equal(v > 0, x.dau === DAU); }
  // Bot số 12 gần mức trung bình của nhóm.
  assert.equal(T.dep[5].b, 12); gan(T.dep[5].sau, T.sauTb, 5);
  gan(T.sauTb, -(TONG - DAU) * PHI, 10);
});

test('b18: phí, hòa vốn và lệnh thua', () => {
  assert.equal(HIEN_NAY['tong-phi-phai-sinh-mot-vong'].so, PHI);
  assert.equal(Math.round((BOT.lo + PHI) / (BOT.loi - PHI)), 34);
  gan(hoaVon(1, 19), 0.972, 0.0006);
  gan(hoaVon(1, 1), 0.715); gan(hoaVon(8, 8), 0.526875);
  for (const [a, b] of [[1, 19], [5, 5], [10, 1]]) gan(kyVong(thangNgauNhien(a, b), a, b), -PHI);
});

test('b18: không cặp nào trên thanh kéo làm bot ngẫu nhiên có lãi', () => {
  for (let a = 1; a <= 10; a++) for (let b = 1; b <= 20; b++) gan(chamCap(a, b).tb, -PHI, 0.13);
});

test('b18: bot thắng 56% chỉ sống từ mức 4 điểm', () => {
  assert.deepEqual(CO.map((t) => +coGioi(t).toFixed(2)), [-0.31, -0.19, 0.05, 0.53]);
});

test('b18: số trong câu vận dụng', () => {
  gan(hoaVon(2, 4, 0.4), 0.7333, 1e-3); gan(4.4 / 1.6, 2.75); gan(4 / 6, 0.667, 1e-3);
  gan(kyVong(0.9, 1, 9, 0.4), -0.4); gan(kyVong(0.45, 4, 3, 0.4), -0.25); gan(kyVong(0.45, 4, 3, 0), 0.15);
  gan(thangNgauNhien(1, 9), 0.9);
  assert.equal(Math.round(100e6 * 0.003 - 100e6 * 0.0035), -50_000);
});

test('b18: ván chơi lưu lại được và rác bị từ chối', () => {
  assert.ok(ND.kiemVan({ tha: true, hd: 0, xem: 6, cap: [[3, 6], [10, 20]], co: [1, 4] }));
  for (const x of [{ tha: 1 }, { hd: 2 }, { cap: [[0, 5]] }, { cap: [[1]] }, { co: [3] }]) assert.ok(!ND.kiemVan(x));
});

test('b18: cảnh giải thích khớp công thức', async () => {
  const { CAN, DUOC, GIAY, HOA, khung, LIEN, MAT, TRAM } = await import('./canh.js');
  const a = khung(GIAY[0]), c = khung(GIAY[0] + GIAY[1] + GIAY[2]);
  assert.deepEqual([a.thang, a.thua], [19, 1]); assert.equal(CAN, 34); assert.ok(Math.abs(CAN * DUOC - MAT) < 0.1);
  assert.ok(Math.abs(LIEN - 0.36) < 0.005 && Math.abs(HOA - 0.9715) < 1e-9);
  assert.ok(Math.abs(TRAM.mat - TRAM.duoc - TRAM.phi) < 1e-9, 'phần thiếu đúng bằng phí'); assert.equal(c.thuaTram, TRAM.thua);
});
