import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BAN_DAU, chayMot, COC, dam, DAT, SEED } from './mo-phong.js';
import ND from './noi-dung.js';

const gan = (a, b, s = 0.05) => assert.ok(Math.abs(a - b) <= s, `${a} khác ${b}`);
test('b09: hai mươi lệnh đầu đúng như lời khoe', () => {
  const a = chayMot(SEED, BAN_DAU, 20);
  assert.equal(a.thang, 19); gan(a.von, 103.3); gan(a.te, -8.95, 1e-9);
  assert.equal(Math.round(8.95 / 1.05), 9); gan(2 - DAT.ngay.phi, 1.05, 1e-9);
});
test('b09: 380 trong 1.000 người không có lợi thế vẫn khoe được từ 19 lệnh thắng', () => {
  let ok = 0;
  for (let i = 1; i <= 1000; i++) if (chayMot(i, BAN_DAU, 20).thang >= 19) ok++;
  assert.equal(ok, 380);
});
test('b09: chạy tiếp thì vẫn thắng khoảng chín phần mười mà hết tiền cọc', () => {
  const b = chayMot(SEED, BAN_DAU);
  gan(b.thang / b.vao, 0.92, 0.03); gan(b.von, 76.5); assert.equal(b.het, 95); assert.equal(3 * COC, 78);
  gan(100 - b.von, 23.5);
});
test('b09: tháng thứ hai vẫn thắng 19 trong 20 mà vốn giảm, góp lúc đó cũng hết tiền cọc', () => {
  const b = chayMot(SEED, BAN_DAU), d = b.duong;
  let k = 0; for (let i = 20; i < 40; i++) if (d[i + 1] > d[i]) k++;
  assert.equal(k, 19); gan(d[20], 103.3); gan(d[40], 98.8); gan(100 + b.von - d[40], 77.7); assert.ok(100 + d[94] - d[40] >= 78 && 100 + d[95] - d[40] < 78);
});
test('b09: cắt lỗ mà vẫn 3 hợp đồng thì ai cũng hết tiền cọc, nên không gọi là chặn được cú sập', () => {
  assert.equal(dam({ cat: 4, hd: 3, dat: 'ngay', mo: false }).het, 200);
});
test('b09: 200 người khác nữa cũng ra kết luận như vậy', () => {
  const dem = (c) => { let k = 0; for (let i = 5001; i <= 5200; i++) if (chayMot(i, { dat: 'ngay', ...c }).von > 100) k++; return k; };
  assert.equal(dem({ cat: 4, hd: 3, mo: false }), 0); assert.ok(dem({ cat: 0, hd: 3, mo: false }) <= 4);
  assert.ok(dem({ cat: 4, hd: 1, mo: true }) > 160); assert.ok(dem({ cat: 0, hd: 3, mo: true }) > 140);
});
test('b09: không có lợi thế thì mọi phiếu đều có quá nửa số người lỗ', () => {
  for (const cat of [0, 4, 10]) for (const hd of [1, 2, 3]) for (const dat of ['ngay', 'cho']) {
    const d = dam({ cat, hd, dat, mo: false });
    assert.ok(chayMot(SEED, { cat, hd, dat, mo: false }).von < 99, 'người mẫu lãi nhờ may thì dễ hiểu nhầm là đã cứu được');
    assert.ok(d.lai <= 10, `${cat} ${hd} ${dat}: ${d.lai}`);
  }
  for (const hd of [1, 2, 3]) assert.equal(dam({ cat: 4, hd, dat: 'ngay', mo: false }).lai, 0); // câu trong phần giải thích
});
test('b09: có lợi thế thì đa số lãi, và cắt lỗ cùng số hợp đồng vẫn đáng giá', () => {
  const to = dam({ cat: 0, hd: 3, dat: 'ngay', mo: true }), nho = dam({ cat: 4, hd: 1, dat: 'ngay', mo: true });
  assert.ok(to.lai > 100 && to.het > 10); assert.ok(nho.lai > to.lai); assert.equal(nho.het, 0);
});
test('b09: tỷ lệ thắng không có lợi thế khoảng 90% khi không cắt lỗ, 67% khi cắt ở 4 điểm', () => {
  const ty = (cat) => { let t = 0, v = 0; for (let i = 1; i <= 200; i++) { const x = chayMot(i, { cat, hd: 1, dat: 'ngay', mo: false }); t += x.thang; v += x.vao; } return t / v; };
  gan(ty(0), 0.9, 0.01); gan(ty(4), 4 / 6, 0.01);
});
test('b09: câu vận dụng', () => { gan(0.4 * 5 - 0.6 * 2, 0.8, 1e-9); gan(0.9 - 0.1 * 12, -0.3, 1e-9); });
test('b09: ván chơi do bài ghi ra thì đọc lại được', () => {
  assert.ok(ND.kiemVan({ xem: 300, phieu: { ...BAN_DAU, mo: true }, lan: [BAN_DAU] })); assert.ok(!ND.kiemVan({ lan: [{ cat: 3 }] }));
});
test('b09: vốn của người mẫu không vượt khung hình', () => {
  let cao = 0, thap = 999;
  for (const mo of [false, true]) for (const cat of [0, 4, 10]) for (const hd of [1, 2, 3]) for (const dat of ['ngay', 'cho']) { const d = chayMot(SEED, { cat, hd, dat, mo }).duong; cao = Math.max(cao, ...d); thap = Math.min(thap, ...d); }
  assert.ok(cao <= 150 && thap >= 40, `${thap} tới ${cao}`);
});
test('b09: cảnh giải thích: đường giá vẽ ra đúng là đường giá của mô phỏng, tổng các lệnh khớp vốn', async () => {
  const { CO, duongGia, GIAY, khung, KHONG, PHI, THUA1 } = await import('./canh.js');
  for (let i = 0; i < KHONG.n; i++) gan(duongGia(i).at(-1)[1] - PHI, KHONG.kq[i], 1e-9);
  assert.equal(THUA1, 16); assert.deepEqual([KHONG.n, KHONG.thang, KHONG.thua, CO.n, CO.thang, CO.thua], [95, 86, 9, 81, 54, 27]);
  for (const c of [KHONG, CO]) gan(100 + (c.duoc + c.mat) * 0.3, c.con, 1e-9);
  gan(CO.te, -4.95, 1e-9); assert.equal(khung(GIAY[0] + GIAY[1]).n, 95); assert.equal(khung(GIAY.reduce((a, b) => a + b)).n, 81);
});
