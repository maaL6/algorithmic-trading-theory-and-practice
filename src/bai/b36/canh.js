// Cảnh bài 36: hai lần chạy dừng ở cùng một mức lãi. Mở đường đi ra thì một bên leo đều, một bên rơi sâu rồi mới leo lại.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { cuoi, daoDong, HO_SO, sutCua, tySut } from './mo-phong.js';

export const GIAY = [3.5, 6, 5];
const H1 = HO_SO[0];
export const TRONG = H1.trong, NGOAI = H1.ngoai, SO = TRONG.duong.length; // Hình 14 đếm từ ngày 1 tới ngày 60
export const LAI = [cuoi(TRONG), cuoi(NGOAI)], SUT = [sutCua(TRONG.duong), sutCua(NGOAI.duong)], TY = tySut(H1), DAO = [daoDong(TRONG.lai), daoDong(NGOAI.lai)];
// Ngày tệ nhất: lai[i] là lãi của ngày i + 2.
export const TE = [TRONG, NGOAI].map((g) => { const v = Math.min(...g.lai); return { v, ngay: g.lai.indexOf(v) + 2 }; });
// Đỉnh và đáy của đoạn giảm sâu nhất khi chạy out-of-sample.
export const HO = (() => { let d = 0, r = { m: -1 }; NGOAI.duong.forEach((v, i) => { if (v > NGOAI.duong[d]) d = i; if (NGOAI.duong[d] - v > r.m) r = { m: NGOAI.duong[d] - v, tu: d + 1, den: i + 1 }; }); return r; })();

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  return { i, dich: i ? 1 : em(doan(s, 0.4, 2)), den: i === 0 ? 1 : i === 1 ? giua(1, SO, doan(s, 0.5, 4.3)) : SO, ho: i === 1 ? doan(s, 4.6, 5.1) : 0, cot: i === 2 ? giua(1, SO, doan(s, 0.4, 3.4)) : 0, te: i === 2 ? doan(s, 3.6, 4) : 0 };
}
