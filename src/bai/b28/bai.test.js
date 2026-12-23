import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buoiSang, chaySang, chuHan, dat, DAT_IT_NHAT, DO_PHU, GIAY, HAN, HAN_PHIEU, NHIP, SO_BUOI, xsQuaHan } from './mo-phong.js';
import ND from './noi-dung.js';

const gan = (a, b, s) => assert.ok(Math.abs(a - b) < s, `${a} khác ${b}`);
const S = buoiSang(), k = (h, hai = false) => chaySang(S, h, hai);

test('b28: bốn phương án đoán ra đúng con số trong lời giải thích', () => {
  assert.equal(k(HAN_PHIEU.nua).muOan, 107);
  assert.equal(k(HAN_PHIEU.muoi).muOan, 0); assert.equal(k(HAN_PHIEU.muoi).chet, 0);
  gan(k(HAN_PHIEU.phut).lechNhat, 10.9, 0.05); assert.equal(k(HAN_PHIEU.phut).o[0].loai, 'mu');
  gan(k(HAN_PHIEU.ngay).lechNhat, 35, 0.05);
  assert.deepEqual(HAN.filter((h) => dat(k(h))), [10, 30, 60]);
});

test('b28: mỗi lần hỏi rơi đúng một loại, và TTL dài hơn thì không bao giờ thiếu giá nhiều hơn', () => {
  let truoc = Infinity;
  for (const h of HAN) {
    const x = k(h), y = k(h, true);
    assert.equal(x.tuoi + x.chet + x.mu, 150); assert.equal(y.tuoi + y.chet + y.hai, 150); assert.equal(y.mu, 0);
    assert.ok(x.mu <= truoc); truoc = x.mu;
    assert.equal(x.chet, y.chet, 'nguồn thứ hai không sửa được giá cũ còn hạn');
  }
  assert.ok(k(86400, true).lechNhat > 34 && k(86400, true).hai === 0);
  assert.ok(k(10, true).lechNhat < 1);
});

test('b28: công thức e^(−TTL/2) khớp với mô phỏng đếm trên nhiều buổi sáng', () => {
  for (const h of [0.5, 2, 5]) {
    let oan = 0, n = 0;
    for (let s = 1; s <= 60; s++) { const x = chaySang(buoiSang(s), h, false); oan += x.muOan; n += x.o.filter((o) => !o.dangDut).length; }
    gan(oan / n, xsQuaHan(h), 0.015);
  }
  gan(xsQuaHan(0.5), 0.779, 0.001); gan(xsQuaHan(10), 0.0067, 0.0005);
  gan(S.toi.length, (GIAY * DO_PHU) / NHIP, 150);
});

test('b28: đổi 300 buổi sáng khác thì ba mức đạt vẫn là ba mức ấy', () => {
  const dem = HAN.map(() => 0);
  for (let s = 1; s <= SO_BUOI; s++) { const B = buoiSang(s); HAN.forEach((h, i) => { dem[i] += dat(chaySang(B, h, false)); }); }
  HAN.forEach((h, i) => assert.ok([10, 30, 60].includes(h) ? dem[i] >= DAT_IT_NHAT : dem[i] <= 1, `${h} giây đạt ${dem[i]} buổi`));
});

test('b28: có nguồn thứ hai mà TTL dài thì vẫn dùng giá cũ', () => {
  assert.deepEqual([300, 600, 3600, 86400].map((h) => k(h, true).hai), [5, 3, 3, 0]);
  for (const h of [300, 600, 3600, 86400]) assert.ok(k(h, true).chet > 3 && k(h, true).lechNhat > 3);
});

test('b28: coverage và cách ghi', () => {
  gan(336 / 360, 0.9333, 0.0001); gan(DO_PHU, 0.936, 0.0005);
  gan(24 / 360, 1 - 336 / 360, 1e-9);
  assert.deepEqual([0.5, 60, 3600, 86400].map(chuHan), globalThis.__CHIN_EN__ ? ['0.5 seconds', '1 minute', '1 hour', '24 hours'] : ['0,5 giây', '1 phút', '1 giờ', '24 giờ']);
  assert.ok(ND.kiemVan({ thu: [0, 4], nay: 4, hai: true }) && !ND.kiemVan({ thu: [0, 0] }) && !ND.kiemVan({ nay: 11 }));
});
