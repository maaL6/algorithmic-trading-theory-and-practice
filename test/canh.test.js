// Cảnh giải thích: số trong từng khung phải là số của mô phỏng, và cuối mỗi bước phải là một hình đọc được.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { mua } from '../src/bai/b08/mo-phong.js';
import { chayNgay, MAY, ngay, PHI, SEED, TAY, tungLenh } from '../src/bai/b01/mo-phong.js';
import { demMu, SU_THAT, TONG } from '../src/bai/b29/mo-phong.js';
import { loThang } from '../src/bai/b21/mo-phong.js';
import { losers, typicalReturn } from '../src/sim/kelly.js';
import { doan, em, ra } from '../src/core/nhip.js';

const goc = new URL('../src/bai/', import.meta.url), gan = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} khác ${b}`);
const co = readdirSync(goc).filter((d) => existsSync(new URL(`${d}/canh.js`, goc)));
const C = Object.fromEntries(await Promise.all(co.map(async (d) => [d, await import(new URL(`${d}/canh.js`, goc))])));
const CHU = Object.fromEntries(await Promise.all(co.map(async (d) => { const m = await import(new URL(`${d}/canh-chu.js`, goc)); return [d, m.CHU ?? (d === 'b45' ? m.chu(3) : m.chu({ guess: null, play: {} }))]; })));
const cuoi = (d) => C[d].GIAY.reduce((a, s) => [...a, (a.at(-1) ?? 0) + s], []).map((t) => C[d].khung(t));
const phang = (x) => (typeof x === 'number' ? [x] : x && typeof x === 'object' ? Object.values(x).flatMap(phang) : []);

test('các hàm nhịp đi từ 0 tới 1 và không vượt ra ngoài', () => {
  for (const f of [em, ra, (p) => doan(p, 0, 1)]) { gan(f(0), 0); gan(f(1), 1); let truoc = 0; for (let p = 0; p <= 1; p += 0.01) { assert.ok(f(p) >= truoc - 1e-12); truoc = f(p); } }
  assert.equal(doan(-5, 0, 1), 0); assert.equal(doan(9, 0, 1), 1);
});

for (const d of co) test(`${d}: cảnh dài vừa phải, đủ câu, không có khung hỏng`, () => {
  const { GIAY, khung } = C[d], dai = GIAY.reduce((a, b) => a + b);
  assert.ok(dai >= 8 && dai <= 19, `cảnh dài ${dai} giây`);
  assert.equal(CHU[d].length, GIAY.length);
  for (const c of CHU[d]) assert.ok(c.length > 60 && c.length < 260 && !/NaN|undefined|Infinity/.test(c), c);
  for (let t = 0; t <= dai; t += 0.05) for (const x of phang(khung(t))) assert.ok(!Number.isNaN(x), `giây ${t}`);
});

test('b21: bậc 5 lỗ 100 điểm, bậc 10 lỗ 450 điểm, xếp lại vẫn đủ 45 ô', () => {
  const [a, b, c] = cuoi('b21');
  gan(a.lo, loThang(5)); assert.equal(a.o.length, 10); gan(b.lo, loThang(10)); assert.equal(b.o.length, 45); assert.equal(b.xep, 0);
  gan(c.lo, 450); assert.equal(new Set(c.o.map((o) => `${o.cot}/${o.bac}`)).size, 45); assert.equal(Math.max(...c.o.map((o) => o.cot)), 4);
});
test('b45: vốn của cặp thắng thua và số desk lỗ khớp mô phỏng', () => {
  const [a, b, c] = cuoi('b45');
  gan(a.von, 1 + typicalReturn(5), 1e-9); gan(b.L, 2.17, 0.005); assert.equal(b.lo, 25); assert.equal(losers(1), 9); assert.equal(c.L, 5); assert.equal(c.lo, 131);
  gan(C.b45.khung(1.4).von, 1.1, 1e-9); gan(C.b45.khung(2.8).von, 0.9988, 1e-6);
});
test('b13: tổng cộng đứng yên suốt bước 1, chỉ đổi khi rổ đổi, thiếu 60 triệu margin', () => {
  for (let t = 0; t <= C.b13.GIAY[0]; t += 0.1) gan(C.b13.khung(t).tong, 10);
  const [a, b, c] = cuoi('b13');
  gan(a.mua, 60); gan(a.ban, -50); gan(b.tong, -10); gan(c.lai, 60); gan(c.coc.nop, 60); gan(c.coc.con, 50); gan(c.coc.can, 110);
});
test('b01: lãi lỗ mỗi lệnh trong cảnh và 40 ô trong phần thử cộng lại đúng ngày hôm qua', () => {
  for (const q of ['mot', 'hai']) {
    const ds = ngay(SEED, q), x = C.b01.QT[q];
    gan(x.laiMay, chayNgay(ds, MAY).diem / 40); gan(x.laiTay, chayNgay(ds, TAY).diem / 40); gan(x.ban - x.may - PHI, x.laiMay);
    gan(tungLenh(ds, MAY).reduce((a, b) => a + b), chayNgay(ds, MAY).diem);
  }
  assert.ok(C.b01.QT.mot.laiMay > 0 && C.b01.QT.mot.laiTay < 0 && C.b01.QT.hai.laiMay < C.b01.QT.hai.laiTay);
});
test('b08: mua đủ 5 triệu, tiền trả thêm trong cảnh là của mô phỏng', () => {
  const [a, b, c] = cuoi('b08');
  gan(a.con, 0); gan(a.them, mua('gap').them, 1); gan(b.con, 3.75); gan(c.con, 0); gan(c.them, mua('twap').them, 1); assert.equal(c.x.phien, 20);
  for (const k of ['gap', 'twap', 'pov']) { const m = mua(k); assert.equal(m.khop.length, m.phien); gan(m.tra.at(-1), m.them, 1); gan(m.khop.reduce((s, g, i) => s + (g - 80000) * (m.da[i + 1][1] - m.da[i][1]) * 1e6, 0), m.them, 10); }
});
test('b29: gửi lại thì hai quầy có hai lệnh, hỏi trước thì quầy nào cũng một lệnh', () => {
  const [a, b, c] = cuoi('b29');
  assert.equal(a.im, 1); assert.deepEqual(b.hang.map((h) => h.lenh), [2, 2, 1]); assert.deepEqual(c.hang.map((h) => h.lenh), [1, 1, 1]);
  assert.equal(b.hang.filter((h) => h.lenh === 2).reduce((s, h) => s + SU_THAT[h.id].lan, 0), demMu('gui-lai').doi); assert.equal(TONG, 1000);
});
test('b24, b28, b30, b39, b42, b59: số trong cảnh là số của mô phỏng', async () => {
  const m = async (d) => import(new URL(`${d}/mo-phong.js`, goc)), g = (d, i) => cuoi(d)[i];
  const b24 = await m('b24'); gan(C.b24.MAT.cho.that, -16.2); assert.deepEqual(C.b24.CAN, [Math.round(b24.hoa(0.3) * 100), Math.round(b24.hoa(0.9) * 100)]); assert.equal(Math.round(g('b24', 2).o), C.b24.CAN[1]);
  gan(g('b28', 1).lech, C.b28.LECH.dai, 0.1); assert.ok(C.b28.LECH.ngan < 0.5);
  const b30 = await m('b30'); assert.equal(b30.MA[C.b30.NHAT_NHI], 'X1'); assert.equal(b30.MA[C.b30.KIP_NHAT], 'X2'); g('b30', 2).thanh.forEach((v, i) => gan(v, C.b30.KIP[i]));
  assert.ok(C.b39.CUOI.cham < C.b39.CUOI.sua && C.b39.CUOI.sua < C.b39.CUOI.giay);
  gan(C.b42.S.total, 5.7e6); gan(C.b42.LAT.reduce((s, a) => s + a.kl * a.them, 0), C.b42.S.delay + C.b42.S.trading); gan(C.b42.THIEU * C.b42.LO, C.b42.S.opportunity);
  gan(C.b59.TONG_TY, -175); gan(C.b59.DAY, -12.9);
});
