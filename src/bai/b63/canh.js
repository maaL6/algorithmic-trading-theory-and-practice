// Cảnh bài 63: log ra đều, nhưng một tick chỉ đổi được một trong 2.000 giá nên SMA không thể nhảy xa như vậy.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { BIEN, GIA_NAY, NAM_DONG, NHICH, TRAN } from './mo-phong.js';

export const GIAY = [4, 6, 5];
export const TOI_DA = NHICH; // điểm, khi giá cũ nằm ở giá trần
export const DONG = NAM_DONG.map((d) => ({ ...d, sai: d.vo })), SO_SAI = DONG.filter((d) => d.sai).length;
export const LON = DONG.reduce((a, b) => (Math.abs(b.doi) > Math.abs(a.doi) ? b : a));

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  const len = i === 1 ? em(doan(s, 2.3, 3.7)) : 0;
  return {
    i, hien: DONG.map((_, j) => i > 0 || s >= 0.5 + j * 0.6),
    vao: i === 1 ? em(doan(s, 0.5, 1.7)) : 0, cu: giua(GIA_NAY, TRAN, len), cach: len * BIEN, chia: i === 1 ? em(doan(s, 4, 4.8)) : 0,
    cot: DONG.map((d, j) => (i < 2 ? 0 : d.doi * em(doan(s, 0.4 + j * 0.6, 1 + j * 0.6)))), dau: DONG.map((_, j) => (i < 2 ? 0 : doan(s, 1 + j * 0.6, 1.2 + j * 0.6))),
  };
}
