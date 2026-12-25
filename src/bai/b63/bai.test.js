import { before, test } from 'node:test';
import assert from 'node:assert/strict';
import { loadPyodide } from 'pyodide';
import { KHUNG_PY, tenThieu } from '../../py/may.js';
import { BIEN, chayBuoi, DUT, GIA_NAY, KIEM, LOI_GIAI, MAU, N, NAM_DONG, NHAT_KY, NHICH, SAN, TRAN, VO_LY } from './mo-phong.js';
import ND from './noi-dung.js';
import * as CANH from './canh.js';

let chayPy;
before(async () => { chayPy = (await loadPyodide()).runPython(KHUNG_PY); });
function chay(ma) {
  const ca = [];
  chayPy(ma, KIEM, (loai, a) => { if (loai === 'ca') ca.push(JSON.parse(a)); });
  return ca.map((c) => c.dat);
}
const thay = (ma, ...cap) => { let s = ma; for (const [a, b] of cap) { assert.ok(s.includes(a), a); s = s.replace(a, b); } return s; };

test('b63: mức SMA nhích được trong một tick', () => {
  assert.equal(BIEN, 85.5); assert.equal(Math.round(NHICH * 1e5), 4275); assert.equal(N, 2000); assert.ok(TRAN - GIA_NAY > GIA_NAY - SAN);
  assert.deepEqual(NHAT_KY.map((d) => d.can), [540, 120, 1300, 1000, 40, 380, 200, 20, 1400]);
  assert.deepEqual(VO_LY, ['d0', 'd1', 'd2', 'd3', 'd5', 'd6', 'd8']);
  assert.equal(NAM_DONG.filter((d) => d.vo).length, 4); assert.equal(DUT, 3);
  // Dòng đổi −0,06: trừ sai số làm tròn vẫn đòi giá cũ cao hơn giá mới 100 điểm, tức vượt giá trần. Dòng đổi 0,02 thì vẫn có thể.
  assert.ok(Math.abs((0.06 - 0.01) * N - 100) < 1e-9 && GIA_NAY + 100 > TRAN && 0.02 - 0.01 < NHICH);
  // Khác ngày: từ 0,19 trở lên đòi ít nhất 360 điểm, hơn một phần ba giá.
  assert.deepEqual(NHAT_KY.filter((d) => (Math.abs(d.doi) - 0.01) * N > 300).map((d) => d.id), ['d0', 'd2', 'd3', 'd5', 'd8']);
});

test('b63: một buổi với 3 hợp đồng', () => {
  const c = chayBuoi(false), s = chayBuoi(true);
  assert.deepEqual([c.lai, c.san, s.lai, s.san], [-22.8, 3, 2.4, 0]);
  assert.ok(s.dong.every((d) => d.san === d.may));
  const gui = (x) => x.dong.filter((d) => d.gui).map((d) => d.gui.join(' '));
  assert.deepEqual(gui(s), ['BUY 3', 'SELL 3', 'SELL 3', 'BUY 3']);
  assert.deepEqual(gui(c), ['BUY 3', 'SELL 1', 'SELL 1', 'BUY 1', 'BUY 1']);
  assert.ok(c.dong.some((d) => d.san === 3 && d.may === 1) && c.dong.some((d) => d.san === 1 && d.may === -1), 'mua 3 tưởng 1, đang long tưởng short');
  // Với 1 hợp đồng khớp gọn thì code gốc không ghi sai vị thế khi mở.
  assert.ok(chayBuoi(false, undefined, 1).dong.slice(0, 7).every((d) => d.san === d.may));
});

test('b63: các test phân biệt được từng lỗi', () => {
  assert.deepEqual(chay(MAU), Array(7).fill(false), 'code gốc dừng ngay ở tín hiệu đầu');
  assert.deepEqual(chay(LOI_GIAI), Array(7).fill(true));
  const mot = thay(MAU, ['qty, closing):', 'qty):']);
  assert.deepEqual(chay(mot), [true, false, false, false, false, true, false]);
  assert.deepEqual(chay(thay(LOI_GIAI, ['if self.pending > 0:', 'if False:'])), [true, false, false, true, true, true, false]);
  const ab = LOI_GIAI.slice(0, LOI_GIAI.indexOf('    def on_fill')) + MAU.slice(MAU.indexOf('    def on_fill'));
  assert.deepEqual(chay(ab), [true, true, true, false, false, true, false]);
  assert.equal(chay(thay(LOI_GIAI, ['            self.qty -= qty\n', '            self.qty -= qty\n            self.entry = price\n']))[4], false);
  // Thêm tham số vào lời gọi thay vì bỏ khỏi hàm cũng được.
  assert.deepEqual(chay(thay(LOI_GIAI, ['order_type, qty):', 'order_type, qty, closing):'], ['"LO", self.qty)', '"LO", self.qty, True)'], ['"LO", self.size)', '"LO", self.size, False)'])), Array(7).fill(true));
});

test('b63: số trong câu vận dụng và dữ liệu lưu', () => {
  assert.equal(30 / 500, 0.06); assert.equal(0.4 * 500, 200); assert.equal(30 / 0.4, 75);
  assert.ok(ND.kiemVan({ chang: 2, lech: 85.5, dau: VO_LY, cham: true, ma: LOI_GIAI, dat: true, ban: 'sua' }));
  assert.ok(ND.kiemVan({ chang: 2, truot: 2 }) && !ND.kiemVan({ truot: 4 }));
  assert.ok(!ND.kiemVan({ dau: ['d9'] }) && !ND.kiemVan({ chang: 3 }) && !ND.kiemVan({ lech: 147 }));
});

test('b63: code giống nhau ở hai bản, nháp cũ dùng tên cũ thì bắt đầu lại', async () => {
  const vi = await import('./chu.js'), en = await import('./chu.en.js');
  for (const b of ['CODE', 'TEST']) assert.deepEqual(Object.keys(en[b]), Object.keys(vi[b]), b);
  assert.deepEqual(tenThieu(MAU, 'class May:\n    def gui_lenh(self): pass\n    def co_gia(self): pass\n    def co_khop(self): pass'), ['Trader', 'send_order', 'on_price', 'on_fill']);
  assert.deepEqual(tenThieu(MAU, LOI_GIAI), []);
  // Phần lệnh, không tính docstring và ghi chú, không có chữ nào ngoài ASCII.
  const lenh = (s) => s.replace(/"""[\s\S]*?"""/g, '').replace(/#.*$/gm, '');
  for (const s of [MAU, LOI_GIAI]) assert.ok(/^[\x20-\x7e\n]*$/.test(lenh(s)));
});

const cuoiBuoc = () => CANH.GIAY.map((_, i) => CANH.khung(CANH.GIAY.slice(0, i + 1).reduce((a, b) => a + b)));
test('b63: cảnh khớp mô phỏng', () => {
  const [a, b, c] = cuoiBuoc();
  assert.ok(a.hien.every(Boolean) && !CANH.khung(0).hien.some(Boolean)); assert.equal(b.cu, TRAN); assert.equal(b.cach, BIEN); assert.equal(CANH.TOI_DA, BIEN / N);
  assert.deepEqual(c.cot, NAM_DONG.map((d) => d.doi)); assert.equal(CANH.SO_SAI, 4); assert.equal(CANH.LON.doi, 0.65);
  for (const d of CANH.DONG) assert.equal(Math.abs(d.doi) > CANH.TOI_DA, d.sai, 'cột vượt vạch đúng ở những dòng có dấu ✕');
});
