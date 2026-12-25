// Cảnh bài 39: cùng 40 tín hiệu, cộng dồn theo sổ giấy, theo máy chậm, rồi theo máy đã sửa.
import { buocCua, doan, giua } from '../../core/nhip.js';
import { chayDot, MAY_DAU, SO } from './mo-phong.js';

export const GIAY = [4.5, 5, 5], HAT = 8005, MAY_SUA = { tre: 1, loai: 'tt', canh: true };
const cong = (ds) => ds.reduce((a, v) => [...a, a[a.length - 1] + v], [0]).map((v, i) => [i, v]);
const cham = chayDot(MAY_DAU, HAT).lenh, sua = chayDot(MAY_SUA, HAT).lenh;
export const GIAY_TO = cong(cham.map((x) => x.giay)), CHAM = cong(cham.map((x) => x.that ?? 0)), SUA = cong(sua.map((x) => x.that ?? 0));
export const CUOI = { giay: GIAY_TO[SO][1], cham: CHAM[SO][1], sua: SUA[SO][1] };
export function khung(t) {
  const [i, s] = buocCua(GIAY, t), n = giua(0, SO, doan(s, 0.5, GIAY[i] - 1.2));
  return { i, n, giay: i ? SO : n, cham: i === 0 ? 0 : i === 1 ? n : SO, sua: i === 2 ? n : 0 };
}
