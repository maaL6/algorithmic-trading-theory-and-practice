import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BEN, chay, CON, DAO, GIU, HAT, LUAT, namGia, PHI, PHI_DIEM, PHI_VONG, PHIEN, TB, uocTinh, viThe, VON } from './mo-phong.js';
import { PHI_THAT, TRUOT_THAT } from '../../sim/ban.js';
import ND from './noi-dung.js';
import { GIA, GIAY, khung, LAI, NAM, SO, TONG, TU } from './canh.js';

test('b58: bảng trung bình 1.000 năm in trên màn hình', () => {
  for (const con of CON) for (const l of LUAT) {
    let lai = 0, thang = 0;
    for (let i = 1; i <= 1000; i++) { const k = chay(i * 31 + 7, con, l); lai += k.lai; thang += k.lai > 0; }
    assert.ok(Math.abs(lai / 1000 - TB[con][l][0]) <= 0.5, `${con} ${l}: ${lai / 1000}`);
    assert.ok(Math.abs(thang / 1000 - TB[con][l][1]) <= 0.0051, `${con} ${l}: ${thang / 1000}`);
    if (con === 0.15 && l !== 'ngay') assert.equal(Math.round(TB[con][l][1] * 10), 8); // “khoảng 8 trong 10 năm”
  }
});

test('b58: năm vẽ trên hình không lệch xa mức trung bình, và câu chữ khớp dấu', () => {
  for (const con of CON) for (const l of LUAT) {
    const k = chay(HAT, con, l);
    assert.ok(Math.abs(k.lai - TB[con][l][0]) < 25, `${con} ${l}: ${k.lai}`);
    assert.equal(Math.sign(k.lai), Math.sign(TB[con][l][0]));
    assert.ok(Math.min(...k.duong) > -400 && Math.max(...k.duong) < 1000, 'đường không ra khỏi hình');
  }
  // Không còn tác dụng thì phần lỗ của luật sáng hôm sau xấp xỉ đúng tiền phí.
  assert.equal(chay(HAT, 0, 'mai').phi, 190);
  assert.ok(Math.abs(-TB[0].mai[0] - 190) < 10);
  assert.ok(Math.abs(-TB[0].ba[0] - chay(HAT, 0, 'ba').phi) < 10, 'luật đợi ba phiên cũng vậy');
  for (const l of ['mai', 'ba']) assert.ok(TB[0][l][0] < TB[0.05][l][0] && TB[0.05][l][0] < 0 && TB[0.15][l][0] > 0);
});

test('b58: phí mỗi phiên và cỡ vốn', () => {
  assert.equal(VON, 1e9);
  assert.equal(PHI_DIEM, PHI_THAT + TRUOT_THAT); // 0,25 + 0,7 điểm, cùng mức với bàn của người học
  assert.equal(PHI_VONG, 760000);
  assert.ok(Math.abs(PHI * VON - PHI_VONG) < 1e-6);
});

test('b58: dòng tiền bền như đã khai, và tương quan sang ngày mai đúng bằng giả định', () => {
  for (const con of CON) {
    let sF = 0, sFF = 0, sG = 0, n = 0, g2 = 0;
    for (let h = 1; h <= 800; h++) { const { F, gia } = namGia(h, con); for (let t = 1; t < F.length; t++) { sF += F[t] ** 2; sFF += F[t] * F[t - 1]; sG += F[t - 1] * gia[t]; g2 += gia[t] ** 2; n++; } }
    assert.ok(Math.abs(sFF / sF - BEN) < 0.01);
    assert.ok(Math.abs(Math.sqrt(g2 / n) - DAO) < 1e-4);
    assert.ok(Math.abs(sG / n / DAO - con) < 0.01, `${con}: ${sG / n / DAO}`);
  }
});

test('b58: luật chỉ dùng số của ngày trước, trừ luật cùng ngày', () => {
  const { F } = namGia(3, 0), G = F.slice(); G[100] = -G[100];
  assert.equal(viThe(F, 100, 'mai'), viThe(G, 100, 'mai'));
  assert.equal(viThe(F, 100, 'ba'), viThe(G, 100, 'ba'));
  assert.notEqual(viThe(F, 100, 'ngay'), viThe(G, 100, 'ngay'));
  assert.equal(chay(HAT, 0, 'mai').duong.length, PHIEN + 1);
});

test('b58: ước tính ở tr. 228–229 và các câu vận dụng', () => {
  assert.equal(GIU, 8465 + 5494 + 447 + 106);
  assert.equal(Math.round(uocTinh(0.7, 950)), 965);
  assert.equal(Math.round(uocTinh(0.7, 1275)), 1295);
  assert.equal(Math.round(uocTinh(1, 950)), 1379);
  assert.equal(Math.round((800e3 / (0.49 * 20e6)) * 1000) / 10, 8.2);
  assert.equal(Math.round((2e6 / (0.49 * 1e9)) * 1000) / 10, 0.4);
  const mot = 1200 * 100_000;
  assert.deepEqual([0.3, 0.5, 0.7, 1].map((h) => Math.round((h * 20000 * mot) / 1e9)), [720, 1200, 1680, 2400]);
});

test('b58: ván lưu', () => {
  assert.ok(ND.kiemVan({ luat: 'mai', da: ['ngay', 'mai'], con: 0.05, thuCon: [0, 0.05], h: 0.35000000000000003, that: true, cham: true }));
  assert.ok(!ND.kiemVan({ con: 0.1 }) && !ND.kiemVan({ da: ['x'] }) && !ND.kiemVan({ h: 2 }));
});

test('b58: lãi lỗ sáu phiên trong cảnh giải thích là một đoạn của đúng năm trong bài', () => {
  for (const l of ['ngay', 'mai']) {
    const { duong, lai } = chay(HAT, 0, l), a = TU - 3; // phiên đầu của năm là t = 3
    assert.ok(Math.abs(duong[a + SO] - duong[a] - TONG[l]) < 1e-9); assert.equal(NAM[l], lai);
    LAI[l].forEach((x, i) => assert.ok(Math.abs(duong[a + i + 1] - duong[a + i] - x) < 1e-9));
  }
  assert.ok(TONG.ngay > 0 && TONG.mai < 0 && GIA.length === SO + 1);
  assert.equal(khung(GIAY[0] + GIAY[1]).lui, 1); assert.equal(khung(99).lui, 0); assert.equal(khung(99).kq, SO);
});
