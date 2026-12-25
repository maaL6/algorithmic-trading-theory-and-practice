import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BANG, banKhop, biChe, catLoBat, doTruot, GIA_DINH, gop, LENH, lechTB, lechXa, saiSo, SO_BAN, SO_LENH, TRUOT } from './mo-phong.js';
import * as C from './canh.js';

const kl = (d) => d.reduce((a, x) => a + x.kl, 0), ghi = (w) => gop(w).map((d) => `${d.gia.toFixed(1)}/${d.kl}`).join(' ');

test('b48: Bảng 05, tr. 188', () => {
  assert.equal(BANG.length, 10); assert.equal(kl(BANG), 820);
  assert.equal(ghi(2), '1082.0/820');
  assert.deepEqual(BANG.filter((d) => d.gia >= LENH).map((d) => [d.gio, d.kl]), [['11:29:56:772', 200]]);
  assert.ok(Math.abs(lechTB - 0.26) < 0.005);
});

test('b48: gộp dày hơn thì còn nhiều giá hơn, nhưng 1.082,5 mất ở mọi cửa sổ', () => {
  assert.equal(ghi(1), '1082.4/404 1082.0/416');
  assert.equal(ghi(0.5), '1081.6/22 1082.4/382 1082.3/40 1082.0/376');
  assert.equal(ghi(0.25), '1081.5/19 1081.6/3 1082.0/144 1082.4/238 1082.3/40 1081.7/366 1082.0/10');
  assert.equal(gop(0.25).length, 7);
  for (const w of [2, 1, 0.5, 0.25]) { assert.equal(kl(gop(w)), 820); assert.equal(banKhop(gop(w), LENH), false); }
});

test('b48: chỗ bị che khi gộp 2 giây', () => {
  assert.deepEqual(biChe(1082.5, 1081.6, 2), { ban: true, cat: true }); assert.deepEqual(biChe(1082.3, 1081.5, 2), { ban: true, cat: true });
  assert.deepEqual(biChe(1082, 1082, 2), { ban: false, cat: false }); assert.deepEqual(biChe(1082.6, 1081.4, 2), { ban: false, cat: false });
  assert.equal(catLoBat(gop(0.25), 1081.5), true);
});

test('b48: đo trượt giá bằng 30, 100, 1.000 lệnh', () => {
  assert.deepEqual(SO_LENH.map((n) => saiSo(n).toFixed(2)), ['0.18', '0.10', '0.03']);
  assert.ok(lechXa(30) > lechXa(100) && lechXa(100) > lechXa(1000)); assert.equal(lechXa(1000), 0);
  for (const n of SO_LENH) { assert.equal(doTruot(n).length, SO_BAN); for (const x of doTruot(n)) assert.ok(x > GIA_DINH && x < 0.6); }
  assert.equal(Math.round(2000 * (TRUOT - GIA_DINH) * 100_000), 40_000_000);
});

test('b48: phép tính trong câu vận dụng', () => { assert.ok(70 / 45 > 1.5 && 70 / 45 < 1.6); });

test('b48: cảnh dồn mười lần khớp về đúng các dòng của gop()', () => {
  const [a, b, c] = [5, 10, 16].map(C.khung);
  assert.deepEqual(a.diem.map((d) => [d.t, d.gia]), BANG.map((d) => [d.t, d.gia]));
  for (const [k, w] of [[b, 2], [c, 0.25]]) {
    assert.equal(k.w, w); const cot = new Map();
    for (const d of k.diem) { const n = cot.get(d.t) ?? { t: d.t, kl: 0 }; n.kl += d.kl; n.gia = d.gia; cot.set(d.t, n); }
    assert.deepEqual([...cot.values()], gop(w).map(({ t, kl: q, gia }) => ({ t, kl: q, gia })));
  }
  assert.equal(C.demDong(0.25), 7); assert.equal(C.caoNhat(0.25), 1082.4);
});
