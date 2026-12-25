import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BAN_SACH, choDu, deNghi, dinh, dung, GIEO, NGAY, seedCua, sinh, SO_LUAT, TEN, TOI_DA, trieu, VO_LY } from './mo-phong.js';
import ND from './noi-dung.js';
import * as CANH from './canh.js';
import { TY_LE } from '../../sim/ban.js';

const may = (s) => { const d = sinh(s); return dung(d, choDu(d, [])).buoc; };
test('b35: 16 luật, hai luật thật không mang tên vô lý, mỗi tên dùng đúng một lần', () => {
  assert.equal(SO_LUAT, 16); assert.equal(TEN.length, 16);
  for (let s = 1; s <= 60; s++) { const { ten } = sinh(s); assert.equal(new Set(ten).size, 16); assert.ok(ten[0] < 16 - VO_LY && ten[1] < 16 - VO_LY); }
});
test('b35: trung bình 1.000 ván đúng như số in trên bài', () => {
  const A = { hl: Array(8).fill(0), hc: Array(8).fill(0), ns: Array(8).fill(0) }; let hon = 0, kem = 0, dd = 0, loD = 0, lo8 = 0;
  for (let s = 1; s <= GIEO.SO_VAN; s++) {
    const b = may(s); assert.equal(b.length, TOI_DA);
    b.forEach((x, i) => { for (const k in A) A[k][i] += x[k] / GIEO.SO_VAN; });
    const q = b[dinh(b, 'hc')].ns, z = b[7].ns; dd += q / GIEO.SO_VAN; hon += q > z; kem += q < z; loD += q < 0; lo8 += z < 0;
  }
  for (const k in A) assert.deepEqual(A[k].map((x) => +x.toFixed(2)), GIEO[k], k);
  assert.deepEqual([+dd.toFixed(2), hon, kem, loD, lo8], [GIEO.dungDinh, GIEO.hon, GIEO.kem, GIEO.loDung, GIEO.lo8]);
  assert.equal(GIEO.ns.indexOf(Math.max(...GIEO.ns)), 1); assert.equal(GIEO.hl.indexOf(Math.max(...GIEO.hl)), 6);
});
test('b35: hai ván chọn sẵn cho thấy huấn luyện lên mà năm sau xuống', () => {
  assert.deepEqual([0, 1, 2, 3].map(seedCua), [114, 186, 1, 2]);
  const a = may(114), b = may(186);
  assert.ok(a[0].that && a[1].that); assert.equal(dinh(a, 'hc'), 1); assert.ok(a[1].ns > 2 && a[7].ns < -1 && a[7].hl > a[1].hl);
  assert.equal(dinh(b, 'hc'), 3); assert.ok(b[3].ns > b[7].ns && b[7].hl > b[3].hl);
  for (const x of [...a, ...b]) for (const v of [x.hl, x.hc]) assert.ok(v > -1.5 && v < 5.5);
});
test('b35: máy đề nghị luật có Sharpe huấn luyện cao nhất, đúng như điểm sau khi thêm', () => {
  const d = sinh(114), de = deNghi(d, []); assert.ok(Math.abs(dung(d, [de.j]).buoc[0].hl - de.hl) < 1e-12);
  const de2 = deNghi(d, [], [de.j]); assert.ok(de2.hl <= de.hl && de2.j !== de.j);
  assert.equal(deNghi(d, [0], Array.from({ length: 15 }, (_, i) => i + 1)), null);
  assert.equal(NGAY.reduce((x, y) => x + y), 1000); assert.equal(trieu(1), 15);
});
test('b35: Bảng 03 và câu kể quanh nó', () => {
  const ng = BAN_SACH.map((b) => b.lai[1]), tr = BAN_SACH.map((b) => b.lai[0]);
  assert.equal(Math.max(...ng), ng[1]); assert.equal(Math.min(...ng), ng[2]); assert.equal(Math.max(...tr), tr[2]);
  assert.ok(BAN_SACH[2].sharpe[0] < BAN_SACH[1].sharpe[0]); assert.ok(BAN_SACH[1].sharpe[1] > BAN_SACH[2].sharpe[1]);
});
test('b35: câu vận dụng và tỷ lệ gãy', () => {
  assert.equal(175 - 6, 169); assert.equal(31 - 24, 7);
  const ty = (k) => { const g = ['quan-tinh', 'hoi-quy', 'luoi']; return g.reduce((s, x) => s + TY_LE[x][k].hong6, 0) / g.reduce((s, x) => s + TY_LE[x][k].toi6, 0); };
  assert.ok(ty('vung') < ty('dinh') && ty('dinh') < ty('thu') && ty('thu') < ty('muoi'));
});
test('b35: ván lưu', () => {
  assert.ok(ND.kiemVan({ v: [{ chon: [], bo: [], xong: false }], mo: false, xem: 'luat' }));
  assert.ok(ND.kiemVan({ v: [{ chon: [1, 2], bo: [3], xong: true }, { chon: [0], bo: [], xong: true }], mo: true, xem: 'cap' }));
  assert.ok(!ND.kiemVan({ v: [{ chon: [1, 1], bo: [], xong: false }] })); assert.ok(!ND.kiemVan({ v: [{ chon: [16], bo: [] }] })); assert.ok(!ND.kiemVan({ v: [{}] }));
});

test('b35: cảnh giải thích, luật được chọn là luật máy gợi ý ở lượt 1 và năm sau luật nào cũng làm Sharpe giảm', () => {
  const d = sinh(seedCua(0)), b = may(114);
  assert.deepEqual(b.slice(0, 2).map((x) => x.j), [0, 1]); assert.equal(CANH.CHON, b[2].j); assert.equal(d.ten[CANH.CHON], CANH.TEN_CHON);
  assert.equal(CANH.THEM.length, 14); assert.equal(CANH.THEM[0].j, CANH.CHON); assert.ok(CANH.THEM.every((x) => x.ns < CANH.NEN.ns));
  assert.deepEqual([CANH.NEN.hl, CANH.NEN.ns, CANH.THEM[0].hl, CANH.THEM[0].ns].map((x) => +x.toFixed(2)), [2.35, 2.16, 2.67, 0.58]); assert.equal(CANH.DINH, 1);
});
