import { before, test } from 'node:test';
import assert from 'node:assert/strict';
import { loadPyodide } from 'pyodide';
import { KHUNG_PY, tenThieu } from '../../py/may.js';
import { TEST } from './chu.js';
import { DO, DUNG, GIA, HAO, KIEM, LOI_GIAI, MAT, MAU, N, NHIP, TU_CHOI, chayBot, docDo, lenhHop, taiKhoan, taoGia, tomTat } from './mo-phong.js';
import ND from './noi-dung.js';
import { BAN, DUT, KQ, LECH, MUA, NHO, SO_LENH, THAT, TU_CHOI1 } from './canh.js';

const gan = (a, b, s) => assert.ok(Math.abs(a - b) <= s, `${a} khác ${b}`);
let chayPy;
before(async () => { chayPy = (await loadPyodide()).runPython(KHUNG_PY); });
function chay(ma, kiem = '') {
  const ra = { in: '', ca: [], loi: null };
  ra.loi = JSON.parse(chayPy(ma, kiem, (loai, a, b) => { if (loai === 'in' && a === 'ma') ra.in += b; if (loai === 'ca') ra.ca.push(JSON.parse(a)); }));
  return ra;
}
const dat = (ma) => chay(ma, KIEM).ca.map((c) => c.dat);
const SUA_B = MAU.replace('        avg = sum(self.prices[-N-1:]) / N  # B', '        if len(self.prices) < N:\n            return\n        avg = sum(self.prices[-N:]) / N');
const SUA_A = SUA_B.replace('p = self.exchange.get_price()  # A', 'try:\n            p = self.exchange.get_price(2)\n        except TimeoutError:\n            return');

test('b56: ngày đầu của bot gốc, đúng các con số in trong bài', () => {
  const g = chayBot('goc');
  assert.deepEqual(g.lenh, [[1, 1, 1], [21, -1, 1]]);
  assert.equal(g.chet, 120);
  assert.deepEqual(DUNG, [1, 21, 119, 120, 300]);
  gan(g.tb[0], GIA[0] / 20, 1e-9);
  for (let n = 21; n <= 119; n++) gan(g.tb[n - 1] / GIA[n - 1], 1.05, 0.012); // trung bình đội lên chừng 5%
  assert.equal(TU_CHOI.length, 29); assert.equal(MAT.length, 5);
});

test('b56: chỉ chữa dòng B thì sao, và bot đúng thì sao', () => {
  const b = tomTat(chayBot('b')), d = tomTat(chayBot('dung')), g = tomTat(chayBot('goc'));
  assert.deepEqual([b.song, b.cuoi, b.thap, b.tuChoi], [119, -1, -1, 1]);
  assert.deepEqual([d.song, d.thap, d.cao], [NHIP, 0, 1]);
  assert.equal(g.cuoi, 0);
  assert.ok(b.lai < -20 && d.lai < 0);
  // Giá ở đây không có xu hướng: qua nhiều ngày, bot đúng lỗ gần bằng tiền phí.
  let lai = 0, vong = 0, bo = 0; const n = 3000;
  for (let h = 1; h <= n; h++) { const p = taoGia(h), x = tomTat(chayBot('dung', p), p); lai += x.lai / n; vong += (x.gui - x.tuChoi) / 2 / n; if (tomTat(chayBot('b', p), p).cuoi !== 0) bo++; }
  gan(lai, -vong * HAO, 1.5); gan(lai, -15, 0.5); gan(vong * HAO, 15, 0.5);
  gan(bo / n, 0.625, 0.005); // bot chỉ sửa dòng B treo mà bỏ lại vị thế
});

test('b56: bản JS khớp từng lệnh với mã Python thật', () => {
  for (const [ma, kieu] of [[MAU, 'goc'], [SUA_B, 'b'], [LOI_GIAI, 'dung']]) assert.deepEqual(docDo(chay(ma + DO).in), chayBot(kieu).lenh, kieu);
  assert.equal(docDo('không có gì'), null);
  assert.equal(taiKhoan(chayBot('b').lenh)[NHIP], -1);
});

test('b56: mã ban đầu trượt cả năm ca, chữa từng dòng thì đạt dần', () => {
  const cu = chay(MAU, KIEM);
  assert.equal(cu.loi, null);
  assert.deepEqual(cu.ca.map((c) => c.dat), [false, false, false, false, false]);
  assert.deepEqual(dat(SUA_B), [true, true, false, false, false]);
  assert.deepEqual(dat(SUA_A), [true, true, true, false, false]);
  const moi = chay(LOI_GIAI, KIEM);
  assert.equal(moi.loi, null);
  assert.ok(moi.ca.every((c) => c.dat), JSON.stringify(moi.ca.filter((c) => !c.dat)));
  assert.equal(chay(LOI_GIAI).in, '', 'chỉ định nghĩa, không in gì');
});

test('b56: nhận cách viết khác, chặn cách né', () => {
  const doi = (ma, a, b) => { assert.ok(ma.includes(a), a); return ma.replace(a, b); };
  // Vẫn giữ self.position nhưng đọc lại từ sàn sau mỗi lần gửi.
  assert.ok(dat(doi(doi(SUA_A, 'self.position = 1  # D', 'self.position = self.exchange.position()'), '            self.position = 0\n', '            self.position = self.exchange.position()\n')).every(Boolean));
  // Đặt hạn chờ mà quên bắt lỗi.
  assert.equal(chay(doi(SUA_B, 'get_price()', 'get_price(timeout=2)'), KIEM).ca[2].nhan, `'${TEST.dung.replace('{n}', 21).replace('{loi}', 'TimeoutError')}'`);
  // Nuốt mọi lỗi mà không đặt hạn chờ thì vẫn là treo.
  assert.equal(dat(doi(SUA_B, 'p = self.exchange.get_price()  # A', 'try:\n            p = self.exchange.get_price()\n        except:\n            return'))[2], false);
  // Không làm gì cả.
  assert.equal(dat('class Bot:\n    def __init__(self, exchange):\n        pass\n    def step(self):\n        pass')[1], false);
  // Trung bình 21 giá chia 21.
  assert.equal(dat(doi(LOI_GIAI, 'sum(self.prices[-N:]) / N', 'sum(self.prices[-N - 1:]) / len(self.prices[-N - 1:])'))[1], false);
  // Gõ sai chữ BUY thì báo lỗi rõ.
  assert.match(JSON.stringify(chay(doi(LOI_GIAI, '"BUY"', '"MUA"'), KIEM).ca), /BUY/);
});

test('b56: code giống nhau ở hai bản, nháp cũ dùng tên cũ thì bắt đầu lại', async () => {
  const vi = await import('./chu.js'), en = await import('./chu.en.js');
  for (const b of ['CODE', 'SAN_NOI', 'TEST']) for (const k of Object.keys(vi[b])) assert.deepEqual((en[b][k]?.match(/\{\w+\}/g) ?? []).sort(), (vi[b][k].match(/\{\w+\}/g) ?? []).sort(), `${b}.${k}`);
  assert.deepEqual(tenThieu(MAU, 'class Bot:\n    def __init__(self, san):\n        pass\n    def mot_nhip(self):\n        pass'), ['step']);
  assert.deepEqual(tenThieu(MAU, LOI_GIAI), []);
  // Phần lệnh, không tính ghi chú và câu in ra, không có chữ nào ngoài ASCII.
  const lenh = (s) => s.replace(/#.*$/gm, '').replace(/print\(".*?"\)/g, '');
  for (const s of [MAU, LOI_GIAI]) assert.ok(/^[\x20-\x7e\n]*$/.test(lenh(s)));
  assert.equal(MAU.trimEnd().split('\n').length, 18);
});

test('b56: phiếu và ván', () => {
  assert.equal(N, 20);
  assert.ok(ND.kiemPhieu('B') && !ND.kiemPhieu('E'));
  assert.ok(ND.kiemVan({ toi: 300, ma: LOI_GIAI, dat: true, cua: chayBot('dung').lenh, xem: 'ban' }));
  assert.ok(ND.kiemVan({ toi: 300, ma: LOI_GIAI, truot: 3 }) && !ND.kiemVan({ truot: 0 }) && !ND.kiemVan({ truot: 4 }));
  assert.ok(!ND.kiemVan({ toi: 5 }) && !ND.kiemVan({ cua: [[1]] }) && !lenhHop([[1, 0, 1]]));
});

test('b56: cảnh giải thích, bot gốc chỉ có hai lệnh, bot sửa dòng B nhớ lệch đúng một hợp đồng', () => {
  assert.deepEqual([MUA, BAN, SO_LENH, DUT], [1, 21, 2, MAT[0]]);
  assert.deepEqual([TU_CHOI1, LECH], [71, 77]); assert.ok(TU_CHOI.includes(TU_CHOI1));
  for (let n = 0; n < THAT.length; n++) assert.equal(NHO[n] - THAT[n], n < TU_CHOI1 ? 0 : 1);
  assert.equal(THAT[THAT.length - 1], tomTat(chayBot('b')).cuoi); assert.equal(KQ.lai, tomTat(chayBot('b')).lai);
});
