import { before, test } from 'node:test';
import assert from 'node:assert/strict';
import { loadPyodide } from 'pyodide';
import { KHUNG_PY, tenThieu } from '../../py/may.js';
import { CHO, DO, KIEM, LOI_GIAI, LUAT, MAU, NHIEU_LENH, NHIP, SO_LENH, cham, chayCho, chiCham, docDo, giaThat, lenhCua } from './mo-phong.js';
import * as C from './canh.js';
import ND from './noi-dung.js';

let chayPy;
before(async () => { chayPy = (await loadPyodide()).runPython(KHUNG_PY); });
function chay(ma, kiem = '') {
  const ra = { in: '', ca: [], loi: null };
  ra.loi = JSON.parse(chayPy(ma, kiem, (loai, a, b) => { if (loai === 'in' && a === 'ma') ra.in += b; if (loai === 'ca') ra.ca.push(JSON.parse(a)); }));
  return ra;
}
const dat = (ma) => chay(ma, KIEM).ca.map((c) => c.dat);

test('b33: con số trong bài, thị trường vắng', () => {
  const ds = lenhCua('vang'), chi = chiCham(ds), c = cham(ds, LUAT.cham), t = cham(ds, LUAT.that), x = cham(ds, LUAT.xuyen);
  assert.equal(ds.length, SO_LENH); assert.equal(giaThat('vang', -2), 24_900);
  assert.equal(chi.length, 161); assert.equal(chi.filter((o) => o.that).length, 1);
  assert.deepEqual([c.khop, c.ma, c.sot], [668, 160, 0]);
  assert.deepEqual([x.khop, x.ma, x.sot], [507, 0, 1]); assert.equal(t.khop, 508);
  assert.equal(Math.round(c.laiMa * 50), 172);
  assert.ok(c.lai > 0 && t.lai < -0.9, 'báo cáo lãi, lệnh thật lỗ');
  for (const o of chi.slice(0, 4)) { assert.ok(!o.that && o.truoc > o.taiX); assert.equal(Math.min(...o.gia), -2); assert.equal(o.gia.length, NHIP); }
});

test('b33: kết luận đứng vững trên 60.000 lệnh khác, không nhờ một seed', () => {
  const v = chayCho('vang', 60_000, 7), d = chayCho('dong', 60_000, 7), chi = chiCham(v);
  assert.ok(chi.filter((o) => o.that).length / chi.length < 0.03);
  assert.ok(Math.abs(cham(v, LUAT.cham).lai) < 0.05, 'luật chạm trông như hòa vốn');
  assert.ok(cham(v, LUAT.that).lai < -0.9);
  assert.ok(cham(v, LUAT.cham).laiMa > 3);
  assert.ok(Math.abs(cham(v, LUAT.that).lai * 50 - NHIEU_LENH.that) < 1.5);
  const ngan = chiCham(chayCho('vang', 60_000, 7, { cho: 100 }));
  assert.ok(Math.abs(ngan.filter((o) => o.that).length / ngan.length * 100 - NHIEU_LENH.choNgan) < 1.5);
  // Thị trường đông: luật chạm sát thật hơn, luật xuyên cho lãi thấp hơn thật.
  const dt = cham(d, LUAT.that), dc = cham(d, LUAT.cham), dx = cham(d, LUAT.xuyen);
  assert.ok(Math.abs(dc.lai - dt.lai) < 0.3 && dx.lai < dt.lai - 0.5 && Math.abs(dc.khop - dt.khop) < 600);
  const mot = lenhCua('dong');
  assert.ok(Math.abs(cham(mot, LUAT.cham).lai - cham(mot, LUAT.that).lai) < Math.abs(cham(mot, LUAT.xuyen).lai - cham(mot, LUAT.that).lai));
  // Cổ phiếu vắng: giả định ghi trong đề bài.
  assert.ok(Math.abs(v.reduce((s, o) => s + o.truoc, 0) / 60_000 - 1000) < 10); assert.equal((1 + CHO.vang.kl) / 2, 10.5);
  const sot = cham(d, LUAT.xuyen).sot / 60_000;
  assert.ok(sot > 0.04 && sot < 0.055, String(sot));
  assert.equal(cham(v, LUAT.xuyen).ma + cham(d, LUAT.xuyen).ma, 0, 'giá đã xuống dưới giá đặt thì lệnh chắc chắn khớp');
});

test('b33: mã ban đầu chỉ qua một ca, lời giải qua hết', () => {
  assert.deepEqual(dat(MAU), [true, false, false, false, false, false, false]);
  const r = chay(LOI_GIAI, KIEM);
  assert.equal(r.loi, null); assert.equal(r.ca.length, 7);
  assert.ok(r.ca.every((c) => c.dat), JSON.stringify(r.ca));
});

test('b33: từng lỗi hay gặp bị đúng ca của nó bắt', () => {
  const thay = (a, b) => { assert.ok(LOI_GIAI.includes(a), a); return dat(LOI_GIAI.replace(a, b)); };
  assert.equal(thay('< order["price"]', '<= order["price"]')[1], false);
  assert.equal(thay('return min(order["remaining"], tick["volume"])', 'return order["remaining"]')[2], false);
  assert.equal(thay('if tick["time"] <= order["placed_at"]:', 'if False:')[3], false);
  // Chỉ nhìn trước đúng một giây cũng phải bị bắt, và chỉ test thứ năm bắt được.
  assert.deepEqual(thay('tick["time"] <= order["placed_at"]', 'tick["time"] < order["placed_at"]'), [true, true, true, true, false, true, true]);
  assert.equal(thay('through = tick["price"] > order["price"]', 'through = tick["price"] < order["price"]')[5], false);
  assert.equal(thay('> order["price"]', '>= order["price"]')[6], false);
  // Cách viết khác vẫn được nhận.
  assert.ok(dat('def fill(order, tick):\n    d = 1 if order["side"] == "BUY" else -1\n    ok = tick["time"] > order["placed_at"] and d * (order["price"] - tick["price"]) > 0\n    return min(order["remaining"], tick["volume"]) if ok else 0\n').every(Boolean));
});

test('b33: code giống nhau ở hai bản, nháp cũ dùng tên cũ thì bắt đầu lại', async () => {
  const vi = await import('./chu.js'), en = await import('./chu.en.js');
  for (const b of ['TEN_CHO', 'CODE', 'TEST']) assert.deepEqual(Object.keys(en[b]), Object.keys(vi[b]), b);
  assert.deepEqual(tenThieu(MAU, 'def khop(lenh, tick):\n    return 0'), ['fill']);
  assert.deepEqual(tenThieu(MAU, LOI_GIAI), []);
  // Phần lệnh, không tính docstring và ghi chú, không có chữ nào ngoài ASCII.
  const lenh = (s) => s.replace(/"""[\s\S]*?"""/g, '').replace(/#.*$/gm, '');
  for (const s of [MAU, LOI_GIAI]) assert.ok(/^[\x20-\x7e\n]*$/.test(lenh(s)));
});

test('b33: đo hàm của người học trên hai thị trường', () => {
  const moi = docDo(chay(`${LOI_GIAI}\nprint("nháp")${DO()}`).in);
  assert.deepEqual(moi.vang.slice(0, 3), [507, 0, 1]); assert.deepEqual(moi.dong.slice(0, 3), [612, 0, 47]);
  const cu = docDo(chay(MAU + DO()).in), c = cham(lenhCua('vang'), LUAT.cham);
  assert.deepEqual(cu.vang.slice(0, 3), [c.khop, c.ma, c.sot], 'Python và JS cùng một kết quả');
  const on = docDo(chay(LOI_GIAI.replace('def fill(order, tick):', 'def fill(order, tick):\n    print("x" * 50)') + DO()).in);
  assert.deepEqual(on, moi, 'hàm có print vẫn đo được');
  assert.equal(docDo('không có gì'), null);
  assert.equal(CHO.dong.an, 10);
  assert.ok(ND.kiemVan({ lenh: 3, mo: true, dem: true, chang: 2, ma: LOI_GIAI, dat: true, cho: 'dong', cua: moi }));
  assert.ok(ND.kiemVan({ chang: 2, truot: 3 }) && !ND.kiemVan({ truot: 4 }));
  assert.ok(!ND.kiemVan({ lenh: 4 }) && !ND.kiemVan({ cua: { vang: [1, 2, 3, 4] } }) && !ND.kiemVan({ cua: { vang: [1.5, 2, 3, 4], dong: [1, 2, 3, 4] } }));
});
const cuoiBuoc = (n) => C.khung(C.GIAY.slice(0, n).reduce((a, b) => a + b));
test('b33: cảnh hàng chờ khớp mô phỏng', () => {
  const o = chiCham(lenhCua('vang'))[0], b = cuoiBuoc(2), c = cuoiBuoc(3);
  assert.equal(C.CHAM.o, o); assert.equal(b.hang, o.truoc - o.taiX); assert.equal(b.hang, 457); assert.equal(C.CHAM.lai, 300);
  assert.equal(c.hang, 0); assert.ok(C.XUYEN.o.that && C.XUYEN.o.xuyen); assert.equal(C.XUYEN.lai, -150); assert.ok(c.xong && c.bao);
  // Tính lại hàng chờ từ giá và khối lượng cho cả 1.000 lệnh phải ra đúng kết luận khớp thật của mô phỏng.
  for (const x of lenhCua('vang')) assert.equal(C.hangCho(x).at(-1) === 0, x.that);
});
