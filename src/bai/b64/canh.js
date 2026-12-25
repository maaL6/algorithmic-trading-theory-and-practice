// Cảnh bài 64: take-profit bằng stop-loss cộng chi phí vẫn lỗ, vì mức lãi nằm xa hơn mức lỗ nên giá chạm mức lỗ trước nhiều lần hơn.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { chayNgay } from '../b61/mo-phong.js';
import { CAT, CO_TP, hoaVon, ketQua, ngay, PHI, VONG } from './mo-phong.js';

export const GIAY = [5, 5.5, 5], TP = CAT + PHI, N = 2000, NGAY_DAU = 5;
export const DUOC = TP - PHI, MAT = -(CAT + PHI);
// Các round trip của mấy ngày đầu trong mô phỏng: giá cách giá vào bao nhiêu điểm, tính theo chiều đang giữ.
export const LUOT = Array.from({ length: NGAY_DAU }, (_, d) => ngay('khong', d)).flatMap((g) =>
  chayNgay(g, { n: N, loi: TP * 10, lo: CAT * 10, vong: VONG }).map((v) => {
    const ds = [];
    for (let t = v.t; t < v.ra; t += 16) ds.push([t - v.t, ((g[t] - v.gia) * v.h) / 10]);
    ds.push([v.ra - v.t, v.lai / 10]);
    return { ds, dai: v.ra - v.t, thang: v.lai > 0 };
  }));
const nganNhat = (thang) => LUOT.filter((v) => v.thang === thang).reduce((a, b) => (b.dai < a.dai ? b : a));
export const MAU_THANG = nganNhat(true), MAU_THUA = nganNhat(false);
export const DAI = Math.max(...LUOT.map((v) => v.dai)), DAI_MAU = Math.max(MAU_THANG.dai, MAU_THUA.dai);
export const CAN = hoaVon(TP), THUC = ketQua('khong', N, TP).thang;
export const BANG = CO_TP.map((tp) => ({ tp, can: hoaVon(tp), thuc: ketQua('khong', N, tp).thang, moiVong: ketQua('khong', N, tp).moiVong }));
export const DUONG_CAN = Array.from({ length: 57 }, (_, i) => 3 + i / 8).map((tp) => [tp, hoaVon(tp)]);

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  const den = i === 0 ? giua(0, DAI_MAU, doan(s, 0.4, 2.4)) : i === 1 ? giua(0, DAI, doan(s, 0.4, 3.6)) : DAI;
  const cham = LUOT.filter((v) => i > 0 && v.dai <= den);
  return { i, den, phi: i ? 1 : em(doan(s, 2.9, 3.9)), thang: cham.filter((v) => v.thang).length, thua: cham.filter((v) => !v.thang).length, tong: i === 1 ? em(doan(s, 3.8, 4.5)) : 0, tp: i === 2 ? giua(CO_TP[0], CO_TP.at(-1), em(doan(s, 0.5, 3.6))) : CO_TP[0] };
}
