import { test } from 'node:test';
import assert from 'node:assert/strict';
import { A, LAI, LUOT, N, O_DINH, O_SACH, O_VUNG, SUT, TONG, diem, dongHang, hang, ke4, leoDoi, nhich, oCua, so, tb9, thaLeo, totNhat, uuTien } from './mo-phong.js';
import ND from './noi-dung.js';
import * as CANH from './canh.js';
import { TY_LE } from '../../sim/ban.js';

const o = (n, a) => so(N.indexOf(n), A.indexOf(a));
const lai = (k) => LAI[oCua(k)[0]][oCua(k)[1]], sut = (k) => SUT[oCua(k)[0]][oCua(k)[1]];
// Cộng tay từ bản đọc riêng bằng python, không lấy từ mo-phong.js.
const TONG_LAI = [705.86, 1271.84, 1446.32, 1505.66, 1686.93, 1911.55, 1907.13], TONG_SUT = [383.56, 416.02, 464.2, 506.32, 555.88, 578.7, 665.62];
const gan = (a, b, d = 0.005) => assert.ok(Math.abs(a - b) <= d, `${a} khác ${b}`);

test('b34: lưới 25 × 7 = 175 cặp, quét từng tham số 31 cặp', () => {
  assert.equal(N.length, 25); assert.equal(A.length, 7);
  assert.equal(TONG, 175); assert.equal(LUOT, 31);
  for (const b of [LAI, SUT]) { assert.equal(b.length, 25); assert.ok(b.every((r) => r.length === 7 && r.every((x) => x > 0))); }
  for (const t of ['lai', 'tyle', 'sut']) assert.equal(uuTien(t).mo.length, 31);
});
test('b34: tổng từng cột của hai bảng, để bắt lỗi gõ nhầm một ô', () => {
  const cot = (b) => A.map((_, j) => +b.reduce((s, r) => s + r[j], 0).toFixed(2));
  assert.deepEqual(cot(LAI), TONG_LAI); assert.deepEqual(cot(SUT), TONG_SUT);
});
test('b34: các ô sách nhắc tới', () => {
  assert.equal(lai(o(19, 0.2)), 127.62); assert.equal(sut(o(19, 0.2)), 11.83);
  assert.equal(lai(o(15, 0.3)), 103.95); assert.equal(sut(o(15, 0.3)), 16.2);
  assert.equal(totNhat('tyle'), O_SACH); assert.equal(O_SACH, o(19, 0.2));
  // Đường leo đồi trong sách đi lên ở mọi bước và dừng đúng chỗ.
  const d = [o(21, 0.3), o(20, 0.3), o(19, 0.3), o(19, 0.2)];
  d.slice(1).forEach((k, i) => { assert.ok(ke4(d[i]).includes(k)); assert.ok(lai(k) > lai(d[i])); });
  assert.ok(ke4(o(19, 0.2)).every((k) => lai(k) < 127.62));
});
test('b34: ba thước cho ba ô đứng đầu khác nhau', () => {
  assert.equal(O_DINH, o(30, 0.1)); assert.equal(lai(O_DINH), 128.11); assert.equal(sut(O_DINH), 14.04);
  gan(lai(O_DINH) - lai(O_SACH), 0.49); gan(sut(O_DINH) - sut(O_SACH), 2.21);
  const s = dongHang('sut'); assert.equal(s.length, 8); assert.ok(s.every((k) => sut(k) === 10.56));
  assert.equal(Math.min(...s.map(lai)), 56.37); assert.equal(Math.max(...s.map(lai)), 85.31); gan(sut(O_SACH) - 10.56, 1.27);
  assert.equal(hang('lai', O_SACH), 2); assert.equal(hang('tyle', O_SACH), 1);
});
test('b34: leo đồi và quét ưu tiên trên cả bảng', () => {
  assert.deepEqual(thaLeo('lai'), { dinh: 22, toi: 20 }); assert.deepEqual(thaLeo('tyle'), { dinh: 26, toi: 28 });
  assert.equal(uuTien('lai').o, o(15, 0)); assert.equal(uuTien('tyle').o, o(14, 1));
  const l = leoDoi('lai', o(21, 0.3)); assert.deepEqual(l.duong, [o(21, 0.3), o(21, 0.2), o(21, 0.1), o(21, 0)]); assert.equal(l.mo.length, 13);
  const h = leoDoi('lai', o(21, 0.3), [], 6); assert.equal(h.mo.length, 6); assert.ok(h.het);
});
test('b34: nhích một bậc', () => {
  assert.equal(O_VUNG, o(21, 0.1)); assert.ok(tb9(O_VUNG) > tb9(O_SACH) && tb9(O_SACH) > tb9(O_DINH));
  assert.deepEqual([O_DINH, O_SACH, O_VUNG].map((k) => nhich(k).thap), [60.35, 83.56, 94.34]);
  assert.deepEqual([O_DINH, O_SACH, O_VUNG].map((k) => nhich(k).cao), [120.79, 114.37, 126.37]);
  assert.deepEqual([O_DINH, O_SACH, O_VUNG].map((k) => Math.round(100 * (1 - nhich(k).thap / lai(k)))), [53, 35, 21]);
  assert.ok(sut(O_SACH) < sut(O_DINH) && sut(O_DINH) < sut(O_VUNG)); gan(sut(O_VUNG) - sut(O_SACH), 7.27);
});
test('b34: các phép tính trong câu vận dụng', () => {
  assert.equal(1200 * 0.97, 1164); assert.equal(1150 - 1164, -14);
  assert.equal(25 * 7 * 10, 1750); assert.ok((1750 * 2) / 60 > 58); assert.equal((10 * 60) / 2, 300); assert.equal(25 + 7 + 10 - 2, 40); assert.ok(40 * 2 < 90);
  gan((0.2 / 0.8) * 2.4, 0.6, 1e-9);
  assert.ok((31 * 20) / 60 < 10.5 && (175 * 20) / 60 > 58);
});
test('b34: tỷ lệ gãy ở phần để lại cho bàn', () => {
  const ty = (k) => { const g = ['quan-tinh', 'hoi-quy', 'luoi']; return g.reduce((s, x) => s + TY_LE[x][k].hong6, 0) / g.reduce((s, x) => s + TY_LE[x][k].toi6, 0); };
  assert.ok(ty('vung') < ty('dinh') && ty('dinh') - ty('vung') < 0.1); assert.ok(ty('thu') > 0.5 && ty('muoi') > ty('thu'));
});
test('b34: ván lưu', () => {
  assert.ok(ND.kiemVan({ mo: [1, 2], duong: [], o: 2, doi: 0, thuoc: 'lai' })); assert.ok(ND.kiemVan({ mo: [3], duong: [3], o: 3, doi: 1, thuoc: 'sut', chot: 3, tc: 'sut', dem: 'minh' }));
  assert.ok(!ND.kiemVan({ mo: [1, 1] })); assert.ok(!ND.kiemVan({ mo: [175] })); assert.ok(!ND.kiemVan({ la: 1 }));
});

test('b34: cảnh giải thích đi đúng đường leo đồi trong phần thử', () => {
  const l = leoDoi('lai', o(21, 0.3)); assert.deepEqual(CANH.LEO, l);
  const k = CANH.khung(CANH.GIAY[0]); assert.deepEqual([...k.hien].sort(), [...l.mo].sort()); assert.deepEqual(k.nguoi, oCua(l.duong.at(-1))); assert.equal(k.chang, l.duong.length - 1); assert.ok(k.dung);
  assert.equal([...CANH.DEN.values()].reduce((a, b) => a + b), TONG); assert.equal(CANH.DEN.size, 22); assert.equal(CANH.DEN.get(O_DINH), 20); assert.equal(CANH.daToi(O_DINH, CANH.khung(99).di), 20);
});
