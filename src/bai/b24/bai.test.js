import { test } from 'node:test';
import assert from 'node:assert/strict';
import { E_BOT, GIA, KHOE, LAP, PHUT, SAU_PHIEU, SEED, chamMuc, chay, coIt, haiTheGioi, hoa, matKhi, thi } from './mo-phong.js';

const gan = (a, b, e = 0.05) => assert.ok(Math.abs(a - b) < e, `${a} khác ${b}`);
test('b24: tiền của từng cách chơi khi tin là giả', () => {
  gan(chay('ban', 'ggg').lai, -4.2); gan(chay('nua', 'ggg').lai, -2.1); gan(chay('cho', 'ggg').lai, 0); gan(chay('mua', 'ggg').lai, 0.9);
  gan(chay('cho', 'ggd').lai, -7.2);  // bán lúc −0,6% ở phút 13:12
  gan(chay('cho', 'gdg').lai, -10.2); // bán đúng đáy −0,9% rồi mua lại ở giá cũ
  gan(chay('ban', 'gdg').lai, 4.8);   // bán −0,3%, mua lại −0,9%
  gan(chay('cho', '').lai, -6); gan(chay('cho', 'g').lai, -9); gan(chay('cho', 'gg').lai, -6);
  assert.equal(chay('ban', '').giu, 0);
  // Cách giữ nguyên tới cuối phải khớp cột "tin giả" trong bảng.
  for (const k of Object.keys(SAU_PHIEU)) gan(chay(k, 'ggg').lai, haiTheGioi(k).gia, 1e-9);
  assert.equal(PHUT.length, 5);
  assert.equal(Math.min(...GIA.map((x) => x[1])), -0.9);
});

test('b24: hai thế giới, và số tiền nêu trong lời giải thích', () => {
  const that = Object.fromEntries(Object.keys(SAU_PHIEU).map((k) => [k, haiTheGioi(k).that]));
  gan(that.ban, -4.2); gan(that.nua, -17.1); gan(that.cho, -16.2); gan(that.mua, -44.1);
  assert.equal(Math.min(...Object.values(that)), that.mua);
});

test('b24: ngưỡng bán ngay 26% và 63%', () => {
  assert.equal(Math.round(hoa(0.3) * 100), 26);
  assert.equal(Math.round(hoa(0.9) * 100), 63);
  for (const e of E_BOT) {
    assert.ok(matKhi(hoa(e) + 0.01, e).ban < matKhi(hoa(e) + 0.01, e).cho);
    assert.ok(matKhi(hoa(e) - 0.01, e).ban > matKhi(hoa(e) - 0.01, e).cho);
    // Thanh kéo đi từng 1%: mức nguyên thấp nhất đáng bán phải được chấm đúng, thấp hơn là sớm, cao hẳn là muộn.
    const m = Math.ceil(hoa(e) * 100);
    assert.deepEqual([chamMuc((m - 1) / 100, e), chamMuc(m / 100, e), chamMuc(Math.min(100, m + 4) / 100, e)], ['som', 'dung', 'muon']);
  }
  gan(matKhi(1, 0.9).giu, 30);
  gan(matKhi(1, 0.3).ban, -haiTheGioi('ban').that); gan(matKhi(1, 0.3).cho, -haiTheGioi('cho').that);
});

test('b24: 1.000 đồng xu và mô hình đúng 17 trên 20', () => {
  const v = thi(SEED, 1000);
  assert.equal(v.dung, KHOE); assert.equal(v.day.filter(Boolean).length, 17); assert.equal(v.dungSau, 9);
  assert.equal(Math.round(coIt(1000) * 100), 72);
  assert.ok(coIt(1) < 0.0013 && coIt(5000) > 0.998);
  let dat = 0, sau = 0;
  for (let s = 1; s <= LAP.so; s++) { const t = thi(s, 1000); dat += t.dung >= KHOE; sau += t.dungSau; }
  assert.equal(dat, LAP.dat); assert.equal(Math.round(sau / LAP.so * 10) / 10, LAP.sau);
});
