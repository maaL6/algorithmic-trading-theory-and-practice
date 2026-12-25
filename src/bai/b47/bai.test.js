import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chay, gac, gacTheoLuat, hetVon, lo3, KHONG_SAN, LUAT, namThua, NAM_THUA, nhanDuoc, SO_TK, TIN } from './mo-phong.js';
import { num, pct } from '../../core/format.js';
import ND from './noi-dung.js';

// Con số trong test viết kiểu Việt Nam; ở chế độ tiếng Anh thì đổi 14,26% thành 14.26%.
const so = (s) => (globalThis.__CHIN_EN__ ? s.replace(/[.,]/g, (c) => (c === ',' ? '.' : ',')) : s);

test('b47: cú sập ba phiên và mức giảm làm hết vốn', () => {
  assert.equal(pct(lo3(1), 2), so('14,26%')); assert.equal(pct(lo3(2.6), 1), so('34,1%')); assert.equal(pct(hetVon(1.2), 1), so('83,3%'));
});

test('b47: phần tự duyệt, bốn cách làm', () => {
  assert.equal(TIN.filter((s) => s < 0).length, 2);
  const het = gac(TIN.map(() => true)), hep = gac(gacTheoLuat(...LUAT.hep)), rong = gac(gacTheoLuat(...LUAT.rong));
  assert.deepEqual([het.beta, rong.beta, hep.beta], [2.6, 1.4, 1.2]);
  assert.deepEqual([het.nhan, rong.nhan, hep.nhan], [12, 6, 5]);
  assert.ok(het.truoc > hep.truoc && het.truoc - hep.truoc < 0.02); assert.ok(hep.sau - het.sau > 0.15);
  assert.equal(gac(TIN.map(() => false)).beta, 1);
});

test('b47: luật chỉ nhận tín hiệu trong vùng, hoặc đang kéo về vùng', () => {
  assert.equal(nhanDuoc(1.4, 1, 0.5, 1.5), false); assert.equal(nhanDuoc(1.4, -1, 0.5, 1.5), true);
  assert.equal(nhanDuoc(1.9, -1, 0.8, 1.2), true); assert.equal(nhanDuoc(1.9, 1, 0.8, 1.2), false); assert.equal(nhanDuoc(0.2, 1, 0.8, 1.2), true);
});

test('b47: 1.000 tài khoản, có và không có cú sập', () => {
  const o = Object.fromEntries(Object.entries(LUAT).map(([k, l]) => [k, chay(...l)]));
  for (const k in o) assert.equal(o[k].luc.length, SO_TK);
  assert.ok(o.het.em > o.rong.em && o.rong.em > o.hep.em && o.hep.em > o.khong.em && o.khong.em > 0);
  assert.ok(o.het.co < o.rong.co && o.rong.co <= o.hep.co && o.hep.co < o.khong.co);
  assert.ok(o.het.te < -0.5 && o.rong.te > -0.3); assert.ok(o.het.nua > 80 && o.rong.nua === 0);
  assert.ok(o.rong.bo > 0.2 && o.rong.bo < 0.3);
  for (const [k, l] of Object.entries(LUAT)) for (const b of o[k].luc) assert.ok(b >= l[0] - 1e-9 && b <= l[1] + 1e-9);
});

test('b47: đổi seed thì vẫn mất ít lúc êm, đỡ hẳn lúc sập, và khoảng 4 năm', () => {
  for (const s of [11, 12]) assert.equal(Math.round(namThua(s, 100_000)), NAM_THUA);
  assert.equal(Math.round(namThua(99999, SO_TK)), 16); // 1.000 tài khoản thì con số này nhảy lung tung
});

test('b47: bỏ giới hạn dưới rồi kéo giới hạn trên thì tiến độ đã lưu vẫn đọc được', () => {
  assert.ok(ND.kiemVan({ dang: 'tay', san: KHONG_SAN, tran: 2, thu: ['hep', 'tay'], mo: 2 }));
  assert.ok(!ND.kiemVan({ dang: 'tay', san: -3, tran: 2 })); assert.ok(!ND.kiemVan({ dang: 'tay', san: 1 }));
});

test('b47: phép tính trong câu vận dụng', () => {
  assert.equal((900 - 4 * 170) / 1000, 0.22); assert.equal(Math.round((4 * 170) / 900 * 4), 3); // phần short lỗ mất khoảng ba phần tư
  assert.equal(num((900 + 680) / 1000, 1), so('1,6')); assert.ok((900 - 6 * 170) / 1000 < 0);
  assert.equal(9 - 12, -3); assert.equal(2 * 12, 24);
});

test('b47: chồng beta và vốn trong cảnh khớp phần tự duyệt', async () => {
  const C = await import('./canh.js');
  for (const c of C.CACH) { assert.ok(Math.abs(C.VON[c].at(-1)[1] - 100 * C.KQ[c].sau) < 1e-9); assert.equal(C.VON[c].length, 16); }
  assert.deepEqual([C.mieng(C.KQ.het.beta), C.mieng(C.KQ.hep.beta)], [13, 6]); assert.equal(C.khung(C.GIAY[0]).n, TIN.length); assert.equal(C.khung(C.GIAY[0] + C.GIAY[1]).ngay, 15);
  assert.equal(C.nghin().hep.co, chay(...LUAT.hep).co);
});
