import { before, test } from 'node:test';
import assert from 'node:assert/strict';
import { loadPyodide } from 'pyodide';
import { KHUNG_PY, tenThieu } from '../../py/may.js';
import { banChep, BAY, DO, docDo, duongGia, HAT, KIEM, LOI_GIAI, MAU, N0, SANG, SAU, sang, soHaiBan, TONG_CHEP, tongLai } from './mo-phong.js';
import ND from './noi-dung.js';
import * as CANH from './canh.js';

let chayPy;
before(async () => { chayPy = (await loadPyodide()).runPython(KHUNG_PY); });
function chay(ma, kiem = '') {
  const ra = { in: '', ca: [], loi: null };
  ra.loi = JSON.parse(chayPy(ma, kiem, (loai, a, b) => { if (loai === 'in' && a === 'ma') ra.in += b; if (loai === 'ca') ra.ca.push(JSON.parse(a)); }));
  return ra;
}
const dat = (ma) => chay(ma, KIEM).ca.map((c) => c.dat);
const gan = (a, b, s) => assert.ok(Math.abs(a - b) <= s, `${a} lệch ${b}`);

test('b61: bản chép lệch lên đúng bằng giá chia N', () => {
  assert.equal(TONG_CHEP, 6255); assert.equal(TONG_CHEP / 5, 1251);
  assert.equal(SAU.slice(1).reduce((s, x) => s + x, 0), 5215); assert.equal(5215 / 5, 1043);
  gan(1040 / 2000, 0.52, 1e-9); gan(1040 / 20, 52, 1e-9);
  assert.equal(banChep(2000).tinHieu, 46); assert.ok(banChep(2000).tren < 0.5);
  assert.equal(banChep(20).tinHieu, 0); assert.equal(banChep(20).tren, 1); assert.equal(banChep(5).tinHieu, 0);
  const g = [...sang()]; gan((Math.max(...g) - Math.min(...g)) / 10, 9, 1e-9);
  assert.equal(g.length, SANG); assert.equal(HAT, 11); assert.deepEqual(g, [...duongGia(11, 14400)].slice(0, SANG));
  for (const n of [2000, 500, 200, 20, 5]) { const a = banChep(n).sma.at(-1)[1], b = banChep(n, n).sma.at(-1)[1]; gan(a - b, 1040 / n, 6 / n); }
});

test('b61: buổi sáng so hai bản', () => {
  const h = soHaiBan();
  assert.deepEqual([h.dung, h.chep, h.trung], [41, 46, 0]);
  assert.deepEqual([tongLai(h.vongDung), tongLai(h.vongChep)], [-31, 30]);
  assert.equal(h.vongDung.length, 3); assert.equal(h.vongChep.length, 3);
});

test('b61: 2.000 buổi khác không trùng tín hiệu nào, lãi trung bình quanh 0', () => {
  let trung = 0, a = 0, b = 0;
  for (let s = 1000; s < 3000; s++) { const h = soHaiBan(duongGia(s, SANG)); trung += h.trung; a += tongLai(h.vongDung); b += tongLai(h.vongChep); }
  assert.equal(trung, 0);
  gan(a / 20000, 0, 0.3); gan(b / 20000, 0, 0.3); // điểm mỗi buổi, sai số chuẩn khoảng 0,1
});

test('b61: bảy tick làm tay', () => {
  assert.deepEqual(BAY.map((b) => b.viec), ['cho', 'cho', 'ban', 'giu', 'giu', 'giu', 'dong']);
  assert.deepEqual(BAY.map((b) => b.lai), [null, null, null, 3, 1, -1, -3]);
  assert.equal(BAY[2].smaTruoc, 1043.6); assert.equal(BAY[2].p, 1042);
  assert.ok(BAY[3].p <= 1042 - 3, 'công thức một chiều của sách đóng ngay lúc đang lãi');
  assert.ok(BAY[5].giaTruoc < BAY[5].smaTruoc && BAY[5].p >= BAY[5].sma, 'tick 6 có cắt lên nhưng đang giữ vị thế');
});

test('b61: code ban đầu đạt 4 trên 10, lời giải đạt hết', () => {
  const m = dat(MAU);
  assert.equal(m.length, 10); assert.equal(m.filter(Boolean).length, 4);
  assert.deepEqual(m.slice(0, 3), [false, false, false]); assert.equal(m[9], false);
  const r = chay(LOI_GIAI, KIEM);
  assert.equal(r.loi, null); assert.ok(r.ca.every((c) => c.dat), JSON.stringify(r.ca));
});

test('b61: từng lỗi hay gặp bị ca của nó bắt', () => {
  const thay = (a, b) => { assert.ok(LOI_GIAI.includes(a), a); return dat(LOI_GIAI.replace(a, b)); };
  assert.deepEqual(thay('sum(prices[-n:]) / n', 'sum(prices[-n - 1:]) / n').slice(0, 2), [false, false]);
  assert.equal(thay('if len(prices) < n:', 'if len(prices) <= n:')[2], false);
  assert.equal(thay('if len(prices) < n:\n        return None', 'pass')[2], false);
  assert.equal(thay('prices[-1] >= now', 'prices[-1] > now')[4], false);
  assert.equal(thay('prices[-2] < before and', 'prices[-2] < now and')[6], false);
  assert.equal(thay('if before is None:\n        return None', 'pass')[7], false);
  assert.equal(thay('else entry - price', 'else price - entry')[9], false);
  assert.equal(dat(LOI_GIAI.replace('if prices[-2] > before and prices[-1] <= now:', 'if prices[-1] < prices[-2]:'))[5], false);
  // Viết bằng vòng lặp vẫn được nhận.
  assert.ok(dat(LOI_GIAI.replace('return sum(prices[-n:]) / n', 't = 0\n    for k in range(n):\n        t += prices[-1 - k]\n    return t / n')).every(Boolean));
});

test('b61: chạy hàm của người học qua cả buổi sáng', () => {
  const h = soHaiBan(), kq = docDo(chay(`${LOI_GIAI}\nprint("nháp")${DO()}`).in);
  assert.deepEqual([kq.so, kq.trung], [41, 41]);
  assert.deepEqual(kq.vong, h.vongDung.map((v) => [v.t, v.h, v.ra, v.lai]));
  assert.equal(docDo('hỏng'), null);
  assert.ok(ND.kiemVan({ chang: 3, n: 20, thu: [2000, 500, 20], o: [0, 1, 2, 3, 4, 5], cong: true, bo: 0, lam: BAY.map((b) => b.viec), qua: 7, ma: LOI_GIAI, dat: true, cua: kq }));
  assert.ok(ND.kiemVan({ chang: 3, truot: 2 }) && !ND.kiemVan({ truot: 4 }));
  assert.ok(!ND.kiemVan({ chang: 4 }) && !ND.kiemVan({ lam: ['zzz'] }) && !ND.kiemVan({ cua: { so: 1 } }));
  assert.equal(N0, 2000);
});

test('b61: số trong câu vận dụng', () => {
  assert.equal((21 * 100) / 20, 105); assert.equal(2000 / 50, 40);
  gan((1112 + 1040) / 2, 1076, 1e-9); assert.ok(1112 <= 1040 * 1.07);
});

test('b61: code giống nhau ở hai bản, nháp cũ dùng tên cũ thì bắt đầu lại', async () => {
  const vi = await import('./chu.js'), en = await import('./chu.en.js');
  for (const b of ['CODE', 'TEST']) assert.deepEqual(Object.keys(en[b]), Object.keys(vi[b]), b);
  assert.deepEqual(tenThieu(MAU, 'def sma(gia, n):\n    pass\ndef tin_hieu(gia, n):\n    pass\ndef nen_dong(chieu):\n    pass'), ['signal', 'should_close']);
  assert.deepEqual(tenThieu(MAU, LOI_GIAI), []);
  // Phần lệnh, không tính docstring và ghi chú, không có chữ nào ngoài ASCII.
  const lenh = (s) => s.replace(/"""[\s\S]*?"""/g, '').replace(/#.*$/gm, '');
  for (const s of [MAU, LOI_GIAI]) assert.ok(/^[\x20-\x7e\n]*$/.test(lenh(s)));
});

const cuoiBuoc = () => CANH.GIAY.map((_, i) => CANH.khung(CANH.GIAY.slice(0, i + 1).reduce((a, b) => a + b)));
test('b61: cảnh khớp mô phỏng', () => {
  const [a, b, c] = cuoiBuoc(), h = soHaiBan();
  // Lần cắt đầu tiên trong đoạn phóng to chính là lúc mỗi hàm mở vị thế thứ ba.
  assert.deepEqual([a.cat, b.cat], [h.vongDung[2].t, h.vongChep[2].t]); assert.deepEqual([CANH.CAT_DUNG, CANH.CAT_SAI, CANH.SOM], [5157, 4990, 167]);
  assert.ok(h.vongDung[2].h === -1 && h.vongChep[2].h === -1);
  gan(CANH.LECH, 0.52, 0.005); gan(CANH.LECH_NHO, 52, 0.5);
  assert.equal(CANH.HAI.trung, 0); assert.equal(CANH.TIN_NHO, 0); // câu dẫn nói “không trùng tín hiệu nào” và “không có tín hiệu nào”
  assert.equal(c.p, 1); assert.deepEqual(CANH.nang(1).at(-1), banChep(20).sma.at(-1));
});
