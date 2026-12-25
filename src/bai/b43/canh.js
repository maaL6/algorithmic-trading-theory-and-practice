// Cảnh bài 43: cùng nhìn mức lãi thì C đứng đầu. Trải ra theo độ dao động, cho B dùng leverage, rồi cho 1.000 người tung đồng xu.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { shuffled } from '../../core/rng.js';
import { canL, donBay, HO_SO, sharpeCua, TEN, tungXu } from './mo-phong.js';

export const GIAY = [4.5, 5.5, 5.5];
export const LD = canL('B', HO_SO.D.lai), LC = Math.round(canL('B', HO_SO.C.lai) * 100) / 100; // leverage để B lãi bằng D, rồi bằng C
export const BC = donBay('B', LC), SHARPE = Object.fromEntries(TEN.map((k) => [k, sharpeCua(k)]));
export const NGUOI = 1000, NHU = { C: Math.round(tungXu('C')), B: Math.round(tungXu('B')) };
// Ai trong 1.000 người thắng được chừng ấy: vị trí xáo cho rải đều, số người đúng bằng công thức.
export const HANG = (() => { const v = new Array(NGUOI); shuffled(Array.from({ length: NGUOI }, (_, i) => i), 43).forEach((o, i) => { v[o] = i; }); return v; })();

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  return {
    i, ra: i ? 1 : em(doan(s, 0.8, 2.4)), tia: i ? 1 : doan(s, 2.6, 3.4),
    L: i === 0 ? 1 : i === 1 ? (s < 2.8 ? giua(1, LD, em(doan(s, 0.4, 1.9))) : giua(LD, LC, em(doan(s, 2.8, 4.3)))) : LC, so: i === 1 ? doan(s, 4.4, 4.8) : 0,
    sang: i < 2 ? 0 : Math.round(s < 2.9 ? NHU.C * doan(s, 0.4, 1.6) : giua(NHU.C, NHU.B, em(doan(s, 3, 4.6)))), nhu: i === 2 && s >= 2.9 ? 'B' : 'C',
    doi: i === 2 && s >= 2.9 && s < 4.6, // đang đổi sang tiêu chí của B thì chưa ghi số người, vì số ô sáng lúc đó không đúng cho hồ sơ nào
  };
}
