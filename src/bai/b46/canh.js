// Cảnh bài 46: long và short trong cùng một tài khoản triệt tiêu nhau. Cả ba cùng long thì không có gì để bù. Rồi 20 phiên của hai bộ ba, cùng một mức vốn.
import { buocCua, doan, em } from '../../core/nhip.js';
import { chay, DAI_DOAN, rong, SACH, taiMuc, TOI_DA, vonSach } from './mo-phong.js';

export const GIAY = [5, 4.5, 6];
export const TEN = ['A', 'B', 'C'], VON = vonSach(SACH), CUNG = { A: TOI_DA, B: TOI_DA, C: TOI_DA }, K = 70, NHOM = ['khac', 'giong'];
// Đặt vị thế của từng thuật toán nối đuôi nhau trên trục net position: [từ, tới].
export const noi = (vt) => TEN.reduce((a, k) => [...a, [a.length ? a[a.length - 1][1] : 0, (a.length ? a[a.length - 1][1] : 0) + vt[k]]], []);
export const RONG = { sach: rong(SACH), cung: rong(CUNG) };
export const nam = (kieu) => ({ muon: chay(kieu).muon, ...taiMuc(kieu, K) }); // tính khi cần, vì chạy 100 năm giả định khá nặng

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  if (i === 2) return { i, den: NHOM.map((_, j) => (DAI_DOAN - 1) * doan(s, 0.4 + j * 2.4, 2.6 + j * 2.4)) };
  return { i, xuong: TEN.map((_, j) => em(doan(s, 0.9 + j * 0.7, 1.8 + j * 0.7))), bu: i ? 0 : em(doan(s, 3, 3.7)), xong: doan(s, 3.6, 3.9) };
}
