import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normCdf } from '../../core/stats.js';
import { BANG, DAO, DUNG, LECH, LOAI_BIAS, MOC, NGUOC, SEED, SO_TT, THE, congDon, demNguoc, quanSat, tb, tienLuat } from './mo-phong.js';

test('b25: thị trường chọn sẵn nói ngược ở 5 và 20 lần, nói đúng ở 100 và 500 lần', () => {
  const d = quanSat(SEED, -LECH);
  assert.equal(d.length, 500);
  assert.deepEqual(MOC.map((n) => Math.round(tb(d, n) * 10) / 10), [3.9, 0.6, -0.5, -0.6]);
  assert.deepEqual(MOC.map((n) => d.slice(0, n).filter((x) => x > 0).length), [4, 13, 48, 218]);
  const cd = congDon(d, 500);
  assert.equal(cd[0][0], 3);
  assert.ok(Math.abs(cd.at(-1)[1] - tb(d, 500)) < 1e-9);
  assert.ok(cd.every(([, y]) => y > -2.4 && y < 6), 'đường nằm trong khung hình');
});

test('b25: tiền được mất nếu chốt luật ở từng chặng', () => {
  assert.ok(Math.abs(tienLuat('h') - 15) < 1e-9); // 100 lần × 100 triệu × (0,5% − 0,35%)
  assert.ok(Math.abs(tienLuat('q') + 85) < 1e-9); // 100 lần × 100 triệu × (−0,5% − 0,35%)
});

test('b25: tỷ lệ kết luận ngược khớp công thức và khớp 1.000 thị trường', () => {
  const dung = [0.39, 0.29, 0.11, 0.003];
  MOC.forEach((n, i) => {
    const p = normCdf((-LECH * Math.sqrt(n)) / DAO);
    assert.ok(Math.abs(p - dung[i]) < 0.006, `${n}: ${p}`);
    assert.equal(demNguoc(n), NGUOC[n]);
    assert.ok(Math.abs(NGUOC[n] / SO_TT - p) < 0.02);
  });
  assert.equal(Math.round(NGUOC[20] / 100), 3, 'mười thị trường thì ba nơi chỉ ngược');
});

test('b25: thẻ và bảng bias', () => {
  assert.equal(THE.length, 8);
  assert.equal(Object.values(DUNG).filter((x) => x === 'nt').length, 4);
  assert.ok(THE.every((t) => t.chu.length > 20 && t.loi.length > 40));
  assert.equal(BANG.length, 14); assert.equal(LOAI_BIAS.length, 14);
  assert.equal(LOAI_BIAS.filter((x) => x === 'cx').length, 6);
  // Trang của 14 bias, theo đúng ấn bản.
  assert.deepEqual(BANG.map((x) => +x[3]), globalThis.__CHIN_EN__ ? [74, 74, 75, 75, 76, 76, 76, 77, 78, 78, 78, 78, 79, 79] : [78, 78, 79, 79, 80, 80, 80, 81, 82, 82, 82, 82, 83, 83]);
  // Tên trong lời giải của thẻ phải có trong bảng, và cùng nhóm.
  for (const t of THE) {
    const h = BANG.findIndex((x) => t.loi.toLowerCase().includes(x[0].toLowerCase()));
    assert.ok(h >= 0, t.id);
    assert.equal(LOAI_BIAS[h] === 'cx' ? 'cx' : 'nt', t.nhom, t.id);
  }
});

test('b25: cảnh giải thích dùng đúng số của phần thử', async () => {
  const { GIAY, khung, LUOI, nghin, TANG } = await import('./canh.js');
  const [a, b, c] = [GIAY[0], GIAY[0] + GIAY[1], GIAY[0] + GIAY[1] + GIAY[2]].map(khung), K = nghin();
  assert.equal(a.n, 20); assert.equal(TANG, 13); assert.equal(b.n, 500); assert.ok(a.tb > 0 && b.tb < 0);
  for (const n of [20, 100, 500]) { const i = LUOI.indexOf(n); assert.equal(K.sai[i], NGUOC[n]); assert.equal(K.cot[i].reduce((x, y) => x + y), SO_TT); assert.equal(K.cot[i].slice(K.cot[i].length / 2).reduce((x, y) => x + y), NGUOC[n]); }
  assert.equal(c.moc, 500); assert.ok(Math.abs(c.sai - NGUOC[500] / SO_TT) < 1e-9);
});
