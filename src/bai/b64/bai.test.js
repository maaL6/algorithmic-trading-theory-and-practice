import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chayNgay } from '../b61/mo-phong.js';
import { BANG, CO_N, CO_TP, cong, diemCua, hoaVon, ketQua, KIEU, MOI_BO, ngay, phanNgay, PHI, SO_NGAY, tinhBang, tongTruc, TRUC } from './mo-phong.js';
import ND from './noi-dung.js';
import * as CANH from './canh.js';

test('b64: bảng ghi sẵn đúng bằng kết quả chạy lại 240 ngày', () => assert.deepEqual(tinhBang(), BANG));

test('b64: lời kết luận trong bài khớp số', () => {
  for (const n of CO_N) for (const tp of CO_TP) assert.ok(Math.abs(ketQua('khong', n, tp).moiVong + PHI) < 0.3, `không hướng, N ${n}, chốt lời ${tp}`);
  for (const n of [200, 500]) for (const tp of CO_TP) assert.ok(ketQua('co', n, tp).moiVong < ketQua('khong', n, tp).moiVong, 'SMA ngắn lỗ nặng hơn ở ngày có hướng');
  assert.deepEqual(CO_TP.filter((tp) => ketQua('co', 2000, tp).moiVong > 0), [5, 10]);
  assert.ok(ketQua('co', 2000, 5).moiVong < 0.3, 'mức 5 điểm lãi mỏng');
  for (const tp of [3, 4]) assert.ok(ketQua('co', 2000, tp).thang > 0.5 && ketQua('co', 2000, tp).moiVong < 0, 'thắng hơn nửa mà vẫn lỗ');
  assert.ok(CO_N.every((n) => ketQua('khong', n, 4).moiVong < 0 && ketQua('co', n, 4).moiVong < 0), 'mức 4 điểm lỗ ở mọi ô');
  assert.equal(Math.round(ketQua('khong', 200, 4).thang * 100), 43); assert.equal(Math.round(ketQua('khong', 2000, 4).thang * 100), 41);
  // Chia 240 ngày làm hai nửa, dấu lãi lỗ của ngày không hướng vẫn thế.
  assert.ok(tinhBang(120).khong.flat().every(([so, , lai]) => lai / 10 / so - PHI < 0));
});

test('b64: sau vòng lãi thì đổi chiều, sau vòng lỗ thì giữ chiều', () => {
  let lai = 0, lo = 0;
  for (const kieu of KIEU) for (let k = 0; k < SO_NGAY; k++) {
    const v = chayNgay(ngay(kieu, k), { n: 2000, loi: 40, lo: 30, vong: 3 });
    for (let i = 1; i < v.length; i++) { const cung = v[i].h === v[i - 1].h; if (v[i - 1].lai > 0) { lai++; assert.ok(!cung); } else { lo++; assert.ok(cung); } }
  }
  assert.equal(SO_NGAY * KIEU.length, 480); assert.ok(lai > 300 && lo > 300);
});

test('b64: hòa vốn', () => {
  assert.equal(Math.round(hoaVon(4) * 1000), 571); assert.equal(hoaVon(5), 0.5);
  assert.equal(5 * (3 - 1) - 5 * (3 + 1), -10);
  assert.equal(6 - 0.5, 5 + 0.5); assert.equal(((5.5 - 0.5) - (5 + 0.5)) / 2, -0.25);
  assert.equal(phanNgay(2000, 4), null); assert.ok(phanNgay(2000, 10) > 0.25 && phanNgay(2000, 10) < 0.33);
  // Mỗi chặng 3.000 tới 7.000 tick, nghiêng 0,003 điểm mỗi tick.
  assert.deepEqual([3000 / 60, Math.round(7000 / 60), 3000 * 0.003, 7000 * 0.003], [50, 117, 9, 21]);
});

test('b64: sổ trực máy', () => {
  assert.equal(tongTruc(TRUC.map((x) => x.dung)), -7.9);
  assert.equal(tongTruc(TRUC.map(() => 'yen')), -36.7);
  assert.equal(tongTruc(TRUC.map(() => 'tay')), -27.1);
  assert.ok(TRUC.every((x) => x.dung !== 'tay'));
  assert.ok(TRUC.every((x, i) => diemCua(i, 'tay') < diemCua(i, x.dung)), 'đóng tay lúc máy chạy luôn tệ hơn');
  assert.equal(cong([1037 - 1042]), -5); assert.equal(cong([1037.8 - 1040]), -2.2); assert.equal(cong([3.6 - 12]), -8.4); assert.equal(1 - 9, -8);
  // Mọi cách chọn đều kết thúc lỗ, nên chữ "cả ngày lỗ" luôn đúng.
  assert.ok(cong(TRUC.map((x, i) => Math.max(...['yen', 'dung', 'tay'].map((v) => diemCua(i, v))))) < 0);
});

test('b64: mỗi tình huống đủ chữ cho cả hai màn hình và ba lựa chọn', () => {
  for (const t of TRUC) {
    assert.ok(t.log.length >= 2 && t.cty.length >= 2 && t.hoi, t.id);
    assert.equal(new Set([...t.log, ...t.cty]).size, t.log.length + t.cty.length, `${t.id}: mỗi dòng khác nhau, vì dòng nào cũng làm key`);
    for (const v of ['yen', 'dung', 'tay']) assert.ok(t.kq[v][1]?.length > 60, `${t.id}/${v}`);
  }
});

test('b64: dữ liệu lưu', () => {
  assert.equal(MOI_BO.length, KIEU.length * CO_N.length * CO_TP.length);
  assert.ok(ND.kiemVan({ kieu: 'co', n: 2000, tp: 10, lan: ['khong-200-4'], truc: ['yen', 'dung'], xem: 2, vao: true }));
  assert.ok(!ND.kiemVan({ tp: 8 }) && !ND.kiemVan({ lan: ['x'] }) && !ND.kiemVan({ truc: ['valueOf'] }));
});

const cuoiBuoc = () => CANH.GIAY.map((_, i) => CANH.khung(CANH.GIAY.slice(0, i + 1).reduce((a, b) => a + b)));
test('b64: cảnh khớp mô phỏng', () => {
  const [a, b, c] = cuoiBuoc();
  assert.deepEqual([CANH.TP, CANH.DUOC, CANH.MAT, a.phi], [4, 3, -4, 1]);
  assert.deepEqual([CANH.LUOT.length, b.thang, b.thua], [15, 6, 9]);
  assert.ok(CANH.LUOT.every((v) => v.thang ? v.ds.at(-1)[1] === 4 : v.ds.at(-1)[1] === -3), 'lượt nào cũng dừng đúng ở một trong hai mức');
  assert.equal(CANH.THUC, ketQua('khong', 2000, 4).thang); assert.equal(CANH.CAN, hoaVon(4)); assert.equal(c.tp, 10);
  assert.ok(CANH.BANG.every((x) => x.thuc < x.can && x.moiVong < 0));
});
