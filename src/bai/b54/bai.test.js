import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normCdf } from '../../core/stats.js';
import { rng, normal } from '../../core/rng.js';
import { CAP, CAU, CU, ETF, HAO, KHACH, KY_SU, MOI, NEN_NHAN, QUY, SO_CAU, dayGia, gioTay, laiCu, lenhNham, nenLam, nuaNam, tienDay, tong, trung, zCu } from './mo-phong.js';
import ND from './noi-dung.js';
import { GIAY, KHACH2, khung, LAI_CAO, TIEN_BOT } from './canh.js';

const gan = (a, b, s) => assert.ok(Math.abs(a - b) <= s, `${a} khác ${b}`);

test('b54: quỹ bán 50 triệu cổ phiếu', () => {
  gan(tienDay(4) / 1e9, 14.4, 0.05); gan(tienDay(20) / 1e9, 7.5, 0.05); gan((tienDay(4) - tienDay(20)) / 1e9, 6.9, 0.05);
  assert.ok(dayGia(QUY.kl / 4) > 0.01, 'bán dồn thì hớ hơn 1%');
  assert.ok(QUY.kl / 20 / (QUY.kl / 20 + QUY.khac) < 0.1, 'mỗi phiên dưới một phần mười lượng khớp');
  assert.equal(QUY.kl / QUY.may / QUY.lenhCon, 500);
  gan((225 * 60) / 500, 30, 4); // 225 phút khớp liên tục, nửa phút một lệnh
});

test('b54: quỹ chỉ số, người 12 năm, tiến sĩ', () => {
  assert.equal(gioTay, 200); assert.equal(lenhNham, 12); assert.equal(ETF.lenh, 100);
  assert.equal(laiCu(CU.may), 60e6); assert.equal(laiCu(CU.tay), 24e6); assert.equal(CU.tay / CU.may, 0.4);
  gan(normCdf(-zCu(CU.may)), 0.2, 0.03); // năm nửa năm thì chừng một lần lỗ
  const r = rng(5); let lo = 0;
  for (let i = 0; i < 4000; i++) { let s = 0; for (let k = 0; k < 60; k++) s += CU.lai + CU.lech * normal(r); if (s < 0) lo++; }
  gan(lo / 4000, 0.2, 0.04);
  gan(CAP.hao, 0.0043, 0.0001); assert.ok(CAP.lai < CAP.hao);
});

test('b54: máy nhân lợi thế lên, dương hay âm', () => {
  assert.equal(HAO, 0.95);
  gan(nuaNam(0, MOI.may), -114e6, 1); gan(nuaNam(0, MOI.tay), -3.8e6, 1); gan(nuaNam(0, KY_SU.may), -22.8e6, 1);
  assert.ok(nuaNam(1, 10) > nuaNam(1, 1) && nuaNam(0.9, 10) < nuaNam(0.9, 1));
  for (let l = 0; l <= 20; l++) for (let v = 0; v <= 10; v++) assert.ok(Math.abs(nuaNam(l / 10, v)) <= 130e6, 'nằm trong khung biểu đồ');
});

test('b54: bảng chấm', () => {
  assert.deepEqual(KHACH.map((k) => [k.id, tong(k), nenLam(k)]), [['moi', -1, 'tu-choi'], ['quy', 5, 'nhan'], ['ky-su', 1, 'tu-choi'], ['etf', 6, 'nhan'], ['tien-si', 3, 'hen'], ['12-nam', 5, 'nhan']]);
  assert.equal(NEN_NHAN.length, 3);
  assert.equal(trung(['moi', 'quy', 'etf']), 2);
  assert.ok(SO_CAU < KHACH.length * CAU.length);
  assert.ok(ND.kiemPhieu(['moi', 'quy', 'etf']) && !ND.kiemPhieu(['moi', 'moi', 'etf']) && !ND.kiemPhieu(['moi', 'quy']));
  assert.ok(ND.kiemVan({ dang: 'moi', hoi: { moi: ['so'] }, xep: { moi: 'nhan' }, ky: true, lai: 0.5, vong: 4, len: false, xuong: true }));
  assert.ok(!ND.kiemVan({ xep: { la: 'nhan' } }) && !ND.kiemVan({ vong: 99 }));
});

test('b54: số lệnh và số tiền trong cảnh giải thích khớp phần thử', () => {
  const [moi, cu] = KHACH2, k = (t) => khung(t);
  assert.deepEqual(k(GIAY[0]).lenh, [moi.tay, cu.tay]); assert.deepEqual(k(GIAY[0] + GIAY[1]).lenh, [moi.bot, cu.bot]);
  assert.ok(Math.abs(moi.moi * moi.tay - nuaNam(0, MOI.tay) / 1e6) < 1e-9 && Math.abs(moi.moi * moi.bot - nuaNam(0, MOI.may) / 1e6) < 1e-9);
  assert.ok(Math.abs(cu.moi * cu.tay - laiCu(CU.tay) / 1e6) < 1e-9 && Math.abs(cu.moi * cu.bot - laiCu(CU.may) / 1e6) < 1e-9);
  assert.equal(k(99).lai, LAI_CAO); assert.equal(TIEN_BOT(LAI_CAO), nuaNam(LAI_CAO, MOI.may) / 1e6);
});
