import { before, test } from 'node:test';
import assert from 'node:assert/strict';
import { loadPyodide } from 'pyodide';
import { KHUNG_PY, tenThieu } from '../../py/may.js';
import { CA_E, DO, KIEM, LOI_GIAI, MA, MAU, docDo, hoanDoi, nghichDao, phiNam, voiE } from './mo-phong.js';
import ND from './noi-dung.js';
import { E_CAO, E_LO, GIAY as GIAY_CANH, HANG2, khung } from './canh.js';

const gan = (a, b, s = 0.0006) => assert.ok(Math.abs(a - b) < s, `${a} khác ${b}`);
let chayPy;
before(async () => { chayPy = (await loadPyodide()).runPython(KHUNG_PY); });
function chay(ma, kiem = '') {
  const ra = { in: '', ca: [], loi: null };
  ra.loi = JSON.parse(chayPy(ma, kiem, (loai, a, b) => { if (loai === 'in' && a === 'ma') ra.in += b; if (loai === 'ca') ra.ca.push(JSON.parse(a)); }));
  return ra;
}

test('b22: bảng tr. 67 và ba tình huống của hàm cũ', () => {
  assert.deepEqual(MA.map((m) => hoanDoi(voiE(15))[m]), [0.3, 0.26, 0.2, 0.14, 0.1]);
  gan(hoanDoi(voiE(40)).A, 0.533);
  gan(hoanDoi(voiE(-3)).E, 0.406);
  assert.ok(hoanDoi(voiE(-3)).D < 0, 'D bị chia phần âm');
  gan(nghichDao(voiE(15)).A, 0.341);
  gan(nghichDao(voiE(40)).A, 0.367);
});

test('b22: phí theo nhịp đổi danh mục', () => {
  gan(phiNam(12), 0.021, 1e-9);
  gan(phiNam(4), 0.007, 1e-9);
  const con = { thang: 0.019 - phiNam(12), quy: 0.015 - phiNam(4), nam: 0.009 - phiNam(1) };
  assert.ok(con.thang < 0 && con.quy > con.nam);
  gan(con.quy, 0.008, 1e-9); gan(con.nam, 0.00725, 1e-9);
});

test('b22: mã ban đầu trượt đúng bốn ca, lời giải qua hết', () => {
  const cu = chay(MAU, KIEM);
  assert.equal(cu.loi, null);
  assert.deepEqual(cu.ca.map((c) => c.dat), [true, true, false, false, false, false]);
  assert.equal(cu.ca[2].nhan, '0.233');
  assert.equal(hoanDoi(voiE(15)).A, 15 / 50); assert.equal(hoanDoi(voiE(15)).E, 5 / 50);
  assert.match(cu.in, /A 30\.0%[\s\S]*E 10\.0%/);
  const moi = chay(LOI_GIAI, KIEM);
  assert.equal(moi.loi, null);
  assert.ok(moi.ca.every((c) => c.dat), JSON.stringify(moi.ca.filter((c) => !c.dat)));
});

test('b22: ca kiểm nhận cách viết khác và chặn cách viết hỏng', () => {
  const dat = (ma) => chay(ma, KIEM).ca.map((c) => c.dat);
  // Quy tắc thẳng (nhỏ nhất + lớn nhất − P/E), bỏ hẳn mã lỗ khỏi kết quả: cũng hợp lệ.
  assert.ok(dat('def weights(pe):\n    t = {m: x for m, x in pe.items() if x > 0}\n    if not t:\n        return {}\n    lo, hi = min(t.values()), max(t.values())\n    d = {m: lo + hi - x for m, x in t.items()}\n    s = sum(d.values())\n    return {m: v / s for m, v in d.items()}').every(Boolean));
  // Chia đều các mã có lãi: không ưu tiên mã rẻ.
  assert.equal(dat('def weights(pe):\n    k = [m for m in pe if pe[m] > 0]\n    return {m: (1 / len(k) if m in k else 0) for m in pe}')[1], false);
  // Nghịch đảo thô, quên công ty lỗ.
  const tho = dat('def weights(pe):\n    s = sum(1 / x for x in pe.values())\n    return {m: 1 / x / s for m, x in pe.items()}');
  assert.deepEqual(tho.slice(0, 5), [true, true, true, false, false]);
});

test('b22: đo hàm của người học trên bốn tình huống', () => {
  const x = docDo(chay(`${LOI_GIAI}\nprint("nháp")${DO}`).in);
  x.forEach((h, i) => MA.forEach((m, j) => gan(h[j], nghichDao(voiE(CA_E[i]))[m], 1e-4)));
  const cu = docDo(chay(MAU + DO).in);
  cu.forEach((h, i) => MA.forEach((m, j) => gan(h[j], hoanDoi(voiE(CA_E[i]))[m], 1e-4)));
  assert.equal(docDo('không có gì'), null);
  assert.ok(ND.kiemVan({ e: -3, ma: LOI_GIAI, dat: true, cua: x }));
  assert.ok(!ND.kiemVan({ e: 7 }) && !ND.kiemVan({ cua: [[1]] }));
});

test('b22: code giống nhau ở hai bản, nháp cũ dùng tên cũ thì bắt đầu lại', async () => {
  const vi = await import('./chu.js'), en = await import('./chu.en.js');
  for (const b of ['CODE', 'TEST']) assert.deepEqual(Object.keys(en[b]), Object.keys(vi[b]), b);
  assert.deepEqual(tenThieu(MAU, 'def ty_trong(pe):\n    return {}'), ['weights']);
  assert.deepEqual(tenThieu(MAU, LOI_GIAI), []);
  // Phần lệnh, không tính docstring và ghi chú, không có chữ nào ngoài ASCII.
  const lenh = (s) => s.replace(/"""[\s\S]*?"""/g, '').replace(/#.*$/gm, '');
  for (const s of [MAU, LOI_GIAI]) assert.ok(/^[\x20-\x7e\n]*$/.test(lenh(s)));
});

test('b22: cuối mỗi bước của cảnh, cột mỗi mã nhận về đúng là điểm mà hàm cũ dùng', () => {
  let t = 0;
  for (const [i, e] of [CA_E[0], E_CAO, E_LO].entries()) {
    t += GIAY_CANH[i];
    const k = khung(t), tong = k.ma.reduce((s, x) => s + x.pe, 0), w = hoanDoi(voiE(e));
    assert.ok(k.xong);
    for (const a of k.ma) { const cho = k.ma.find((o) => o.toi === a.cot); assert.ok(Math.abs(cho.pe / tong - w[a.m]) < 1e-9 && Math.abs(k.w[a.m] - w[a.m]) < 1e-9); }
  }
  assert.equal(HANG2[0], 'E');
});
