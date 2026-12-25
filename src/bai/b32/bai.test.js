import { test } from 'node:test';
import assert from 'node:assert/strict';
import { HIEN_NAY } from '../../data/hien-nay.js';
import { BAO_CAO_2, COC, DIEM, DONG, HOP_DONG, KY_QUY, LAI_AO, LAI_VONG, LOI, NHIEU_NAM, PHI, PHIEN, PHI_TY_LE, TRE, TAN, TRUOT, duLieu, motVongTB, namTheo, quetSo, suaLoi, taiKhoan } from './mo-phong.js';
import * as C from './canh.js';
import ND from './noi-dung.js';

const gan = (a, b, s = 1e-9) => assert.ok(Math.abs(a - b) <= s, `${a} khác ${b} quá ${s}`);
const KHONG = { phi: false, truot: false, nhin: false, khop: false, thanh: false, toc: false, q: 1 };
const cuoi = (c, m) => taiKhoan(c, m).at(-1);

test('b32: số của sách, tr. 111–112, khớp khi mẫu số là tiền ký quỹ', () => {
  assert.equal(HOP_DONG, 140e6); assert.equal(COC, 28e6);
  gan(PHI * DONG, 33_600, 1e-6); gan(LAI_VONG * DONG, 28_000, 1e-6);
  gan(PHI_TY_LE * PHIEN, 0.30); gan(namTheo(PHI), 0.30);
  gan(PHI * DONG * PHIEN, 8.4e6, 1e-3); gan(LAI_VONG * DONG * PHIEN, 7e6, 1e-3); gan(TRUOT * DONG * PHIEN, 17.5e6, 1e-3);
  gan(1 - (1 - PHI_TY_LE) ** PHIEN, 0.26, 0.002); // tính gộp
  gan(cuoi(KHONG), 125, 1e-6);
  gan(cuoi({ ...KHONG, phi: true }), 95, 1e-6);
  gan(cuoi({ ...KHONG, truot: true }), 62.5, 1e-6);
  gan(cuoi({ ...KHONG, phi: true, truot: true }), 32.5, 1e-6);
});

test('b32: 0,7 điểm là 0,25% tiền cọc nhưng chỉ 0,05% giá trị hợp đồng', () => {
  gan(TRUOT / (DIEM * KY_QUY), 0.0025); gan(TRUOT / DIEM, 0.0005);
  gan(TRUOT / 1000, 0.0007); gan(TRUOT / 0.0025, 280); // muốn đúng "giá trị giao dịch" thì chỉ số phải ở 280 điểm
  gan(TRUOT / PHI, 2.08, 0.01);
  gan(namTheo(PHI, HOP_DONG), 0.06); gan(namTheo(TRUOT, HOP_DONG), 0.125);
  gan(cuoi({ ...KHONG, phi: true, truot: true }, HOP_DONG), 100 - 13.5, 1e-6);
});

test('b32: báo cáo thứ hai và phần lãi ảo của từng dòng', () => {
  gan(namTheo(motVongTB(BAO_CAO_2).con), 1.41, 0.006);
  gan(LAI_AO.nhin, 1.58, 0.005); gan(LAI_AO.khop, 0.49, 0.005); gan(LAI_AO.thanh, 0.21, 0.005); gan(LAI_AO.toc, 0.08, 0.005);
  assert.ok(LOI.every((id) => id === 'nhin' || LAI_AO[id] < LAI_AO.nhin / 3));
  assert.ok(namTheo(motVongTB(suaLoi(BAO_CAO_2, 'nhin')).con) < 0, 'sửa riêng dòng nhìn trước là đã lỗ');
  for (const id of ['khop', 'thanh', 'toc']) assert.ok(namTheo(motVongTB(suaLoi(BAO_CAO_2, id)).con) > 0.9);
  const het = LOI.reduce(suaLoi, BAO_CAO_2);
  gan(namTheo(motVongTB(het).con), -0.97, 0.005);
  gan(namTheo(motVongTB({ ...het, q: 1 }).con), -0.76, 0.005);
  assert.equal(cuoi({ ...het, q: 500 }), 0);
  // Đường vốn và bảng từng vòng phải nói cùng một con số.
  for (const c of [BAO_CAO_2, ...LOI.map((id) => suaLoi(BAO_CAO_2, id))]) gan(cuoi(c) - 100, namTheo(motVongTB(c).con) * 100, 1e-6);
});

test('b32: nhìn trước chưa tới 1,8 điểm mỗi vòng, và gần mức lý thuyết', () => {
  const d = duLieu(), t = d.nhat.day.reduce((a, b) => a + b, 0) / PHIEN;
  assert.ok(t < 1.8 && t > 1.7, String(t));
  assert.ok(Math.min(...d.nhat.day) >= 0, 'mua đáy bán đỉnh không bao giờ thiệt');
  gan(2 * 1.1 * Math.sqrt(2 / Math.PI), 1.755, 0.001); // kỳ vọng khoảng cách từ cuối phút tới đáy, hai lần
  gan(namTheo(t) , 1.58, 0.005);
  gan(t / DIEM, 0.0013, 0.0001);
});

test('b32: 200 năm ngẫu nhiên khác, thứ tự các lỗi không đổi', () => {
  const tb = (a) => a.reduce((s, x) => s + x, 0) / a.length, nhin = [], khop = [];
  for (let h = 100; h < 300; h++) { const d = duLieu(h); nhin.push(namTheo(tb(d.nhat.day))); khop.push(namTheo(tb(d.nhat.lai) - LAI_VONG)); }
  gan(Math.min(...nhin), NHIEU_NAM.nhin[0], 0.005); gan(Math.max(...nhin), NHIEU_NAM.nhin[1], 0.005);
  gan(Math.min(...khop), NHIEU_NAM.khop[0], 0.005); gan(Math.max(...khop), NHIEU_NAM.khop[1], 0.005);
  assert.ok(nhin.every((x, i) => x > khop[i] && x > LAI_AO.thanh && x > LAI_AO.toc));
});

test('b32: quét sổ lệnh và độ trễ', () => {
  assert.equal(quetSo(1), 0); assert.equal(quetSo(30), 0);
  gan(quetSo(100), (30 * 0 + 30 * 0.1 + 30 * 0.2 + 10 * 0.3) / 100);
  gan(2 * quetSo(500), 1.57, 0.005); assert.equal(Math.ceil(500 / 30), 17);
  gan(Math.exp(-TAN / TAN), 0.37, 0.005); gan(Math.exp(-TRE / TAN), 0.67, 0.005);
});

test('b32: phí hiện nay lấy từ kho số liệu, câu vận dụng tính đúng', () => {
  gan(HIEN_NAY['tong-phi-phai-sinh-mot-vong'].so, 2 * (1705 * 0.000085 + 0.0725), 0.01);
  gan(40 * (0.30 - 0.20), 4); gan(400 * (0.15 - 0.20), -20); gan(400 * 0.20, 80);
});

test('b32: ván chơi dở', () => {
  assert.ok(ND.kiemVan({ chang: 2, phi: true, truot: true, nhin: false, khop: true, thanh: false, toc: false, q: 100, mau: 'coc', dau: 'nhin', xong: false, chamPhi: true }));
  assert.ok(!ND.kiemVan({ q: 7 }) && !ND.kiemVan({ dau: 'phi' }) && !ND.kiemVan({ chang: 3 }));
});
const cuoiBuoc = (n) => C.khung(C.GIAY.slice(0, n).reduce((a, b) => a + b));
test('b32: cảnh bóc lỗi khớp mô phỏng', () => {
  const a = cuoiBuoc(1), c = cuoiBuoc(3);
  gan(a.nam, namTheo(motVongTB(BAO_CAO_2).con)); gan(a.duong.at(-1), cuoi(BAO_CAO_2)); assert.equal(a.den, PHIEN);
  gan(c.nam, namTheo(motVongTB(LOI.reduce(suaLoi, BAO_CAO_2)).con)); gan(c.duong.at(-1) - 100, c.nam * 100, 1e-6);
  assert.deepEqual([...C.THU_TU].sort(), [...LOI].sort()); gan(namTheo(C.AN_GIAN), LAI_AO.nhin);
  [1.414, -0.164, -0.675, -0.889, -0.972].forEach((v, i) => gan(C.TANG[i].nam, v, 0.0005));
});
