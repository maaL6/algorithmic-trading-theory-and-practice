import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ap, chamBan, CHUOI, chuoiDai, GIAY, henCua, HONG, ketQua, locCua, NGOAI_MAU, sut, SUT_CU, SUT_GIUA, sutGiua, thuaLien, tong, TOT, tyLeTat, xacSuatChuoi, dayLoc, chonLoc } from './mo-phong.js';
import { rng } from '../../core/rng.js';
import { normCdf } from '../../core/stats.js';
import ND from './noi-dung.js';
import * as CANH from './canh.js';

const tron = (x, d = 1) => Math.round(x * 10 ** d) / 10 ** d;

test('b38: số ngoài mẫu trong lời mở đầu', () => {
  assert.equal(NGOAI_MAU.length, 125);
  assert.equal(tron(tong(NGOAI_MAU)), 15.6);
  assert.equal(Math.round(sut(NGOAI_MAU).lon), SUT_CU);
  assert.equal(chuoiDai(NGOAI_MAU), 5, 'ngoài mẫu cũng từng thua năm lệnh liền');
  assert.equal(tron(sutGiua()), SUT_GIUA);
  assert.ok(Math.abs(sutGiua(1000, 800000) - SUT_GIUA) < 0.3, 'hạt khác vẫn chừng ấy');
});

test('b38: năm lệnh thua liền ở phiên 16–20, ngưỡng 5 triệu thì bị tắt, 5,5 thì không', () => {
  assert.ok(GIAY[14] > 0 && GIAY.slice(15, 20).every((x) => x < 0));
  assert.equal(thuaLien(GIAY.slice(0, 20)), 5);
  assert.deepEqual([3, 4, 4.5, 5].map((g) => henCua(g)), [18, 18, 19, 20].map((T) => ({ T, cham: true })));
  for (let g = 5.5; g <= 12; g += 0.5) { assert.deepEqual(henCua(g), { T: 20, cham: false }); assert.equal(sut(GIAY, g).cham, null, 'giữ nguyên luật thì không chạm ngưỡng về sau'); }
  assert.equal(tron(tong(GIAY.slice(0, 20))), -2);
  assert.equal(tron(tong(GIAY)), 2.4);
});

test('b38: bộ lọc trong bài ngang mức trung bình của 1.000 lần dò', () => {
  for (const T of [18, 19, 20]) {
    let a = 0, b = 0;
    for (let h = 1; h <= 1000; h++) { const y = ap(GIAY, chonLoc(GIAY, dayLoc(rng(h)), T)); a += tong(y.slice(0, T)) / 1000; b += tong(y.slice(T)) / 1000; }
    const y = ap(GIAY, locCua(T));
    assert.ok(Math.abs(tong(y.slice(0, T)) - a) < 0.25, `T=${T} đầu`);
    assert.ok(Math.abs(tong(y.slice(T)) - b) < 0.25, `T=${T} sau`);
    assert.ok(tong(y.slice(0, T)) > 0 && tong(GIAY.slice(0, T)) < 0, 'lời cộng sự: từ âm thành dương');
    assert.ok(tong(y.slice(T)) < tong(GIAY.slice(T)), 'phần sau không đẹp hơn sổ gốc');
  }
});

test('b38: 40 phiên đếm lại sát mức trung bình của thuật toán có bộ lọc', () => {
  for (const T of [18, 19, 20]) {
    const lenhGiu = locCua(T).filter(Boolean).length, x = ketQua({ nguong: T === 18 ? 4 : T === 19 ? 4.5 : 12, lai: 0 }, 'lai');
    if (x.dung === null) assert.ok(Math.abs(tong(x.x) - TOT * lenhGiu) < 1, `T=${T}`);
  }
  assert.equal(ketQua({ nguong: 12, lai: 0 }, 'lai').dung, null);
});

test('b38: thêm bộ lọc giữa chừng làm số bàn đạt nhầm tăng mạnh với mọi tờ giấy', () => {
  for (const ky of [{ nguong: 3, lai: 0 }, { nguong: 5, lai: 3 }, { nguong: 7.5, lai: 2 }, { nguong: 12, lai: 0 }, { nguong: 8, lai: 8 }]) {
    const b = chamBan(0, ky);
    assert.ok(b.loc > b.giu * 1.4 && b.loc > b.moi * 1.4, JSON.stringify({ ky, b }));
  }
});

test('b38: ngưỡng chặt tắt oan nhiều, ngưỡng rộng bắt trượt nhiều', () => {
  const tot = [5, 7.5, 10].map((g) => tyLeTat(TOT, g)), hong = [5, 7.5, 10].map((g) => tyLeTat(HONG, g));
  assert.ok(tot[0] > tot[1] && tot[1] > tot[2] && hong[0] > hong[1] && hong[1] > hong[2]);
  assert.ok(hong.every((h, i) => h > tot[i]));
});

test('b38: tỷ lệ thắng 55% và xác suất gặp năm lệnh thua liền', () => {
  assert.equal(tron(normCdf(TOT), 2), 0.55);
  assert.equal(tron(xacSuatChuoi(0.55, 40, 5), 2), CHUOI);
  let k = 0; const r = rng(9);
  for (let i = 0; i < 20000; i++) { let t = 0; for (let j = 0; j < 40; j++) { t = r() < 0.55 ? 0 : t + 1; if (t === 5) { k++; break; } } }
  assert.ok(Math.abs(k / 20000 - CHUOI) < 0.012);
});

test('b38: số trong sách và câu vận dụng', () => {
  assert.equal(tron(6.98 * 1.5 * 3.5, 2), 36.65);          // tr. 144–145
  assert.equal(tron(1.035 ** 12 - 1, 3), 0.511);           // tr. 145
  assert.equal(5 * 1.5 * 4, 30);
  assert.equal(tron(25 / 7.5, 1), 3.3);
});

test('b38: mọi tờ giấy và mọi lựa chọn đều ra kết quả đọc được', () => {
  for (let nguong = 3; nguong <= 12; nguong += 0.5) for (const lai of [0, 3, 8]) for (const hua of ['giu', 'loc', 'tat']) {
    assert.ok(ND.kiemPhieu({ nguong, lai, hua }));
    const c = henCua(nguong).cham;
    for (const q of c ? ['loc', 'lai', 'dung'] : ['giu', 'loc', 'lai', 'dung']) { const k = ketQua({ nguong, lai }, q); assert.ok(k.x.length > 0 && typeof k.dat === 'boolean'); }
  }
  assert.ok(!ND.kiemPhieu({ nguong: 5, lai: 3, hua: null }) && !ND.kiemPhieu({ nguong: 99, lai: 3, hua: 'giu' }) && !ND.kiemPhieu({ nguong: 5, lai: 3 }));
  assert.ok(ND.kiemVan({ n: 16 }) && ND.kiemVan({ n: 20, quyet: 'loc', xong: true }) && !ND.kiemVan({ n: 50 }));
});

test('b38: cảnh giải thích dùng đúng bộ lọc của phần thử', () => {
  assert.deepEqual(CANH.LOC, locCua(20)); assert.equal(CANH.BO.length, 20); assert.equal(CANH.DIEM[CANH.HAY], Math.max(...CANH.DIEM));
  assert.deepEqual(Object.values(CANH.KQ).map((x) => tron(x)), [-2, 2, 4.4, 3.1]);
  const x = ketQua({ nguong: 12, lai: 0 }, 'loc').x; assert.ok(Math.abs(tong(x) - CANH.KQ.dauLoc - CANH.KQ.sauLoc) < 1e-9);
});
