// Cảnh bài 51: mỗi lần sợ mà dừng thì mười lệnh bị cắt khỏi equity curve. Lần đầu tránh được lỗ, cộng cả năm lần thì mất lãi. Chạm ngưỡng thì khác.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { chay, congDon, DOAN, MAU, motNam, N, NGUONG, SEED, SU, sut, tong } from './mo-phong.js';

export const GIAY = [4.5, 6, 5.5];
const X = motNam(SEED);
export const QT = congDon(chay(X, MAU.quyTrinh)), TAT = congDon(chay(X, MAU.tat)), CU_CHAY = congDon(chay(X, [...MAU.quyTrinh.slice(0, 6), 'ghi']));
export const CHAM = SU[SU.length - 1].tai; // số lệnh lúc chạm ngưỡng
export const SO = SU.filter((s) => s.loai !== 'hong').map((s) => ({ tu: s.tai, den: s.tai + DOAN, bo: tong(X, s.tai, s.tai + DOAN) })); // năm lần sợ mà thuật toán không hỏng
export const LO_MUON = QT[CHAM] - TAT[CHAM]; // năm lần dừng làm mất bao nhiêu
export const DINH = Math.max(...QT.slice(0, CHAM + 1)), DINH_LUC = QT.indexOf(DINH), SUT = sut(QT.slice(0, CHAM + 1)), VACH = DINH - NGUONG, THEM = CU_CHAY[N] - QT[CHAM];

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  const den = i === 0 ? giua(0, SO[0].den, doan(s, 0.4, 3.2)) : i === 1 ? giua(SO[0].den, CHAM, doan(s, 1.1, 4.8)) : CHAM;
  return {
    i, den, rong: i === 0 ? 40 : i === 1 ? giua(40, N, em(doan(s, 0.1, 1.1))) : N,
    bo: SO.map((x) => em(doan(den, x.den - 0.01, x.den + (i === 0 ? 0 : 6)))), ket: i === 1 ? em(doan(s, 4.9, 5.3)) : i ? 1 : 0,
    vach: i === 2 ? em(doan(s, 0.4, 1.4)) : 0, sau: i === 2 ? giua(CHAM, N, doan(s, 2, 4.4)) : CHAM,
  };
}
