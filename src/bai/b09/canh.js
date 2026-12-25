// Cảnh bài 9: không có stop-loss thì lãi bị chặn ở +2 còn lỗ không có đáy. Cộng 95 lệnh lại, rồi đặt stop-loss vào chính những lệnh đó.
import { rng } from '../../core/rng.js';
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { BAN_DAU, chayMot, CHOT_LOI, DAT, NHIP, SEED, SO_LENH } from './mo-phong.js';

export const GIAY = [5.5, 5, 5], CAT4 = 4, DAU = 20;
// Đường giá của lệnh thứ i, đi đúng từng số ngẫu nhiên như chayMot. bai.test.js đối chiếu lại với mô phỏng.
export function duongGia(i) {
  const r = rng(SEED * 1000 + i), ds = [[0, 0]];
  r();
  for (let b = 0, x = 0; b < NHIP && x < CHOT_LOI; b++) { x += r() < 0.5 ? 1 : -1; ds.push([b + 1, x]); }
  return ds;
}
export const GIA = Array.from({ length: DAU }, (_, i) => duongGia(i));
export const THUA1 = GIA.findIndex((d) => d.at(-1)[1] < CHOT_LOI);
export const PHI = DAT.ngay.phi, DUOC = CHOT_LOI - PHI;
const cua = (cat) => {
  const m = chayMot(SEED, { ...BAN_DAU, cat }), n = m.het ?? SO_LENH, kq = Array.from({ length: n }, (_, i) => (m.duong[i + 1] - m.duong[i]) / (BAN_DAU.hd * 0.1));
  const tong = (f) => kq.filter(f).reduce((a, b) => a + b, 0);
  return { cat, n, kq, von: m.duong, con: m.von, thang: kq.filter((x) => x > 0).length, thua: kq.filter((x) => x < 0).length, duoc: tong((x) => x > 0), mat: tong((x) => x < 0), te: m.te };
};
export const KHONG = cua(0), CO = cua(CAT4);

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  const p = i === 0 ? doan(s, 0.4, 2) : 1; // 19 lệnh thắng hiện ra trước, rồi mới tới lệnh thua đi hết phiên
  return { i, thang: Math.floor(p * (DAU - 1) + 1e-9), nhip: i === 0 ? giua(0, NHIP, doan(s, 2.3, 4.5)) : NHIP, n: i === 0 ? 0 : i === 1 ? Math.round(giua(0, KHONG.n, doan(s, 0.4, 3.8))) : Math.round(giua(0, CO.n, doan(s, 1.4, 4))), xoa: i === 2 ? em(doan(s, 0.3, 1.2)) : 0 };
}
