import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chayNgay, COC, duongTB, hetLai, MAY, ngay, SEED, TAY, tayLam, TIN_HIEU, TAY_LAM, trungBinh, VON, vongLap } from './mo-phong.js';

const near = (a, b, tol, m = '') => assert.ok(Math.abs(a - b) <= tol, `${m} ${a} lệch ${b}`);

test('Bài 1: ngày hôm qua, cả hai quy tắc đều lỗ khi bấm tay, máy tách chúng ra', () => {
  const lam = tayLam(SEED), mot = ngay(SEED, 'mot'), hai = ngay(SEED, 'hai');
  assert.equal(mot.length, TIN_HIEU); assert.equal(lam.size, TAY_LAM);
  const t1 = chayNgay(mot, TAY, lam), t2 = chayNgay(hai, TAY, lam), m1 = chayNgay(mot, MAY), m2 = chayNgay(hai, MAY);
  near(t1.diem, -10.4, 0.05); near(t2.diem, -4.7, 0.05);
  assert.ok(t1.diem < t2.diem && t2.diem < 0, 'Một lỗ nặng hơn Hai');
  near(t1.giaTre, 1.2, 0.05, 'Một mua đắt thêm'); near(t2.giaTre, -0.3, 0.05, 'Hai mua rẻ bớt');
  assert.ok(m1.diem > 0 && m2.diem < t2.diem, 'máy cứu Một, làm Hai lỗ thêm');
  assert.deepEqual(ngay(SEED, 'mot'), mot, 'cùng seed ra cùng ngày');
});

test('Bài 1: thanh kéo có đúng hai mốc như lời viết', () => {
  const mot = ngay(SEED, 'mot'), hai = ngay(SEED, 'hai'), het = hetLai(mot);
  assert.equal(het, 22.5);
  assert.ok(chayNgay(mot, het - 0.5).diem > 0);
  for (let s = het; s <= 60; s += 0.5) assert.ok(chayNgay(mot, s).diem <= 0, `Một ở ${s} giây`);
  for (let s = 0.5; s <= 60; s += 0.5) assert.ok(chayNgay(hai, s).diem < 0, `Hai ở ${s} giây`);
  for (const [, v] of [...duongTB(mot), ...duongTB(hai)]) assert.ok(v > -1 && v < 2, 'đường nằm trong khung biểu đồ');
});

test('Bài 1: trung bình nhiều ngày khớp công thức, và ngày đánh lừa chiếm khoảng 1 trên 6', () => {
  const N = 2000, tong = { t1: 0, t2: 0, m1: 0, m2: 0 };
  let lua = 0, tach = 0;
  for (let s = 10_001; s <= 10_000 + N; s++) {
    const lam = tayLam(s), a = ngay(s, 'mot'), b = ngay(s, 'hai');
    const t1 = chayNgay(a, TAY, lam).diem, t2 = chayNgay(b, TAY, lam).diem, m1 = chayNgay(a, MAY).diem, m2 = chayNgay(b, MAY).diem;
    tong.t1 += t1 / N; tong.t2 += t2 / N; tong.m1 += m1 / N; tong.m2 += m2 / N;
    lua += t1 < t2; tach += m1 > m2;
  }
  near(tong.t1, trungBinh('mot', TAY, 28), 0.8); near(tong.t2, trungBinh('hai', TAY, 28), 0.8);
  near(tong.m1, trungBinh('mot', MAY, 40), 0.9); near(tong.m2, trungBinh('hai', MAY, 40), 0.9);
  assert.equal(trungBinh('mot', TAY, 28).toFixed(1), '-2.8'); assert.equal(trungBinh('hai', TAY, 28).toFixed(1), '-17.5');
  near(lua / N, 1 / 6, 0.03); assert.ok(tach / N > 0.99, 'máy luôn tách được hai quy tắc');
});

test('Bài 1: rút vị thế thì hết tiền cọc sau 6 giây', () => {
  const quen = vongLap(true), nho = vongLap(false);
  assert.equal(0.2 * 1250 * 100_000, COC * 1e6);
  assert.equal(quen.find((v) => v.giu * COC === VON).giay, 6);
  assert.equal(Math.max(...quen.map((v) => v.giu)), 4);
  assert.ok(nho.every((v) => v.giu === 1));
  assert.equal(30 / 2.5, 12, 'máy nhanh hơn người ít nhất 12 lần, tr. 4');
});
