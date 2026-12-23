import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CACH, MUON, NAC, NGAY, PD, PHAN, haoPhi, nhieuNgay, thuPham } from './mo-phong.js';
import { shortfall } from '../../sim/shortfall.js';
import { HIEN_NAY } from '../../data/hien-nay.js';
import ND from './noi-dung.js';

const gan = (a, b, sai) => assert.ok(Math.abs(a - b) <= sai, `${a} không gần ${b}`);
const phan = (r) => PHAN.map((k) => r[k] + 0);

test('Ví dụ VIC, tr. 162–163: đủ bốn phần và tổng 5.700.000 đồng', () => {
  const r = haoPhi('thieu', NGAY.len);
  assert.deepEqual(r.fills, [{ qty: 3000, price: 60_200 }, { qty: 2000, price: 60_300 }, { qty: 2000, price: 60_400 }, { qty: 1000, price: 60_500 }]);
  assert.equal(r.kl, 8000);
  assert.equal(r.tien, 482_500_000);
  assert.equal(8000 * 60_100 - 8000 * 60_000, 800_000);
  assert.equal(482_500_000 - 8000 * 60_100, 1_700_000);
  assert.equal((10_000 - 8000) * (60_800 - 60_000), 1_600_000);
  assert.equal(8000 * 200, 1_600_000);
  assert.deepEqual(phan(r), [800_000, 1_700_000, 1_600_000, 1_600_000]);
  assert.equal(r.total, 5_700_000);
  assert.equal(r.giay, 8_000_000);
  assert.equal(r.that, 2_300_000);
});

test('Bốn cách trong hai ngày, và hao phí luôn bằng lãi giấy trừ lãi thật', () => {
  const tong = (n) => Object.fromEntries(CACH.map((c) => [c, haoPhi(c, NGAY[n]).total]));
  assert.deepEqual(tong('len'), { ngay: 4_800_000, cho: 8_000_000, thieu: 5_700_000, du: 5_800_000 });
  assert.deepEqual(tong('xuong'), { ngay: 4_800_000, cho: 2_000_000, thieu: 900_000, du: 3_800_000 });
  assert.deepEqual(phan(haoPhi('ngay', NGAY.len)), [0, 2_800_000, 0, 2_000_000]);
  assert.deepEqual(phan(haoPhi('cho', NGAY.len)), [0, 0, 8_000_000, 0]);
  assert.deepEqual(phan(haoPhi('du', NGAY.len)), [1_000_000, 2_800_000, 0, 2_000_000]);
  assert.deepEqual(phan(haoPhi('thieu', NGAY.xuong)), [-800_000, 1_700_000, -1_600_000, 1_600_000]);
  assert.equal(haoPhi('cho', NGAY.xuong).that, -10_000_000);
  for (const n of Object.values(NGAY)) for (const c of CACH) { const r = haoPhi(c, n); gan(r.giay - r.that, r.total, 1e-6); }
  assert.equal(thuPham(haoPhi('thieu', NGAY.len)), 'trading');
  assert.equal(thuPham(haoPhi('cho', NGAY.len)), 'opportunity');
  assert.equal(NAC.reduce((s, [q]) => s + q, 0), MUON);
  assert.equal(NAC.length, 6);
});

test('2.000 ngày: thứ hạng đổi theo kiểu tín hiệu', () => {
  const [a, b, c] = ['khong', 'nhich', 'chay'].map(nhieuNgay);
  assert.ok(a.cho.tb < a.thieu.tb && a.thieu.tb < a.ngay.tb && Math.abs(a.ngay.tb - a.du.tb) < 1e5);
  assert.ok(b.cho.tb < b.thieu.tb && b.thieu.tb < b.ngay.tb && b.ngay.tb < b.du.tb);
  assert.ok(c.ngay.tb < c.cho.tb && c.cho.tb < c.thieu.tb && c.thieu.tb < c.du.tb);
  gan(c.du.tb / c.ngay.tb, 2, 0.1);
  assert.ok(a.khop > 0.9 && c.khop < 0.5);
  assert.ok(c.lo > 600 + 300, 'ngày lỡ là ngày giá lên mạnh hơn hẳn mức trung bình 600 đồng');
  for (const t of [a, b, c]) for (const k of CACH) assert.ok(t[k].thap <= t[k].tb && t[k].tb <= t[k].cao && t[k].cao <= 22e6, k);
  assert.equal(a.ngay.thap, a.ngay.cao);
});

test('Câu vận dụng', () => {
  assert.equal((5000 - 3000) * (39_000 - PD * 0 - 40_000), -2_000_000);
  // Bán 2.000: đổi dấu khối lượng thì công thức của sách dùng được nguyên.
  const r = shortfall({ want: -2000, decide: 50_000, arrive: 49_800, last: 49_700, feePerShare: -125, fills: [{ qty: -2000, price: 49_700 }] });
  assert.deepEqual(phan(r), [400_000, 200_000, 0, 250_000]);
  gan(49_700 * 0.0025, 125, 1);
});

test('Tính lại với phí hiện nay', () => {
  const r = haoPhi('thieu', NGAY.len), moi = r.tien * HIEN_NAY['phi-moi-gioi-co-phieu'].so;
  gan(moi, 723_750, 1); gan(r.total - r.fee + moi, 4_823_750, 1);
  assert.equal(HIEN_NAY['thue-ban-co-phieu'].so, 0.001);
});

test('Ván chơi dở', () => {
  assert.ok(ND.kiemVan({ nghi: 'fee', cach: 'cho', ngay: 'xuong', xem: ['cho-xuong', 'ngay-len'], th: 'chay', xemTh: ['khong', 'chay'] }));
  assert.ok(!ND.kiemVan({ nghi: 'x' }) && !ND.kiemVan({ xem: ['abc'] }));
});
