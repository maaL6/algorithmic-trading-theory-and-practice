import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CACH, demHoi, demMu, HAN_MUC, hoiGia, MA_THAT, NGHI, nghiItNhat, SO_MA, SU_THAT, TONG, TRA_LOI, tronVen, VIEC } from './mo-phong.js';
import ND from './noi-dung.js';
import { HIEN_NAY } from '../../data/hien-nay.js';

test('b29: ba cách làm ngay đều hỏng ít nhất 600 trên 1.000 lần', () => {
  assert.equal(MA_THAT.reduce((s, t) => s + SU_THAT[t].lan, 0), TONG);
  assert.deepEqual(demMu('gui-lai'), { dung: 150, doi: 850, lech: 0, lo: 0 });
  assert.deepEqual(demMu('huy-gui'), { dung: 400, doi: 600, lech: 0, lo: 0 });
  assert.deepEqual(demMu('thoi'), { dung: 0, doi: 0, lech: 850, lo: 150 });
  for (const c of Object.keys(CACH)) assert.ok(TONG - demMu(c).dung >= 600);
});

test('b29: trong 256 cách ghép khối except, chỉ một cách không có lỗ hổng', () => {
  const v = VIEC.map((x) => x.id), t = TRA_LOI.map((x) => x.id), dat = [];
  for (const a of v) for (const b of v) for (const c of v) for (const d of v) {
    const x = { [t[0]]: a, [t[1]]: b, [t[2]]: c, [t[3]]: d }, k = demHoi(x);
    assert.equal(k.dung + k.doi + k.lech + k.lo, TONG);
    if (tronVen(x)) dat.push([a, b, c, d]);
  }
  assert.deepEqual(dat, [['ghi', 'hoi', 'gui', 'hoi']]);
  // Không ai đáp mà gửi lại: 10% số lần không có đáp, trong đó 85% là lệnh đã tới nơi.
  assert.equal(demHoi({ khop: 'ghi', cho: 'hoi', khong: 'gui', im: 'gui' }).doi, 85);
});

test('b29: hỏi giá 30 mã với hạn mức 10.000 lượt mỗi giờ', () => {
  assert.match(HIEN_NAY['dnse-api-han-muc'].nay, globalThis.__CHIN_EN__ === true ? /over REST 10,000 times an hour/ : /REST là 10\.000 lượt mỗi giờ/);
  assert.equal(HAN_MUC, 10000); assert.equal(nghiItNhat, 10.8);
  assert.equal(hoiGia(2).luot, 54000); assert.equal(Math.round(hoiGia(2).het / 60), 11); assert.equal(Math.round(hoiGia(2).mu / 60), 49);
  assert.equal(hoiGia(12).luot, 9000); assert.equal(hoiGia(12).het, null);
  assert.ok(NGHI.every((p) => hoiGia(p).cuNhat > 5), 'không nhịp hỏi nào giữ được giá dưới 5 giây');
  assert.equal(SO_MA, 30);
});

test('b29: ván lưu', () => {
  assert.ok(ND.kiemVan({ cach: 'thoi', xep: { khop: 'ghi' }, chay: { khop: 'ghi', cho: 'gui', khong: 'bo', im: 'hoi' }, lan: 1, nghi: 5, thu: [2, 5], day: true }));
  assert.ok(!ND.kiemVan({ xep: { khop: 'zzz' } }) && !ND.kiemVan({ cach: 'hoi' }) && !ND.kiemVan({ nghi: 9 }) && !ND.kiemVan({ thu: [1, 1] }));
});
