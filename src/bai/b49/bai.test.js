import { test } from 'node:test';
import assert from 'node:assert/strict';
import { binomTail } from '../../core/stats.js';
import { BIEN, chayLuat, chiaCot, cuoi, DEM, demNhanRa, DOAN_BUA, doLech, giaCua, KHUNG, LECH, mayVe, NHAN_RA, SAU, SIGMA, SO_MA, SO_XAO, THAT, xao } from './mo-phong.js';
import ND from './noi-dung.js';

const p1 = (x) => Math.round(x * 1000) / 10;
test('Bài 49: máy vẽ giữ trong ±7%, độ lệch chuẩn khoảng 2,3%, 100 mã không phải lô may', () => {
  const r = mayVe(5, 5000);
  assert.ok(r.every((x) => Math.abs(x) <= BIEN)); assert.ok(Math.abs(doLech(r) - SIGMA) < 0.001);
  assert.deepEqual(DEM, { up: 21, down: 18, tong: 39 });
  let k = 0; for (let s = 1; s <= 20000; s++) if (Math.abs(cuoi(mayVe(100000 + s))) > LECH) k++;
  assert.ok(Math.abs(k / 20000 - 0.4) < 0.015, `tỷ lệ chung ${k / 20000}`);
});
test('Bài 49: sáu hình có đúng hai mã thật, đoán bừa', () => {
  assert.deepEqual(SAU.filter((h) => h.ma).map((h) => h.ma).sort(), ['FPT', 'NSC']);
  for (const h of SAU) { const g = giaCua(h); assert.ok(Math.min(...g) > KHUNG[0] && Math.max(...g) < KHUNG[1], JSON.stringify(h)); }
  // Đếm hết 15 cặp có thể chọn.
  const d = [0, 0, 0]; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) d[[i, j].filter((x) => SAU[x].ma).length]++;
  assert.deepEqual(d.map((x) => x / 15), DOAN_BUA);
  assert.equal(Math.round(DOAN_BUA[2] * 1000), 67); assert.equal(Math.round(DOAN_BUA[0] * 1000), 400);
});
test('Bài 49: lãi trên giá thật và phép xáo', () => {
  assert.equal(THAT.FPT.length, 61); assert.equal(THAT.NSC.length, 59);
  assert.deepEqual([p1(cuoi(THAT.FPT)), p1(cuoi(THAT.NSC))], [13.3, 10.7]);
  assert.deepEqual(['mot', 'muoi', 'giam'].map((k) => p1(chayLuat(THAT.FPT, k).lai)), [9.3, 14.4, -1.4]);
  assert.deepEqual(['mot', 'muoi', 'giam'].map((k) => p1(chayLuat(THAT.NSC, k).lai)), [5.9, 2.4, -7.8]);
  for (const ma of ['FPT', 'NSC']) for (const k of ['mot', 'muoi', 'giam']) {
    const x = xao(ma, k), c = chiaCot(x);
    assert.ok(x.hon > 100, 'không luật nào qua mức 50 trên 1.000');
    if (x.that < 0) assert.ok(x.hon > 500, 'luật lỗ thì phần lớn lần xáo khá hơn');
    assert.equal(c.reduce((s, y) => s + y.n, 0), SO_XAO);
    assert.equal(c.filter((y) => y.k >= 0).reduce((s, y) => s + y.n, 0), x.hon);
  }
  assert.equal(xao('FPT', 'mot').hon, 185); assert.equal(xao('FPT', 'muoi').hon, 135);
});
test('Bài 49: phép xáo nhận ra mẫu hình thật khi đủ phiên, và ít kêu nhầm', () => {
  for (const n of [60, 250, 1000]) assert.equal(demNhanRa(n), NHAN_RA[n], `${n} phiên`);
  assert.ok(demNhanRa(250, 0) / SO_MA < 0.07);
});
test('Bài 49: năm lần thắng liền', () => {
  assert.ok(Math.abs(binomTail(5, 5, 0.5) * 1000 - 31.25) < 1e-9);
  assert.ok(Math.abs(1 - (31 / 32) ** 30 - 0.61) < 0.005);
});
test('Bài 49: ván chơi dở', () => {
  assert.ok(ND.kiemVan({ ve: true, chon: [2, 4], xao: ['FPT-mot'], lat: true, ma: 'FPT', luat: 'mot', tien: false, dai: 250 }));
  assert.ok(!ND.kiemVan({ chon: [2, 2] }) && !ND.kiemVan({ xao: ['ABC-mot'] }));
});

test('Bài 49: cảnh giải thích dùng đúng phép xáo của phần thử', async () => {
  const { GIAY, khung, kqXao, LAN, N, R } = await import('./canh.js');
  const x = xao('FPT', 'mot'), k = kqXao();
  assert.equal(LAN[0].lai, x.that); assert.equal(k.hon, x.hon); assert.equal(k.cot.filter((c) => c.k >= 0).reduce((s, c) => s + c.n, 0), x.hon);
  for (const l of LAN) { assert.deepEqual([...l.r].sort(), [...R].sort()); assert.ok(x.ds.concat(x.that).includes(l.lai)); assert.ok(R.every((v, j) => l.r[l.cho[j]] === v)); assert.equal(l.giu.length, N); }
  assert.ok(Math.abs(LAN[1].gia.at(-1) - LAN[0].gia.at(-1)) < 1e-6, 'xáo xong giá cuối kỳ không đổi');
  assert.equal(khung(GIAY[0] + GIAY[1]).p, 1); assert.equal(khung(GIAY[0] + GIAY[1] + GIAY[2]).xao, 1);
});
