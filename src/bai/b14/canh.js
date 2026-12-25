// Cảnh bài 14: vì sao giá đang lên lại lên tiếp, và vì sao cùng một đà tăng mà người vào sớm lãi, người vào trễ lỗ.
// Bước 1: tin lan từng người, mỗi người mua đẩy giá lên một nấc. Bước 2, 3: cây thước dài N phiên trượt trên giá FPT, N = 10 rồi N = 20.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { FPT } from './gia-fpt.js';
import { CUOI, da, luat } from './mo-phong.js';

export const GIAY = [5, 5.5, 5], NGUOI = 8, NGUONG_MUA = 0.05;
export const NHIN = [10, 20].map((N) => { const { lenh, ret } = luat(N, NGUONG_MUA); return { N, ...lenh[0], ret }; });
export const DONG = FPT.map((x, t) => [t, x[3]]);
// Mỗi người biết tin thì mua, giá lên một nấc. Hết người mua thì giá nằm ngang.
export const NAC = [[-0.6, 0], ...Array.from({ length: NGUOI }, (_, i) => [i, i + 1]), [NGUOI, NGUOI]];

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  if (i === 0) return { i, tin: giua(-0.6, NGUOI, doan(s, 0.4, 4)), kq: doan(s, 4, 4.3) };
  const n = NHIN[i - 1], phien = giua(n.N, CUOI, doan(s, 0.5, i === 1 ? 4.2 : 3.7)), nay = Math.floor(phien + 1e-9);
  return { i, phien, nay, da: da(nay, n.N), kq: em(doan(s, i === 1 ? 4.3 : 3.8, i === 1 ? 4.7 : 4.2)) };
}
