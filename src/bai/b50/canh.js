// Cảnh bài 50: tiền chạy từ desk này sang desk kia, chỉ có phí rơi ra ngoài phòng. Rồi phòng thứ hai, nơi công ty tự lớn lên.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { congTy, DAO_DONG, DIEM, MUA_H, phong, PHI, SO_BAN, soLai, thuePhi, tong, VON, BAN_A } from './mo-phong.js';

export const GIAY = [5, 5.5, 5];
export const TIEN = DAO_DONG * DIEM; // một lần giá chạy đúng 8 điểm
export const TOI = 150; // công ty lớn từ 100 lên 150 tỷ, như ví dụ của sách
let nho;
export const nam = () => (nho ??= (() => { const l = phong({}); return { l, lai: soLai(l), tong: tong(l), phi: thuePhi(1) }; })());
// Các lần trao tay đem vẽ: mỗi lần một cặp desk, chỗ ngồi rải đều quanh phòng.
export const CAP = Array.from({ length: 30 }, (_, j) => [(j * 37 + 11) % SO_BAN, (j * 61 + 64) % SO_BAN]);
// Bảy người: bỏ ra bao nhiêu, và nhận về hoặc đang giữ bao nhiêu. A và G đã bán nên không đổi theo công ty.
export const NGUOI = ['A', 'G', 'H', 'B', 'C', 'D', 'E'];
export const cuaAi = (id, V) => ({ A: [VON / 5, BAN_A], G: [BAN_A, MUA_H], H: [MUA_H, V / 5] })[id] ?? [VON / 5, V / 5];

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  if (i === 0) return { i, gia: em(doan(s, 0.4, 1.2)), trao: em(doan(s, 1.4, 2.4)), roi: em(doan(s, 3, 3.9)) };
  if (i === 1) { const p = doan(s, 0.4, 3.8); return { i, p, bay: CAP.map((_, j) => doan(s, 0.4 + j * 0.095, 1.0 + j * 0.095)), roi: CAP.map((_, j) => doan(s, 0.7 + j * 0.095, 1.3 + j * 0.095)), mau: s >= 4.1 ? 1 : 0 }; }
  const V = giua(VON, TOI, em(doan(s, 0.8, 3.6)));
  return { i, V, tong: congTy(V).tong };
}
