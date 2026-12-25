import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FPT, NGAY } from '../b14/gia-fpt.js';
import { CA, CAO_NHAT, CHON, CUOI, DAY, DEN_DINH, laiCa, LUAT, luatHoiQuy, MUC, MUC_MUA, motCa, muaGiu, namTram, PHI, THAP_LAI, trungBinhCa, XEM } from './mo-phong.js';
import ND from './noi-dung.js';
import * as CANH from './canh.js';

const p1 = (x) => Math.round(x * 1000) / 10;

test('Bài 15: ba mức bán trên phiếu, sau phí', () => {
  assert.deepEqual([85000, 95000, 100000].map((b) => p1(luatHoiQuy(b).ret)), [13.8, 26.2, 12.9]);
  const l = luatHoiQuy(85000).lenh;
  assert.equal(l.length, 1); assert.deepEqual([l[0].ban, NGAY[l[0].t1]], [85670, '30/3']);
  assert.equal(NGAY[luatHoiQuy(95000).lenh[0].t1], '14/4');
  assert.ok(luatHoiQuy(100000).lenh[0].treo);
  assert.equal(p1(muaGiu), 11.7);
});

test('Bài 15: sau khi bán, giá không về lại 75.000', () => {
  for (const b of [85000, 95000]) { const l = luatHoiQuy(b).lenh; assert.equal(l.length, 1); assert.ok(FPT.slice(l[0].t1).every((x) => x[2] > MUC_MUA)); }
  assert.equal(THAP_LAI, 75060); assert.equal(THAP_LAI - MUC_MUA, 60);
  for (const b of [85000, 95000]) { const t1 = luatHoiQuy(b).lenh[0].t1; assert.equal(NGAY[FPT.findIndex((x, i) => i > t1 && x[2] === THAP_LAI)], '10/5'); assert.equal(Math.min(...FPT.slice(t1).map((x) => x[2])), THAP_LAI); }
  assert.ok(FPT[0][2] <= MUC_MUA && FPT[0][0] > MUC_MUA);
});

test('Bài 15: mức bán tốt nhất nằm sát mép vực', () => {
  const tot = MUC.reduce((a, m) => (luatHoiQuy(m).ret > luatHoiQuy(a).ret ? m : a));
  assert.equal(tot, 95500); assert.equal(CAO_NHAT, 95560); assert.equal(FPT[DEN_DINH][1], CAO_NHAT); assert.equal(NGAY[DEN_DINH], '14/4');
  assert.equal(p1(luatHoiQuy(96000).ret), 12.9);
  const dinh = FPT[DEN_DINH][3] / MUC_MUA - 1, cuoi = FPT[CUOI][3] / MUC_MUA - 1;
  const mat = 1 - cuoi / dinh;
  assert.ok(mat > 0.45 && mat < 0.5, `gần một nửa: ${mat}`);
});

test('Bài 15: sáu công ty, ba lành ba hỏng, kết cục đúng loại', () => {
  assert.equal(CA.filter((c) => c.hong).length, 3);
  for (const c of CA) {
    assert.deepEqual(c.gia, motCa(c.seed, c.hong));
    assert.ok(c.gia[XEM] <= DAY && c.gia.slice(0, XEM).every((x) => x > DAY * 0.99));
    assert.ok(c.gia.every((x) => x > 50000 && x < 102000));
    const [them, giu, cat] = CHON.map((k) => laiCa(c, k));
    if (c.hong) assert.ok(cat > giu && giu > them); else assert.ok(them > giu && giu > cat);
  }
});

test('Bài 15: nhìn biểu đồ chỉ đoán đúng 69% công ty nào hỏng', () => {
  const roi = (hong) => Array.from({ length: 500 }, (_, i) => { const g = motCa(i + 1, hong); return g[XEM] / g[XEM - 15] - 1; });
  const lanh = roi(false), hong = roi(true);
  const dung = Math.max(...[...lanh, ...hong].map((m) => (lanh.filter((x) => x > m).length + hong.filter((x) => x <= m).length) / 1000));
  assert.equal(Math.round(dung * 100), 69);
  const [a, b] = trungBinhCa();
  assert.ok(a.them > a.giu && a.giu > 0 && a.cat < 0); assert.ok(b.cat > b.giu && b.giu > b.them);
});

test('Bài 15: cắt lỗ rồi mua lại không đỡ hơn, cắt một lần rồi nghỉ mới đỡ', () => {
  const r = Object.fromEntries(LUAT.map((l) => [l.id, [p1(namTram(l.id, false).ret), p1(namTram(l.id, true).ret)]]));
  assert.deepEqual(r, { khong: [16.5, -15.6], lai: [16.5, -17], hai: [16.5, -17.2], nghi: [16.1, -6.1] });
  assert.equal(namTram('lai', true).lenh.toFixed(1), '3.8');
  assert.equal(namTram('lai', true).lo.toFixed(1), '2.7'); assert.equal(namTram('khong', true).lo, 1);
  assert.equal(PHI, 0.0035);
});

test('Bài 15: số trong câu vận dụng', () => {
  assert.equal(40000 * 0.85, 34000); assert.ok(Math.abs(1 - 37000 / 40000 - 0.075) < 1e-12); assert.ok(Math.abs(1 - 30000 / 50000 - 0.4) < 1e-12);
  assert.ok(FPT[DEN_DINH][0] < 93000 && FPT[DEN_DINH][1] > 93000);
  assert.ok(ND.kiemVan({ buoc: 2, som: true, ban: 95500, chon: ['them', 'cat'], doan: 'khong' }) && !ND.kiemVan({ ban: 95501 }) && !ND.kiemVan({ chon: ['x'] }));
});

test('Bài 15: cảnh giải thích chạy đúng luật của phần 3 trên hai công ty ở phần 2', () => {
  assert.ok(!CA[0].hong && CA[2].hong); assert.equal(CANH.YEU, CA[2].gia);
  assert.deepEqual(CANH.LAN1.lenh.map((l) => [l.mua, l.ban]), [[76020, 86590]]); assert.equal(p1(CANH.LAN1.ret), 13.6);
  assert.equal(CANH.CAT.lenh.length, 3); assert.ok(CANH.CAT.lenh.every((l) => l.ban < l.mua && l.mua <= 76500));
  assert.equal(p1(CANH.CAT.ret), -28); assert.equal(p1(CANH.GIU.ret), -24.9);
  assert.ok(CANH.TUT > 0 && CANH.TUT < XEM); assert.equal(CANH.giaTri(120), 59500); assert.equal(CANH.giaTri(0), 85000);
});
