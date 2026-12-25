import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BANG1, BANG2, BAT, DOI, GIO, HIEM_1000, HIEM_10000, LECH, NGUONG, OAN, SO_BANG, SO_DAI, bang, daiDong, demBat, giaBang, gioCua, hiem, phanLen, quet, trongDai } from './mo-phong.js';
import { DAI1, GIAY, GOM, HAI, khung, P1 } from './canh.js';

test('b23: băng 1 có đúng 60 lệnh 300 cổ phiếu cách nhau 60 giây, máy tìm ra', () => {
  const ds = bang(BANG1.seed, BANG1.ke), len = ds.filter((x) => x.len);
  assert.equal(len.length, 60);
  assert.equal(len.reduce((s, x) => s + x.kl, 0), 18_000);
  assert.ok(len.every((x, i) => !i || Math.abs(x.t - len[i - 1].t - 60) < 1e-9));
  const q = quet(ds);
  assert.deepEqual([q.co, q.nhip], [300, 60]);
  assert.ok(q.dem >= 60 && q.dem > 5 * q.cho);
  assert.ok(ds.length > 900 && ds.length < 1050, 'gần một nghìn dòng');
  // Gấp ở bội số của nhịp thật thì vẫn nhận là đúng người.
  for (const P of [30, 90, 120, 180]) assert.ok(daiDong(gioCua(ds, 300), P).z > NGUONG, P);
  // Cỡ lệnh khác thì không nhịp nào đủ mạnh để bị nhầm là người mua lén.
  assert.ok(ds.filter((x) => x.kl === 5000).every((x) => !x.len));
  const gia = giaBang(BANG1.seed, ds.length);
  assert.ok(gia[0] > gia.at(-1) && gia[0] - gia.at(-1) <= 500, 'giá giảm nhẹ');
  assert.equal(Math.round(phanLen(ds) * 100), 5, 'người mua lén chiếm khoảng 5% khối lượng');
  const hai = bang(BANG1.seed, BANG1.ke, 2 * GIO);
  assert.equal(hai.filter((x) => x.t < GIO).length, ds.length, 'giờ đầu không đổi khi kéo dài băng');
  assert.ok(hai.filter((x) => x.t >= GIO && x.kl === 300 && trongDai(x.t, 60, q.tu)).length >= 60);
});

test('b23: băng 2 trống, nghi phạm biến mất ở giờ kế tiếp', () => {
  const het = bang(BANG2.seed, null, 2 * GIO), ds = het.filter((x) => x.t < GIO), q = quet(ds);
  assert.deepEqual([q.co, q.nhip, q.dem, Math.round(q.cho)], [500, 180, 10, 2]);
  assert.equal(Math.round(hiem(ds, q) / 1000), 13);
  const sau = het.filter((x) => x.t >= GIO && x.kl === q.co), trong = sau.filter((x) => trongDai(x.t, q.nhip, q.tu)).length;
  assert.equal(trong, 0);
  assert.ok(sau.length > 60, 'giờ sau vẫn có nhiều lệnh cùng cỡ');
  assert.ok(ds.every((x) => !x.len));
  assert.equal(SO_DAI, 4125);
});

test('b23: 300 băng trống, băng nào cũng có một dải trông rất hiếm', () => {
  let a = 0, b = 0;
  for (let s = 1; s <= SO_BANG; s++) { const ds = bang(s, null), h = hiem(ds, quet(ds)); if (h >= 1000) a++; if (h >= 10_000) b++; }
  assert.deepEqual([a, b], [HIEM_1000, HIEM_10000]);
  const xep = Array.from({ length: SO_BANG }, (_, i) => { const ds = bang(i + 1, null); return hiem(ds, quet(ds)); });
  const h2 = hiem(bang(BANG2.seed, null), quet(bang(BANG2.seed, null))), hon = xep.filter((h) => h > h2).length / SO_BANG;
  assert.ok(hon > 0.35 && hon < 0.65, `băng 2 phải ở quãng giữa, đang có ${hon} băng hiếm hơn`);
  assert.equal(demBat(null, 0), 14, 'ngưỡng đặt để 5% băng trống bị báo');
  assert.equal(demBat(null, 5000), OAN);
});

test('b23: cách đếm nhanh khớp cách đếm từng cặp', () => {
  for (const P of [20, 60, 175]) {
    const g = gioCua(bang(5, BANG1.ke), 300);
    const cham = Math.max(...g.map((a) => g.filter((b) => { const d = Math.abs((a % P) - (b % P)); return Math.min(d, P - d) <= 2; }).length));
    assert.equal(daiDong(g, P).dem, cham);
  }
});

test('b23: bảng tỷ lệ bị bắt khi giấu lệnh', () => {
  DOI.forEach((doi, a) => LECH.forEach((lech, b) => assert.equal(demBat({ nhip: 60, co: 300, lech, doi }, 1000), BAT[a][b], `${a}-${b}`)));
});

test('b23: cảnh giải thích, cột thật còn ở giờ sau, cột tình cờ thì mất', () => {
  assert.equal(P1, BANG1.ke.nhip); assert.equal(GOM.length, gioCua(bang(BANG1.seed, BANG1.ke), BANG1.ke.co).length);
  const [that, nham] = HAI, q = quet(bang(BANG2.seed, null));
  assert.equal(that.gio[0].dem, DAI1.dem); assert.equal(nham.gio[0].dem, q.dem); assert.deepEqual([nham.co, nham.P], [q.co, q.nhip]);
  assert.ok(that.gio[1].dem >= 60 && nham.gio[1].dem < q.cho);
  assert.equal(khung(GIAY[0] + GIAY[1]).P, P1); assert.equal(khung(99).sau, GIO);
});
