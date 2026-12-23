// Tính lại số vốn mất của từng phương án từ tình huống của vòng đó.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import B from './noi-dung.js';
import { shortfall } from '../../sim/shortfall.js';
import { diem } from '../b41/mo-phong.js';

const tr = 1e6;
const von = (id) => Object.fromEntries(B.vong.find((v) => v.id === id).options.map((o) => [o.id, o.von]));
const gan = (a, b, sai) => assert.ok(Math.abs(a - b) <= sai, `${a} không gần ${b}`);

test('Vòng 1: 10 hợp đồng, nửa điểm mỗi phút', () => {
  const phut = 10 * 0.5 * 100_000 / tr; // triệu đồng mỗi phút
  assert.equal(phut, 0.5);
  assert.deepEqual(von('x07-hai-so'), { 'dong-tay': -2 * phut, 'khoi-dong': -8 * phut, sua: -16 * phut, 'tin-may': -34 * phut });
});

test('Vòng 2: tách bốn khoản của lệnh mua 20.000 cổ phiếu', () => {
  const r = shortfall({ want: 20_000, decide: 40_000, arrive: 40_300, last: 41_000, feePerShare: 50, fills: [{ qty: 20_000, price: 40_350 }] });
  assert.deepEqual([r.delay, r.trading, r.opportunity, r.fee], [6 * tr, tr, 0, tr]);
  const mat = (cuu) => -(2 * (r.delay - cuu)) / tr; // hai tuần, trừ phần cách sửa đó cứu được
  assert.deepEqual(von('x07-thu-pham'), { nhanh: 0, chia: mat(r.trading), phi: mat(r.fee / 2), 'tra-them': mat(0) });
});

test('Vòng 3: điểm so với VWAP của ba nơi, nhân 3 tỷ đồng', () => {
  const a = diem(1, 25_100, 25_000), b = diem(-1, 40_120, 40_000), c = diem(-1, 19_900, 20_000), v = von('x07-chon-noi-ban');
  gan(a, 0.004, 1e-12); gan(b, -0.003, 1e-12); gan(c, 0.005, 1e-12);
  gan(v.a, -a * 3000, 1e-6); gan(v.c, -c * 3000, 1e-6); gan(v['nhu-nhau'], -((a + b + c) / 3) * 3000, 1e-6);
  assert.equal(v.b, 0);
});

test('Vòng 4: tuần tới trượt 1,1 điểm, 50 lệnh', () => {
  const lo = (hd) => Math.round((50 * hd * (0.9 - 1.1) * 100_000) / tr);
  assert.deepEqual(von('x07-truot-dan'), { giam: lo(1), chay: lo(10), tang: lo(20), 'sua-ho-so': lo(10) });
  assert.ok([0.3, 0.5, 0.7, 0.9].reduce((s, x) => s + 0.9 - x, 0) > 1, 'cộng bốn tuần vẫn lãi');
});

test('Vòng 5: đẩy giá 2% × căn bậc hai của phần mình chiếm, quỹ chịu 0,8% của 1 tỷ', () => {
  const day = (q, v) => 0.02 * Math.sqrt(q / (q + v)), bu = (x) => -Math.max(0, x - 0.008) * 1000, v = von('x07-to-bang-cho');
  gan(day(50, 50), 0.014, 0.0003); gan(day(5, 50), 0.006, 0.0001); gan(5 / 55, 1 / 11, 1e-12);
  gan(v['muoi-ngay'], bu(day(5, 50)), 1e-9); gan(v['ba-ngay'], bu(day(50 / 3, 50)), 1e-6);
  gan(v['mot-ngay'], bu(day(50, 50)), 0.5); gan(v['dau-phien'], bu(day(50, 12.5)), 0.5);
  gan(day(50, 12.5), 0.018, 0.0002);
  const f = 1 + day(50, 50); gan(f / ((f + 1) / 2) - 1, 0.007, 0.0001); // điểm so với VWAP khi mình là nửa thị trường
});

test('Vòng 6: nhịp lỗ 1 triệu mỗi phiên', () => {
  assert.deepEqual(von('x07-cham-nguong'), { tat: 0, noi: -(20 - 12), nua: -0.5 * 10, gap: -2 * 6 });
});
