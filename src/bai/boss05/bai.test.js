import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BA_CAP, BOI, NAM_CAP, SO_LUAT, SUT_MAU, VON_THANG } from './mo-phong.js';
import ND from './noi-dung.js';
import * as B from '../../sim/ban.js';

const { TY_LE } = B;

const vong = (id) => ND.vong.find((v) => v.id === id), von = (id, p) => vong(id).options.find((o) => o.id === p).von;
const gan = (a, b, d = 0.05) => assert.ok(Math.abs(a - b) <= d, `${a} khác ${b}`);
test('boss05: ba cặp theo thước đã chốt', () => {
  const [a, b, c] = BA_CAP; gan(a.lai / a.sut, 3.2, 1e-9); gan(b.lai / b.sut, 4, 1e-9); gan(c.lai / c.sut, 5, 1e-9);
  assert.deepEqual(BA_CAP.map((x) => -(x.sut * 50) / 100), ['a', 'b', 'c'].map((p) => von('x05-thuoc', p)));
});
test('boss05: số lần chạy và tiền máy', () => {
  assert.equal(10 ** 4 * 1500, 15e6); assert.ok(10 * 10 * 1500 === 150000 && 150000 <= 180000); assert.equal(von('x05-muoi-nghin', 'luoi'), -15);
  assert.equal(4 * 10 - 3, 37); assert.equal(3 ** 4, 81); assert.equal(37 + 81, 118); assert.ok(118 * 1500 < 180000);
});
test('boss05: tiền mất ở vòng số luật là chênh lệch Sharpe hiệu chỉnh', () => {
  const [hai, bon, bay, muoi] = SO_LUAT, mat = (x) => Math.round((x.hc - bon.hc) * 10);
  assert.deepEqual([mat(hai), mat(bay), mat(muoi)], [von('x05-so-luat', 'hai'), von('x05-so-luat', 'bay'), von('x05-so-luat', 'muoi')]);
  gan(bay.hl + bay.hc, bon.hl + bon.hc, 0.11); SO_LUAT.slice(1).forEach((x, i) => assert.ok(x.hl > SO_LUAT[i].hl));
});
test('boss05: tỷ lệ gãy trong lời giải năm cặp', () => {
  const g = ['quan-tinh', 'hoi-quy', 'luoi'], ty = (k) => Math.round((100 * g.reduce((s, x) => s + TY_LE[x][k].hong6, 0)) / g.reduce((s, x) => s + TY_LE[x][k].toi6, 0));
  assert.deepEqual(['vung', 'dinh', 'thu', 'muoi'].map(ty), [32, 38, 60, 76]); assert.equal(3 * TY_LE.thiTruong, 600); assert.equal(NAM_CAP.length, 5);
});
// TY_LE không có cách này nên đếm lại ở đây: mỗi thứ một cặp, lấy ô có tổng lãi 5 × 3 ô quanh nó cao nhất, cùng 600 thị trường.
test('boss05: năm cặp lấy giữa vùng gãy 51%, năm cặp lấy đỉnh ra đúng số của TY_LE', () => {
  const D = B.DOAN, c = B.MAC_DINH.phi / B.DIEM, dem = { dinh: [0, 0], vung: [0, 0] };
  for (const g of ['quan-tinh', 'hoi-quy', 'luoi']) for (let seed = 1; seed <= TY_LE.thiTruong; seed++) {
    const { qua } = B.GIA_THUYET[g], tt = B.thiTruongBan(seed, B.KIEU[g]), tatCa = B.moiViThe(tt.prices, g);
    const phi = (p, q) => (qua === 'phien' ? Math.abs(p) * c : (Math.abs(p - q) * c) / 2);
    const goc = B.chay(tt.returns, tatCa[B.DAU.i][B.DAU.j], qua, c, D.warm, D.inEnd);
    if (!(goc.ret > 0 && goc.lenh >= 300)) continue;
    const lai = tatCa.map((r) => r.map((p) => { const s = [0, 0, 0, 0, 0]; for (let t = D.warm; t < D.inEnd; t++) s[t % 5] += p[t] * tt.returns[t] - phi(p[t], p[t - 1]); return s; }));
    const quanh = (i, j, k) => { let s = 0; for (let a = -2; a <= 2; a++) for (let b = -1; b <= 1; b++) s += lai[i + a][j + b][k]; return s; };
    const chon = { dinh: [], vung: [] };
    for (let k = 0; k < 5; k++) {
      let x = null, y = null;
      for (let i = 0; i < lai.length; i++) for (let j = 0; j < lai[0].length; j++) {
        if (!x || lai[i][j][k] > x.v) x = { i, j, v: lai[i][j][k] };
        if (i > 1 && i < lai.length - 2 && j > 0 && j < lai[0].length - 1) { const v = quanh(i, j, k); if (!y || v > y.v) y = { i, j, v }; }
      }
      chon.dinh.push(x); chon.vung.push(y);
    }
    for (const m in chon) {
      const vt = Float64Array.from(tt.returns, (_, t) => tatCa[chon[m][t % 5].i][chon[m][t % 5].j][t]);
      const m5 = B.chay(tt.returns, vt, qua, c, D.warm, D.inEnd); if (!(m5.sharpe >= goc.sharpe - 1e-9)) continue;
      const m6 = B.chay(tt.returns, vt, qua, c, D.inEnd, D.outEnd);
      dem[m][0]++; dem[m][1] += !(m6.nam > 0 && m6.nam >= m5.nam * 0.5);
    }
  }
  assert.deepEqual(dem.dinh, [580, 349]); assert.equal(Math.round((100 * dem.vung[1]) / dem.vung[0]), 51);
});
test('boss05: mức sụt đo từ đỉnh', () => {
  const x = VON_THANG.map((v) => v.von), dinh = Math.max(...x), nay = x.at(-1);
  gan((100 * (dinh - nay)) / dinh, 13.3); gan((100 * (x[0] - nay)) / x[0], 7.5, 1e-9); assert.equal(SUT_MAU * BOI, 12); assert.equal(70 * 0.2, 14);
  gan(nay - x[0] * 0.88, 2.7, 1e-9); assert.equal(von('x05-nguong', 'von-goc'), -3);
});
