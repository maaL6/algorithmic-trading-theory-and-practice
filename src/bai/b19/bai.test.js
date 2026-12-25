import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cacKy, canMua, dapAn, DAY, DIEU_KIEN, ketQua, kyGia, LUC, MA, PE_BQ, phanDaVao, PHI_HD, QUY, SO_HD, SO_KY, theoThiTruong, tomTat, truot, VON } from './mo-phong.js';
import { HIEN_NAY } from '../../data/hien-nay.js';
import ND from './noi-dung.js';
import { DOT, GIAY, khung, VAO } from './canh.js';

const gan = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} khác ${b}`);
const luat = (id) => DIEU_KIEN.find((k) => k.id === id);

test('b19: ngưỡng chép đúng sách tr. 58', () => {
  assert.deepEqual([luat('thang').cu, luat('thang').moi, luat('von').cu, luat('von').moi], [3, 3, 2000, 2000]);
  assert.deepEqual([luat('gtgd').cu, luat('gtgd').moi, luat('kl').cu, luat('kl').moi], [8, 10, 100, 200]);
  assert.deepEqual([luat('fol').cu, luat('fol').moi], [80, null]);
  assert.deepEqual([luat('pe').cu, luat('pe').moi, PE_BQ], [42, 28, 14]);
});

test('b19: chỉ Biển được thêm, mỗi mã bị loại trượt đúng một dòng', () => {
  assert.deepEqual(Object.fromEntries(MA.map((m) => [m.id, dapAn(m)])), { nui: 'dat', bien: 'dat', rung: 'gtgd', may: 'von', gio: 'pe', sao: 'fol' });
  for (const m of MA) assert.ok(truot(m).length <= 1);
  // Tra nhầm cột thì Rừng và Gió lọt, Núi bị loại.
  const nham = MA.map((m) => ({ ...m, cu: !m.cu }));
  assert.deepEqual(nham.filter((m) => truot(m).length === 0).map((m) => m.id), ['bien', 'rung', 'gio', 'sao']);
  assert.deepEqual(truot(nham[0]), ['gtgd', 'kl', 'pe']);
});

test('b19: quỹ mua bao nhiêu và lãi theo lúc mua', () => {
  assert.equal(canMua, 500); gan(canMua / QUY.khop, 11.1, 0.02); gan(DAY, 0.0467, 1e-4);
  const t = Object.fromEntries(Object.keys(LUC).map((l) => [l, +(ketQua(l).tb * 100).toFixed(1)]));
  assert.deepEqual(t, { som: 2.9, baocao: 1.4, congbo: 0.4, cungquy: -2.7 });
  // Ít người tin báo cáo thì đợi báo cáo hơn mua sớm; nhiều người tin thì ngược lại.
  assert.ok(ketQua('baocao', 0.1).tb > ketQua('som', 0.1).tb && ketQua('baocao', 0.3).tb < ketQua('som', 0.3).tb);
  gan(ketQua('som', 0.1).tb, ketQua('som', 0.9).tb);
  for (const g of [0.1, 0.55, 0.9]) { assert.equal(phanDaVao(-16, g), g); assert.equal(phanDaVao(0, g), 1); assert.equal(phanDaVao(10, g), 0.5); }
});

test('b19: phòng hộ', () => {
  assert.equal(SO_HD * 1700 * HIEN_NAY['he-so-nhan-vn30'].so, VON);
  gan(PHI_HD, 0.00025, 1e-5);
  assert.ok(theoThiTruong(-0.08, false) < 0 && theoThiTruong(-0.08, true) > 0.04);
  const a = cacKy(), tran = tomTat(a.map((x) => x.tran)), ho = tomTat(a.map((x) => x.ho));
  assert.deepEqual([a.length, tran.lo, ho.lo], [SO_KY, 64, 38]);
  gan(tran.tb, ho.tb, 0.002); assert.ok(tran.te < ho.te);
  // “khoảng bốn phần mười” phải đúng cả khi chạy rất nhiều kỳ, không riêng 200 kỳ đem ra xem.
  const b = kyGia(100_000, 99), t = tomTat(b.map((x) => x.tran)), h = tomTat(b.map((x) => x.ho));
  for (const [x, y] of [[tran, ho], [t, h]]) gan(1 - y.lo / x.lo, 0.41, 0.02);
  gan(t.lo / 1e5, 0.32, 0.005); gan(h.lo / 1e5, 0.185, 0.005); gan(t.tb, h.tb, 0.001);
});

test('b19: số trong câu vận dụng', () => {
  assert.ok(9 >= 8 && 130 >= 100 && 82 >= 80 && 33 <= 3 * 12 && 33 > 2 * 12);
  gan(1e9 * 1.3 * 0.08, 104e6, 1); gan(1e9 * 1.3 * 0.08 - 1e9 * 0.08, 24e6, 1);
});

test('b19: ván chơi lưu lại được và rác bị từ chối', () => {
  assert.ok(ND.kiemVan({ dau: { nui: 'dat', rung: 'gtgd' }, nop: true, lan: ['som', 'baocao'], g: 0.55, ho: 'co', xemHo: 'khong' }));
  for (const x of [{ dau: { x: 'dat' } }, { dau: { nui: 'gi' } }, { lan: ['mai'] }, { g: 2 }, { ho: 1 }]) assert.ok(!ND.kiemVan(x));
});

test('b19: cảnh giải thích lấy đúng số của mô phỏng', () => {
  assert.deepEqual(DOT.map((d) => d.sai), [3, 1, 0]);
  for (const d of DOT) gan(d.o.reduce((a, x) => a + x) / d.o.length, ketQua(d.id).tb);
  for (const v of VAO) gan(v.gia + v.con, DAY * 100);
  const cuoi = khung(GIAY.reduce((a, b) => a + b));
  assert.ok(cuoi.hang.flat().every((x) => x === 1));
});
