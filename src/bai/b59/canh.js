// Cảnh bài 59: cú rơi dốc chỉ vì khung hình tự co. Kéo khung về đúng ngưỡng thì phẳng. Rồi bóc thỏa thuận và cộng hợp đồng thì con số đổi dấu.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { BAN_TIN, DIEM, DUONG, HOP_DONG, KHOP, NGUONG_TY, ROI, THOA_THUAN } from './mo-phong.js';

export const GIAY = [4.5, 4.5, 6], NGUONG = NGUONG_TY[0];
export const DAY = DUONG[ROI][1], HD_TY = (HOP_DONG * DIEM * 100_000) / 1e9, TONG_TY = KHOP + HD_TY;
export const THAC = [{ id: 'tin', tu: 0, den: BAN_TIN }, { id: 'thoathuan', tu: BAN_TIN, den: BAN_TIN - THOA_THUAN }, { id: 'hopdong', tu: KHOP, den: TONG_TY }, { id: 'tong', tu: 0, den: TONG_TY }];
export function khung(t) {
  const [i, s] = buocCua(GIAY, t), z = i === 0 ? 0 : em(doan(i > 1 ? 9 : s, 0.6, 2.6));
  return { i, den: i ? DUONG.length - 1 : giua(0, DUONG.length - 1, doan(s, 0.4, 3.4)), tam: Math.exp(giua(Math.log(22), Math.log(NGUONG * 1.15), z)), z, cot: THAC.map((_, j) => (i < 2 ? 0 : em(doan(s, 0.4 + j * 1.2, 1.3 + j * 1.2)))) };
}
