// Cảnh bài 28: mạng đứt thì giá trong cache đứng yên mà không báo gì. Lấy đúng lần đứt mạng thứ hai của buổi sáng mô phỏng.
import { buocCua, doan, giua } from '../../core/nhip.js';
import { buoiSang, chaySang, DUT, TRE_HAI } from './mo-phong.js';

export const GIAY = [4.5, 4.5, 5.5], HAN_NGAN = 10, HAN_DAI = 600;
export const TU = 4200, TOI = 4680, [DAU_DUT, CUOI_DUT] = DUT[1];
const S = buoiSang(), cu = S.toi.filter((t) => t <= DAU_DUT).at(-1);
export const LECH = { dai: chaySang(S, HAN_DAI, true).lechNhat, ngan: chaySang(S, HAN_NGAN, true).lechNhat };
export const that = Array.from({ length: (TOI - TU) / 5 + 1 }, (_, i) => [TU + i * 5, S.gia[TU + i * 5]]);
const trongCache = (t) => (t < DAU_DUT ? S.gia[Math.floor(S.toi.filter((x) => x <= t).at(-1))] : S.gia[Math.floor(cu)]);
export const cache = that.map(([t]) => [t, trongCache(t)]);
export const HET_HAN = cu + HAN_NGAN;
export const nguonHai = that.filter(([t]) => t >= HET_HAN).map(([t]) => [t, S.gia[t - TRE_HAI]]);

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  const den = i === 0 ? giua(TU, DAU_DUT, doan(s, 0.4, 3.6)) : i === 1 ? giua(DAU_DUT, TOI, doan(s, 0.4, 3.6)) : giua(DAU_DUT, TOI, doan(s, 1, 4.6));
  const lay = (ds) => ds[Math.min(ds.length - 1, Math.max(0, Math.floor((den - TU) / 5)))][1];
  return { i, den, lech: Math.abs(lay(that) - lay(cache)), hien: i === 2 && den < HET_HAN ? 0 : 1 };
}
