import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DOI, HO_SO, SEED, TUAN, chayMay, deLai, doXau, keu, kiemDoXau, khopHaiTuan, lanDau, loiGuiDoi, rutLai, suCo, sutTuDinh, thongKe, tong } from './mo-phong.js';
import * as C from './canh.js';
import ND from './noi-dung.js';

const gan = (a, b, sai) => assert.ok(Math.abs(a - b) <= sai, `${a} không gần ${b}`);
const MAY = chayMay(SEED, 'khop');

test('Hồ sơ kiểm thử: 20 tín hiệu, khớp 60%, lãi khoảng 1 triệu mỗi tuần, 3 trong 10 tuần lỗ, sụt quanh 6 triệu trong một năm', () => {
  gan(HO_SO.tinHieu * HO_SO.khop * (HO_SO.thang * HO_SO.lai - (1 - HO_SO.thang) * HO_SO.lo), 0.99, 1e-9);
  assert.equal(HO_SO.dung, HO_SO.mdd * 1.5);
  const l = [], sut = [];
  for (let i = 0; i < 2000; i++) {
    const d = chayMay(50_000 + i, 'khong', 50);
    let c = 0, dinh = 0, m = 0;
    for (const x of d) { l.push(x.l); c += x.l; dinh = Math.max(dinh, c); m = Math.max(m, dinh - c); }
    sut.push(m);
  }
  l.sort((a, b) => a - b); sut.sort((a, b) => a - b);
  gan(l.filter((x) => x < 0).length / l.length, 0.31, 0.01);
  gan(l[l.length * 0.1], -1.5, 0.06); // một tuần trong mười lỗ quá 1,5 triệu
  gan(2 * l[l.length * 0.1], -3, 0.12); // gửi đôi thì gấp đôi
  assert.ok(sut[1000] < 6 && sut[1800] > 6, 'mức 6 triệu nằm giữa trung vị và mức xấu 1/10');
});

test('Dãy 12 tuần đã chơi: các con số trong bài', () => {
  assert.equal(lanDau('tuan', MAY), 2);
  assert.equal(lanDau('khop', MAY), 6);
  assert.equal(lanDau('dung', MAY), null);
  assert.equal(lanDau('quy', MAY), 12);
  gan(tong(MAY.slice(0, 6)), 6.55, 0.01);
  gan(tong(MAY), -0.4, 0.05);
  gan(sutTuDinh(MAY), 8, 0.06);
  const cum = MAY.map((_, i) => tong(MAY.slice(0, i + 1)));
  assert.equal(cum.indexOf(Math.max(...cum)) + 1, DOI, 'đỉnh rơi đúng tuần đầu tiên đã hỏng');
  gan(cum[DOI - 1], 7.55, 0.01);
  // Tắt máy ở tuần nào thì phần còn lại cũng lỗ, nên màn hình được phép viết "lỗ thêm".
  for (let t = DOI; t < TUAN; t++) assert.ok(tong(MAY.slice(t)) < 0, `sau tuần ${t}`);
  assert.ok(MAY[2].l > 0, 'tuần dính lỗi gửi đôi là tuần lãi');
  assert.ok(MAY[3].l > 0, 'nếu nghỉ tuần 3 thì tuần 4 dính lỗi cũng là tuần lãi');
});

test('Bốn chuông trên 2.000 bàn', () => {
  const khop = thongKe('khop'), thang = thongKe('thang'), khong = thongKe('khong');
  for (const tk of [khop, thang, khong]) for (const x of Object.values(tk)) {
    assert.equal(x.nham + x.dung + x.im, 1000, 'mỗi dòng cộng đúng 1.000');
    assert.ok(x.nham >= 0 && x.dung >= 0 && x.im >= 0, JSON.stringify(x));
  }
  assert.ok(khop.khop.dung > 900 && khop.khop.tuan === 6 && khop.khop.nham < 50);
  assert.ok(khop.dung.dung < 300 && khop.quy.im > 400 && khop.tuan.nham > 700);
  assert.ok(thang.khop.im > 850 && thang.dung.dung > thang.khop.dung * 3);
  assert.ok(khong.tuan.nham > 950 && khong.dung.nham < 30);
});

test('Sự cố: chờ thì trung bình hòa nhưng một phần mười số lần mất nhiều', () => {
  gan(kiemDoXau(25), 0.1, 1e-4); gan(kiemDoXau(6), 0.1, 1e-4);
  gan(doXau(25), 6.4, 0.05); gan(doXau(6), 3.1, 0.05);
  assert.equal(suCo('dong'), -0.5);
  assert.ok(suCo('cho') < -2 && suCo('khoi') < suCo('dong'));
  gan(loiGuiDoi('ke', 4.5), 4.5, 1e-9); gan(loiGuiDoi('sua', 4.5), -1.8, 1e-9);
});

test('Rút lãi và lãi kép', () => {
  const xen = Array.from({ length: 12 }, (_, i) => (i % 2 ? -0.2 : 0.2)), deu = Array(12).fill(0.03);
  gan(rutLai(xen), 0, 1e-12); gan(deLai(xen), 0.96 ** 6 - 1, 1e-12); gan(deLai(xen), -0.217, 0.0005);
  gan(rutLai(deu), 0.36, 1e-9); gan(deLai(deu), 0.426, 0.0005);
});

test('Chuông và ván chơi dở', () => {
  assert.equal(keu('khop', MAY.slice(0, 1)), false);
  assert.equal(khopHaiTuan(MAY.slice(0, 1)), null);
  assert.equal(keu('quy', MAY.slice(0, 11)), false);
  assert.ok(ND.kiemVan({ t: 3, nghi: [3], qua: [2], soi: 2, tat: null, xem: [], suCo: 'dong' }));
  assert.ok(ND.kiemVan({ t: TUAN, nghi: [], qua: [2, 6], soi: 0, tat: 6, xem: ['khop', 'thang'], suCo: 'cho', loi: 'ke', kieu: 'khong' }));
  assert.ok(!ND.kiemVan({ t: 99 }) && !ND.kiemVan({ la: 1 }));
});
const cuoiBuoc = (n) => C.khung(C.GIAY.slice(0, n).reduce((a, b) => a + b));
test('b40: cảnh fill rate và lãi lỗ khớp mô phỏng', () => {
  const [a, b, c] = [1, 2, 3].map(cuoiBuoc);
  assert.deepEqual([a.du, b.du, c.du], [DOI - 1, lanDau('khop', MAY), TUAN]); assert.ok(!a.bao && b.bao);
  gan(b.hai, 12 / 39, 1e-9); gan(C.lai(6), tong(MAY.slice(0, 6)), 1e-9); gan(C.lai(TUAN), tong(MAY), 1e-9);
  assert.deepEqual(c.o, MAY.map((x) => [x.s, x.k])); assert.ok(C.khopTu(0, 4) >= HO_SO.khop);
});
