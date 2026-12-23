import { test } from 'node:test';
import assert from 'node:assert/strict';
import ND from './noi-dung.js';
import { BAI_DANG, DIEM, GIA_CUOI, GIA_LUOI, HAI_DOAN, HD, LENH, LENH_TUAN, LUOI, MA_G, NGUONG_BAI, OM, PHI_CO_PHIEU, PHI_DIEM } from './du-lieu.js';

const mat = (vong, id) => -ND.vong.find((v) => v.id === vong).options.find((o) => o.id === id).von;
const khop = (vong, id, tinh, e = 0.5) => assert.ok(Math.abs(mat(vong, id) - tinh) <= e, `${vong}/${id}: ghi ${mat(vong, id)}, tính ra ${tinh}`);
const tb = (a) => a.reduce((s, x) => s + x, 0) / a.length;
const tong = (a) => a.reduce((s, x) => s + x, 0);

test('boss02: nhật ký khớp lệnh ra đúng 0,8 và 1,0 điểm', () => {
  const tang = tb(LENH.map(([a, , c]) => c - a)), duoi = tb(LENH.map(([a, b]) => b - a));
  assert.ok(Math.abs(tang - 0.8) < 1e-9 && Math.abs(duoi - 1) < 1e-9);
  assert.ok(LENH.every(([a, b, c]) => c > a && c <= b + 1e-9), 'tín hiệu đúng hướng, tiền thật không lãi');
  const tuan = (duoi + PHI_DIEM - tang) * HD * LENH_TUAN * DIEM;
  khop('x02-khop-dat', 'tin-hieu', tuan); khop('x02-khop-dat', 'giu-lau', tuan); khop('x02-khop-dat', 'tang-co', 2 * tuan);
});

test('boss02: lệnh lớn, hàng chưa về, quỹ mua, một chân', () => {
  khop('x02-nua-ngay', 'mot-lan', 10_000 * 25_000 / 1e6 * 0.06); khop('x02-nua-ngay', 'treo', 250 * 0.03);
  assert.equal(1500 * 100_000 * 2, 300e6);
  khop('x02-hang-chua-ve', 'cho', 300 * 0.05); khop('x02-hang-chua-ve', 'mua-them', 600 * 0.05);
  khop('x02-quy-mua', 'thu-nam', 200 * (0.03 + PHI_CO_PHIEU / 100)); khop('x02-quy-mua', 'sau-do', 200 * (0.03 + PHI_CO_PHIEU / 100)); khop('x02-quy-mua', 'thu-sau', 200 * (0.04 + PHI_CO_PHIEU / 100));
  khop('x02-mot-chan', 'thoat', 300 * PHI_CO_PHIEU / 100); khop('x02-mot-chan', 'giu', 300 * 0.03); khop('x02-mot-chan', 'mua-tiep', 600 * 0.03);
});

test('boss02: số bài đăng tới sau giá một phiên', () => {
  const vao = BAI_DANG.map(([g, n], i) => ({ g, n, truoc: BAI_DANG[i - 1]?.[0] })).filter((x) => x.n > NGUONG_BAI);
  assert.equal(vao.length, 3);
  assert.ok(vao.every((x) => x.truoc > 3.5 && x.g < 0));
  const lo = tong(vao.map((x) => -x.g + PHI_CO_PHIEU)) / 100;
  khop('x02-bai-dang', 'chay', 300 * lo); khop('x02-bai-dang', 'ca-von', 500 * lo);
});

test('boss02: lưới và thương vụ', () => {
  const lo = (ds, g) => tong(ds.map((x) => g - x)) * DIEM;
  khop('x02-ra-khoi-luoi', 'dong', lo(LUOI, GIA_LUOI), 1e-9); khop('x02-ra-khoi-luoi', 'cho', lo(LUOI, GIA_CUOI), 1e-9);
  khop('x02-ra-khoi-luoi', 'noi', lo([...LUOI, 1535, 1540, 1545, 1550], GIA_CUOI), 1e-9);
  khop('x02-ra-khoi-luoi', 'gap-doi', lo([...LUOI, 1530, 1530, 1530, 1530], GIA_CUOI), 1e-9);
  const p = 17 / 57;
  [['hai-muoi', 20], ['sau-muoi', 60], ['mot-tram', 100], ['mot-tram-muoi', 110]].forEach(([id, v]) => khop('x02-co-thuong-vu', id, v * p));
  assert.ok(0.92 * 3 > 0.08 * 17, 'ở mức 92% thì đáng chơi');
});

test('boss02: đổi kiểu thị trường, bot ôm hàng, mã rẻ', () => {
  const [tren, ngang] = HAI_DOAN.map(([, , , t, lt, h, lh]) => t * lt - h * lh);
  assert.equal(tren, 18); assert.equal(ngang, -18);
  khop('x02-doi-kieu', 'chay-tiep', 3 * HAI_DOAN[1][6], 1e-9); khop('x02-doi-kieu', 'doi-luat', (1590 - 1530) * 2 * DIEM, 1e-9); khop('x02-doi-kieu', 'nhay-hon', 8 * 2, 1e-9);
  const cu = (OM.von - OM.cuoi) * OM.q * DIEM, moi = (n) => (OM.them - OM.cuoi) * n * DIEM;
  khop('x02-om-hang', 'xa', (OM.von - OM.nay) * OM.q * DIEM, 1e-9); khop('x02-om-hang', 'luot', cu, 1e-9);
  khop('x02-om-hang', 'chao-tiep', cu + moi(8), 1e-9); khop('x02-om-hang', 'noi', cu + moi(4), 1e-9);
  assert.equal(MA_G.gia / MA_G.cu, 4); assert.equal(MA_G.gia / MA_G.moi, 20);
  const phi = PHI_CO_PHIEU / 100;
  khop('x02-re-gia', 'mua-re', 200 * (0.1 + phi)); khop('x02-re-gia', 'theo-gom', 200 * (0.06 + phi)); khop('x02-re-gia', 'mot-nua', 100 * (0.1 + phi));
});
