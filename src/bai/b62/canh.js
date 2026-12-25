// Cảnh bài 62: key là đồ sao chép được. Kẻ lạ cầm bản sao thì đặt được lệnh như bạn, và lấy tiền bằng cách bắt tài khoản của bạn mua đắt bán rẻ với tài khoản của chúng.
import { buocCua, doan, em } from '../../core/nhip.js';
import { dienBien, LUC_DAU, MOI_PHUT, TEP, TOT_NHAT } from './mo-phong.js';

export const GIAY = [5.5, 5, 6.5];
export const KEY = TEP[0].gia.replaceAll('"', ''); // key giả trong file của bài
export const VIEC_LAM = ['xoaTep', 'matKhau', 'tatMay', 'xoaKhoa']; // ba việc không chặn được gì rồi mới tới việc chặn được
export const KE = dienBien(VIEC_LAM), PHUT = KE.phut, MAT = KE.mat;
export const DOAN = KE.dong.map((d) => ({ k: d.k, tu: d.gio - LUC_DAU, den: d.xong - LUC_DAU }));
export { MOI_PHUT, TOT_NHAT };

export function khung(t) {
  const [i, s] = buocCua(GIAY, t), k = (a, b) => em(doan(s, a, b));
  const phut = i === 2 ? PHUT * doan(s, 0.6, 5.4) : 0;
  return {
    i, cua: i ? 1 : k(0.4, 1.3), chep: i ? 1 : k(1.8, 2.9), lenh: i ? 1 : k(3.2, 4.5),
    mua: i === 1 ? k(0.6, 1.8) : 0, ban: i === 1 ? k(2.3, 3.5) : 0, du: i === 1 ? k(3.7, 4.2) : 0,
    phut, mat: Math.floor(phut + 1e-9) * MOI_PHUT, chan: phut >= PHUT, xong: DOAN.filter((d) => phut >= d.den).map((d) => d.k),
  };
}
