import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BA_DUONG, canLai, cham, DAI, duong, GIA, HINH18, hut, LECH, maxDrawdown, ngayMai, NGUONG, OAN_KHAC, SACH_MDD, soNam, sut, sutTien } from './mo-phong.js';
import * as C from './canh.js';
import { num, pct } from '../../core/format.js';

const le = (s) => (globalThis.__CHIN_EN__ === true ? s.replace(',', '.') : s); // 21,74% hay 21.74% tùy bản

test('b44: 115.000 xuống 90.000 là 21,74%, tr. 170', () => {
  assert.equal(pct(sut(115_000, 90_000), 2), le('21,74%'));
  assert.equal(pct(maxDrawdown(GIA).mdd, 2), le('21,74%'));
  assert.equal((100 - 90) / 100, 0.1); assert.equal((115 - 90) / 100, 0.25); assert.equal(GIA[3] - GIA[0], 17);
});

test('b44: Hình 18, tr. 172', () => {
  const m = maxDrawdown(HINH18);
  assert.deepEqual([m.from, m.to, pct(m.mdd, 2)], [1, 4, le('17,24%')]);
  assert.equal(pct(sut(1600, 1400), 1), le('12,5%'));
  assert.equal(pct(canLai(m.mdd), 2), le('20,83%'));
});

test('b44: bảng hồi vốn, tr. 171', () => {
  assert.deepEqual([0.1, 0.3, 0.5, 0.7, 0.9].map((d) => pct(canLai(d), 2)), ['11,11%', '42,86%', '100,00%', '233,33%', '900,00%'].map(le));
  assert.ok(Math.abs(1.2 ** soNam(0.5) - 2) < 1e-9);
});

test('b44: đường ba năm có hai cú sụt ở hai chỗ, và không phải chuyện hiếm', () => {
  const m = maxDrawdown(DAI), t = sutTien(DAI);
  assert.deepEqual([m.from, m.to, t.from, t.to], [54, 123, 626, 675]);
  assert.equal(pct(m.mdd, 2), le('25,67%')); assert.equal(pct(sut(DAI[626], DAI[675])), '20%');
  // Phép tính in trên màn hình phải ra đúng kết quả in cạnh nó.
  const lam = (x) => Math.round(x * 10) / 10; assert.equal(pct(sut(lam(DAI[54]), lam(DAI[123])), 1), pct(m.mdd, 1));
  assert.deepEqual([DAI[54], DAI[123], DAI[626], DAI[675], DAI[750], t.tien].map((x) => num(x)), ['118', '88', '290', '232', '304', '58']);
  let n = 0;
  for (let s = 1; s <= 1000; s++) { const v = duong(s); n += maxDrawdown(v).from !== sutTien(v).from; }
  assert.equal(n, LECH);
});

test('b44: chấm chỗ đặt mốc, mỗi kiểu nhầm một lời riêng', () => {
  for (const k of Object.keys(BA_DUONG)) assert.ok(cham(k, BA_DUONG[k].dinh, BA_DUONG[k].day).ok, k);
  assert.equal(cham('thang', 5, 0).vi, 'nguoc'); assert.equal(cham('thang', 5, 6).vi, 'cho-khac');
  assert.equal(cham('thang', 1, 2).vi, 'chua-day'); assert.equal(cham('thang', 3, 4).vi, 'chua-dinh');
  assert.equal(cham('gia', 0, 2).vi, 'chua-dinh'); assert.equal(cham('gia', 0, 3).vi, 'khong-sut'); assert.equal(cham('dai', 626, 675).vi, 'cho-khac');
  // Trên màn 390px, chạm lệch vài phiên vẫn hút về đúng chỗ.
  for (const e of [-8, -4, 4, 8]) assert.ok(cham('dai', hut(DAI, 54 + e, true), hut(DAI, 123 + e, false)).ok, String(e));
});

test('b44: 1.000 bàn khỏe và 1.000 bàn hỏng', () => {
  const x = ngayMai(), o = (g) => x.theo[NGUONG.indexOf(g)];
  assert.equal(pct(x.giuaKiemThu), '15%');
  assert.equal(o(1).oan, 480); assert.ok(o(1.5).oan > 130 && o(1.5).oan < 190); assert.ok(o(3).oan < 10);
  for (let i = 1; i < NGUONG.length; i++) { assert.ok(x.theo[i].oan <= x.theo[i - 1].oan); assert.ok(x.theo[i].kip <= x.theo[i - 1].kip); assert.ok(x.theo[i].lo > x.theo[i - 1].lo); }
});

test('b44: đổi seed thì kết luận “khoảng một nửa” vẫn đứng', () => {
  const x = [1e5, 2e5, 3e5, 7e5, 9e5].map((g) => ngayMai(g).theo[0].oan);
  assert.deepEqual([Math.min(...x), Math.max(...x)], OAN_KHAC);
});

test('b44: phép tính trong câu vận dụng', () => {
  assert.equal(sut(500, 350), 0.3);
  const { Genesis: g, Moon: m } = SACH_MDD;
  assert.deepEqual([800 * g, 200 * m, 500 * m, 500 * g, 800 * m].map(Math.round), [100, 104, 259, 62, 415]);
  assert.ok(m / g > 4); assert.equal(num(11 / 8, 1), le('1,4')); assert.equal(11 / 4, 2.75);
  // Đoạn dài hơn thì MDD chỉ có thể đứng yên hoặc lớn thêm.
  let a = 0; for (let i = 250; i <= 750; i += 50) { const d = maxDrawdown(DAI.slice(0, i)).mdd; assert.ok(d >= a); a = d; }
});
const cuoiBuoc = (n) => C.khung(C.GIAY.slice(0, n).reduce((a, b) => a + b));
test('b44: cảnh đo đỉnh tới đáy khớp mô phỏng', () => {
  const m = maxDrawdown(HINH18);
  assert.equal(C.SUT_GIA, sut(115, 90)); assert.equal(C.MDD, m.mdd); assert.equal(C.MDD_LUC, m.to); assert.equal(C.DUOI[6], 0.125);
  assert.ok(HINH18[3] < C.DINH_TOI[3], 'tháng 4 chưa vượt đỉnh');
  for (const g of C.GO) assert.ok(Math.abs(g.con * (1 + g.lai) - 1) < 1e-9);
  assert.equal(cuoiBuoc(1).den, 3); assert.equal(cuoiBuoc(2).den, 7); assert.deepEqual(cuoiBuoc(3).go, [1, 1, 1]);
});
