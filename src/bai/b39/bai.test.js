import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cham, chayDot, dat, doDot, dotCua, GIAY, giayKhop, lauDai, LECH, LON, MAY_DAU, SO, tien, truotKyVong, GIA_DINH } from './mo-phong.js';
import ND from './noi-dung.js';

const tron = (x, d = 1) => Math.round(x * 10 ** d) / 10 ** d;
const D = dotCua([], 0);

test('b39: đợt 1 khớp lời mở đầu và phiếu đoán', () => {
  assert.equal(D.so, 38);
  assert.equal(tron(D.that), 0.9);
  assert.equal(tron(GIAY), 0.8);
  assert.equal(tron(giayKhop(D)), 1.4);
  assert.equal(tron(D.hao, 2), 0.5);
  assert.deepEqual(cham(D), { tre: false, hao: false, khop: true, song: false });
  assert.equal(Math.round((D.hao + GIA_DINH) / GIA_DINH), 4); // hao thêm nửa điểm, gấp hơn ba lần mức 0,15 trừ sẵn
  assert.ok(D.hao / GIA_DINH > 3 && D.hao / GIA_DINH < 3.6);
});

test('b39: 60 đợt sau, máy sửa đúng thì phiếu đạt, sửa thiếu một chỗ thì trượt', () => {
  const thu = (m) => Array.from({ length: 60 }, (_, i) => dat(dotCua(Array(i + 1).fill(m), i + 1))).filter(Boolean).length;
  for (const tre of [0.2, 0.6, 1, 1.4, 1.6]) assert.equal(thu({ tre, loai: 'tt', canh: true }), 60, `trễ ${tre}`);
  assert.equal(thu({ tre: 1, loai: 'gh', canh: true }), 0);
  assert.equal(thu({ tre: 3, loai: 'tt', canh: true }), 0);
  assert.ok(thu({ tre: 1, loai: 'tt', canh: false }) < 15, 'không có bộ canh thì hiếm khi sống đủ 99%');
});

test('b39: lên 100 hợp đồng, máy chậm thì lỗ, máy nhanh thì lãi nhưng kém sổ giấy', () => {
  const xau = lauDai(MAY_DAU, LON), tot = lauDai({ tre: 1, loai: 'tt', canh: true }, LON), gh = lauDai({ tre: 1, loai: 'gh', canh: true }, 1);
  assert.ok(xau.moiTin < -0.05, `${xau.moiTin}`);
  assert.ok(tot.moiTin > 0.2 && tot.moiTin < GIAY / 2, `${tot.moiTin}`);
  assert.equal(tron(tien(GIAY) / 1e9, 6), 2.4);
  // Lệnh giới hạn lỡ đúng những lệnh đáng lẽ lãi to.
  assert.ok(gh.giayLo > gh.giayKhop * 3 && gh.khop > 0.6 && gh.khop < 0.68);
  assert.ok(gh.moiTin < lauDai({ tre: 1, loai: 'tt', canh: true }, 1).moiTin / 2);
  // Máy nào nộp được phiếu đạt thì lệnh thị trường cũng hơn lệnh giới hạn, nên câu so sánh cuối bài luôn đúng.
  for (let tre = 0.2; tre <= 2; tre += 0.2) { const a = lauDai({ tre, loai: 'tt', canh: true }), b = lauDai({ tre, loai: 'gh', canh: true }); assert.ok(a.moiTin > b.moiTin + 0.15, `trễ ${tre}`); assert.equal(tron(b.hao, 2), -GIA_DINH); }
});

test('b39: hao đo được sau 40 lệnh rất ổn định, lãi thì không', () => {
  const m = { tre: 1, loai: 'tt', canh: true }, ds = Array.from({ length: 1000 }, (_, i) => doDot(chayDot(m, 500 + i)));
  const sd = (k) => { const a = ds.map((x) => x[k]), t = a.reduce((s, x) => s + x, 0) / a.length; return Math.sqrt(a.reduce((s, x) => s + (x - t) ** 2, 0) / a.length); };
  assert.ok(sd('hao') < 0.03 && sd('that') > 0.35 && sd('that') < 0.45);
  assert.ok(Math.abs(LECH / Math.sqrt(SO) - 0.4) < 0.01);
  assert.ok(Math.abs(truotKyVong(2) - GIA_DINH) < 0.3, 'trễ 2 giây còn sát dưới mốc 0,3');
});

test('b39: số trong câu vận dụng và phần để lại', () => {
  assert.equal(tron(20 * 240 * 0.008, 0), 38);           // 0,8% của 20 phiên, mỗi phiên 240 phút
  assert.equal(5 * 100 * 100_000, 50e6);
  assert.equal(tron(0.4 - (0.5 - 0.15), 2), 0.05);
  assert.equal(tron(240 * 0.01, 1), 2.4);
  const giay = (mua, ban) => (ban - 0.3) - (mua - 0.3), that = (mua, ban) => (ban - 0.3) - (mua + 0.3);
  assert.equal(tron(giay(1200, 1205) - that(1200, 1205), 2), 0.6);
});

test('b39: ván chơi lưu được, rác thì không', () => {
  assert.ok(ND.kiemVan({ ghep: true, dot: [{ tre: 0.6, loai: 'tt', canh: true }], nop: 1 }));
  assert.ok(!ND.kiemVan({ dot: [{ tre: 9, loai: 'tt', canh: true }] }) && !ND.kiemVan({ dot: [{}] }));
});
