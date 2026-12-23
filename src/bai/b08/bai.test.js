import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CAN, chiaDeu, datHan, GIA, KHOP, mua, TROI } from './mo-phong.js';
import { normCdf } from '../../core/stats.js';
import ND from './noi-dung.js';

const ty = (x) => Math.round(x / 1e8) / 10;
test('b08: số của sách', () => {
  assert.equal(CAN / (0.1 * KHOP), 20); assert.equal(CAN / (0.1 * KHOP / 2), 40);
  assert.equal(1e6 / 50e6, 0.02); assert.equal(1e6 / 2e6, 0.5); assert.equal(CAN * GIA, 400e9);
});
test('b08: ba cách khi thị trường vắng nửa từ phiên 6', () => {
  const g = mua('gap'), p = mua('pov'), t = mua('twap');
  assert.deepEqual([g.phien, p.phien, t.phien], [2, 35, 20]);
  assert.deepEqual([ty(g.them), ty(p.them), ty(t.them)], [8.4, 3.8, 4.5]);
  assert.deepEqual([g.dinh, p.dinh, t.dinh].map((x) => Math.round(x * 100)), [100, 10, 20]);
  assert.ok(g.them / t.them > 1.8 && g.them / p.them > 2.2); // "gấp đôi hai cách kia"
  assert.equal(mua('pov', { toi: 5 }).da.at(-1)[1], 1.25);
});
test('b08: không vắng thì POV 10% và chia đều trùng nhau', () => {
  assert.ok(Math.abs(mua('pov', { vang: false }).them - mua('twap', { vang: false }).them) < 1);
});
test('b08: vắng từ phiên đầu thì POV thành 40 phiên', () => {
  assert.equal(mua((con) => Math.min(con, 0.1 * KHOP / 2), { vang: false }).phien, 40);
});
test('b08: hạn mức của sếp chỉ lọt từ 7 tới 10 phiên', () => {
  assert.deepEqual(Array.from({ length: 39 }, (_, i) => i + 2).filter(datHan), [7, 8, 9, 10]);
  assert.deepEqual([chiaDeu(40, -TROI), chiaDeu(40, TROI)].map((x) => Math.round(x / 1e9)), [-20, 27]);
});
test('b08: giá đứng yên thì càng chậm càng rẻ, trôi lên thì không', () => {
  for (let n = 3; n <= 40; n++) assert.ok(chiaDeu(n, 0) < chiaDeu(n - 1, 0));
  assert.ok(chiaDeu(20, TROI) > chiaDeu(5, TROI));
});
test('b08: trôi 0,3% mỗi phiên là chuyện thường với mã dao động 2% mỗi phiên', () => {
  const p = 2 * (1 - normCdf(Math.log(1.003 ** 20) / (0.02 * Math.sqrt(20))));
  assert.ok(p > 0.45 && p < 0.55, String(p));
});
test('b08: câu vận dụng', () => {
  assert.equal(3e6 / 10, 300_000); assert.equal(300_000 / 1e6, 0.3);
  assert.equal(200_000 / (0.1 * 800_000), 2.5); assert.equal(200_000 / 800_000, 0.25);
});
test('b08: ván chơi do bài ghi ra thì đọc lại được', () => {
  assert.ok(ND.kiemVan({ cach: 'pov', toi: 5, doi: null })); assert.ok(ND.kiemVan({ cach: 'pov', toi: 99, doi: 'gap', luot: [{ cach: 'pov', doi: 'gap' }], ngay: [2, 40] }));
  assert.ok(!ND.kiemVan({ ngay: [1] }));
});
