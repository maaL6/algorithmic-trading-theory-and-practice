import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CACH, GAP, GIA, LENH, LENH_LA, N, SEED, SO_NGAY, THUONG, cham, diem, giaKhop, ngay, nhieuNgay } from './mo-phong.js';
import { HIEN_NAY } from '../../data/hien-nay.js';
import ND from './noi-dung.js';

const gan = (a, b, sai) => assert.ok(Math.abs(a - b) <= sai, `${a} không gần ${b}`);
const tong = (a) => a.reduce((s, x) => s + x, 0);

test('Đề bài: 60.000 trên 600.000 cổ phiếu, khoảng 1,2 tỷ đồng, bốn cách chia đều đủ lệnh', () => {
  assert.equal(tong(THUONG), 600);
  assert.equal(LENH * 1000 * GIA, 1.2e9);
  for (const q of Object.values(CACH)) { assert.equal(q.length, N); assert.equal(tong(q), LENH); }
  THUONG.forEach((v, i) => assert.equal(CACH.kl[i], (v / 600) * LENH, 'chia đúng theo tỷ lệ khối lượng thường ngày'));
});

test('Các con số của sách, tr. 157–159', () => {
  gan(diem(1, 20_500, 20_000), 0.025, 1e-12);
  gan(9 - 0.3 - 0.5 - 2, 6.2, 1e-9); gan(9 - 0.3 - 0.5 - 0, 8.2, 1e-9);
  gan(2 * 12 * 0.5, 12, 1e-9);
  gan(24 * HIEN_NAY['tong-phi-co-phieu-mot-vong'].so, 0.096, 1e-9);
});

test('Câu vận dụng: bán cao hơn VWAP, quay vòng mỗi tháng', () => {
  gan(diem(-1, 30_300, 30_000), -0.01, 1e-12);
  gan(300 * 60_000, 18e6, 0);
  gan(9 - 12 * 0.4, 4.2, 1e-9); gan(9 - 0.4, 8.6, 1e-9); gan(9 - 24 * 0.4, -0.6, 1e-9);
});

test('Công thức VWAP, TWAP và mức đẩy giá', () => {
  const d = { gia: Array(5).fill(20_000), kl: THUONG };
  const c = cham(d, CACH.kl);
  gan(c.ngoai, 20_000, 1e-6); // không có bạn thì ai cũng mua bán ở 20.000
  gan(giaKhop(20_000, 100, 300), 20_000 * 1.01, 1e-6); // chiếm một phần tư khung: đẩy 2% × ½
  const tay = tong(CACH.kl.map((q, i) => giaKhop(20_000, q, THUONG[i]) * q + 20_000 * THUONG[i])) / 660;
  gan(c.vwap, tay, 1e-6);
  assert.ok(c.soV > 0 && c.soV < c.soN, 'lệnh của mình nằm trong VWAP nên điểm VWAP nhẹ hơn khoản tốn thật');
});

test('Ngày đầu tiên: mua hết đầu phiên thắng, dồn cuối phiên thua nặng', () => {
  const d = ngay(SEED), s = Object.fromEntries(Object.entries(CACH).map(([k, q]) => [k, cham(d, q).soV]));
  assert.ok(s.dau < 0 && s.dau < s.kl && s.kl < s.deu && s.deu < s.cuoi);
  assert.equal(Math.min(...d.gia), d.gia[0], 'giá đầu phiên thấp nhất');
  assert.equal(Math.max(...d.gia), d.gia[4], 'giá cuối phiên cao nhất');
  for (const k of ['deu', 'kl']) { const c = cham(d, CACH[k]); assert.ok(c.day > (c.tb - c.vwap) / 2, `${k}: phần lớn do tự đẩy giá`); }
  assert.ok(Math.min(...d.gia) >= 19_800 && Math.max(...cham(d, CACH.cuoi).khop.filter(Boolean)) <= 20_850, 'vừa khung biểu đồ');
});

test('1.000 ngày: chia theo khối lượng rẻ nhất tính trung bình nhưng ít khi đứng nhất', () => {
  const t = nhieuNgay(CACH);
  assert.ok(t.kl.tb < t.deu.tb && t.deu.tb < t.dau.tb && t.dau.tb < t.cuoi.tb);
  assert.ok(t.deu.tb - t.kl.tb < 0.0005, 'chia đều bám sát');
  assert.ok(t.kl.nhat < t.deu.nhat && t.kl.nhat < 150 && t.dau.nhat > 300);
  assert.equal(tong(Object.values(t).map((x) => x.nhat)), SO_NGAY);
  assert.ok(t.kl.xau - t.kl.dep < t.dau.xau - t.dau.dep);
});

test('Hai ngày lạ: lệnh lạ kéo VWAP mạnh hơn TWAP; lệnh to gấp 10 tự kéo thước', () => {
  const d = ngay(SEED), th = cham(d, CACH.kl), la = cham(d, CACH.kl, LENH_LA), to = cham(d, CACH.kl.map((x) => x * GAP));
  assert.equal(la.tb, th.tb, 'giá khớp của mình không đổi');
  assert.ok(la.soV > 0.03 && la.soT < la.soV / 2 && la.soT > th.soT);
  assert.ok(to.soV < 0.008 && to.soN > 0.013 && Math.abs(to.soT - to.soV) < 0.002);
  assert.ok(LENH * GAP / tong(d.kl) > 0.75, 'gần bốn phần năm của mọi người khác');
  gan(to.tb - th.tb > 0 ? to.day / th.day : 0, 2.5, 0.4);
});

test('Ván chơi dở', () => {
  assert.ok(ND.kiemVan({ q: [1, 2, 3, 4, 5], thu: [CACH.dau, CACH.kl] }));
  assert.ok(ND.kiemVan({ q: CACH.deu, thu: [CACH.dau, CACH.deu], dai: true, la: 'to', xem: ['thuong', 'la', 'to'] }));
  assert.ok(!ND.kiemVan({ q: [1, 2] }) && !ND.kiemVan({ thu: [[1, 2, 3, 4, 5]] }));
});

test('Cảnh: mức đẩy giá và trung bình 1.000 ngày là của mô phỏng', async () => {
  const C = await import('./canh.js'), [a, b, c] = C.GIAY, cuoi = C.khung(a + b + c), t = nhieuNgay(CACH);
  gan(C.khung(a).day[0], giaKhop(GIA, 60, 190) - GIA, 1e-6);
  for (const v of C.khung(a + b).day) gan(v, giaKhop(GIA, 19, 190) - GIA, 1e-6); // chia theo khối lượng thì khung nào cũng bị đẩy như nhau
  for (const d of cuoi.dong) { gan(d.cham, t[d.c].tb, 1e-12); gan(C.motNgay[d.c], cham(ngay(SEED), CACH[d.c]).soV, 1e-12); }
});
