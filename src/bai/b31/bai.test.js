import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normCdf } from '../../core/stats.js';
import { BO, bacTuongQuan, HIEM, KIN, MA_THAT, NHIEU_VAN, SAU, SO_BO, TAU, TONG, TRO_LY, TRONG, boKhoe, cot, duongVon, laiPhien, lechNam, moiBo, quyNam, thiTruong, tuongQuan, xepHang, xepLoai } from './mo-phong.js';
import ND from './noi-dung.js';

const gan = (a, b, s) => assert.ok(Math.abs(a - b) <= s, `${a} khác ${b} quá ${s}`);

test('b31: 1.000 bộ tham số khác nhau, chia 70/30 như tr. 18', () => {
  assert.equal(new Set(BO.map((b) => JSON.stringify(b))).size, SO_BO);
  gan(TRONG / (TRONG + KIN), 0.7, 1e-9);
  assert.equal(TONG, 500);
});

test('b31: máy chỉ là đồng xu, bộ này không dính gì tới bộ kia', () => {
  const gia = thiTruong(1);
  const dau = (j) => Array.from(laiPhien(gia, 1, j), (x, t) => Math.sign(x * gia[t]));
  const mua = dau(3).filter((x) => x > 0).length;
  assert.ok(mua > 215 && mua < 285, `mua ${mua} trên 500 phiên`);
  gan(tuongQuan(dau(3), dau(4)), 0, 0.12);
  assert.match(MA_THAT, /choice\(\[1, -1\]\)/);
});

test('b31: quả chuông và bộ hạng nhất', () => {
  gan(lechNam(TRONG), 0.189, 0.0005);
  gan(lechNam(KIN), 0.289, 0.0005);
  // Kỳ vọng của số lớn nhất trong n số chuẩn, tính bằng tích phân.
  const lonNhat = (n) => { let s = 0; for (let z = -6; z < 8; z += 0.001) s += z * n * normCdf(z) ** (n - 1) * Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI) * 0.001; return s; };
  gan(lonNhat(300) * lechNam(TRONG), NHIEU_VAN.trong300, 0.01);
  gan(lonNhat(500) * lechNam(TRONG), 0.57, 0.01); // câu vận dụng 1
  gan(lonNhat(20) * lechNam(KIN), NHIEU_VAN.khoe300, 0.01); // cả câu vận dụng 2
  gan((1 - normCdf(HIEM.lai / lechNam(TRONG)) ** 300) * 100, HIEM.moi100, 0.5);
  gan((1 - normCdf(0)) * 1000, NHIEU_VAN.loMotNam, 1);
  gan((1 - normCdf(0.4 / lechNam(SAU))) * 1000, NHIEU_VAN.dat40, 0.6);
});

test('b31: chơi thật 300 lượt cho đúng các con số trung bình trên màn hình', () => {
  let trong = 0, kin = 0, khoe = 0, sau = 0, lo = 0;
  const V = 300;
  for (let v = 1; v <= V; v++) {
    const gia = thiTruong(v);
    const ds = Array.from({ length: 300 }, (_, j) => { const l = laiPhien(gia, v, j); return [quyNam(l, 0, TRONG), quyNam(l, TRONG, TRONG + KIN), quyNam(l, TRONG + KIN, TONG)]; }).sort((a, b) => b[0] - a[0]);
    const k = ds.slice(0, TRO_LY).reduce((a, b) => (b[1] > a[1] ? b : a));
    trong += ds[0][0]; kin += ds[0][1]; khoe += k[1]; sau += k[2]; lo += ds[0][1] < 0;
  }
  gan(trong / V, NHIEU_VAN.trong300, 0.02);
  gan(kin / V, NHIEU_VAN.kin300, 0.06);
  gan(khoe / V, NHIEU_VAN.khoe300, 0.04);
  gan(sau / V, 0, 0.04);
  gan(lo / V, 0.5, 0.1);
});

test('b31: lượt 1 như màn hình', () => {
  const h = xepHang(1, 300);
  gan(h[0].trong, 0.73, 0.005); gan(h[0].kin, -0.06, 0.005);
  const k = boKhoe(1, 300);
  assert.equal(k.dau.length, TRO_LY);
  assert.ok(k.kin === Math.max(...k.dau.map((x) => x.kin)));
  const d = duongVon(1, h[0].j, TRONG);
  gan((d.at(-1)[1] - 100) / 100 / TRONG * 250, h[0].trong, 1e-9);
  assert.equal([...cot(moiBo(1).map((x) => x.trong)).values()].reduce((a, b) => a + b, 0), SO_BO);
});

test('b31: tương quan và bảng tr. 108', () => {
  const r = (v, t) => { const d = moiBo(v, t); return tuongQuan(d.map((x) => x.trong), d.map((x) => x.kin)); };
  for (const v of [1, 2, 3]) { gan(r(v, TAU[0]), 0, 0.09); gan(r(v, TAU[1]), 0.52, 0.09); gan(r(v, TAU[2]), 0.81, 0.06); }
  const moc = [0.1, 0.3, 0.49, 0.5, 0.8, 0.81], ten = globalThis.__CHIN_EN__ === true ? ['poor', 'acceptable', 'good', 'excellent'] : ['xấu', 'chấp nhận được', 'tốt', 'tuyệt vời'];
  assert.deepEqual(moc.map(bacTuongQuan), [0, 1, 1, 2, 2, 3]);
  assert.deepEqual(moc.map(xepLoai), [0, 1, 1, 2, 2, 3].map((i) => ten[i]));
});

test('b31: lượt chơi dở', () => {
  assert.ok(ND.kiemVan({ van: 2, n: 311, buoc: 2, quyet: 'giay', loiThe: 2, daXong: 1 }));
  assert.ok(ND.kiemVan({ van: 1, n: 0, buoc: 0, quyet: null, loiThe: 0, daXong: 0 }));
  assert.ok(!ND.kiemVan({ n: 5000 }) && !ND.kiemVan({ quyet: 'x' }));
});

test('b31: cảnh giải thích là lượt 1 với 300 bộ', async () => {
  const { DUONG, GIAY, khung, KHOE, LO, N, NHAT, TOP } = await import('./canh.js');
  const { boKhoe, TONG, TRONG, xepHang } = await import('./mo-phong.js');
  assert.equal(NHAT.j, xepHang(1, 300)[0].j); assert.equal(KHOE.j, boKhoe(1, 300).j); assert.equal(TOP.length, 20); assert.equal(LO, KHOE.dau.filter((x) => x.kin < 0).length);
  const a = khung(GIAY[0]); assert.equal(a.thu, N); assert.equal(a.nhat, NHAT.j); assert.equal(khung(GIAY[0] + GIAY[1] + GIAY[2]).den, TONG);
  const v = DUONG[NHAT.j].find((p) => p[0] === TRONG)[1]; assert.ok(Math.abs((v / TRONG) * 250 - NHAT.trong) < 1e-9, 'đường vẽ và số ghi trên hình là một');
});
