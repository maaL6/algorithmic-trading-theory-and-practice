// Cảnh bài 20: chênh nhỏ mà tiền quay về được, chênh to mà tiền kẹt lại, rồi hai leg đi cách nhau thì phần lãi chắc chắn không còn chắc.
import { buocCua, doan, em } from '../../core/nhip.js';
import { HO_SO, lech, luot, rong, SO_LUOT } from './mo-phong.js';

export const GIAY = [5, 5.5, 6], CHAM = [300, 3600];
export const HAI = HO_SO.find((h) => h.id === 'hai-san'), BTC = HO_SO.find((h) => h.id === 'btc'), DU = rong(HAI);
export const GIA = { hai: [100, 100 * (1 + HAI.ho)], btc: [100, 100 * (1 + BTC.ho)] };
const Z = luot(1).a.map((x) => (x - DU) / lech(1)); // mỗi lượt gặp giá chạy bao nhiêu, dùng chung cho mọi mức chậm
export const ketQua = (tau) => Z.map((z) => DU + lech(tau) * z);
export const soLo = (tau) => ketQua(tau).filter((x) => x < 0).length;
export { SO_LUOT };

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  if (i === 0) return { i, len: 0, mua: doan(s, 0.8, 1.1), ban: doan(s, 0.8, 1.1), hang: em(doan(s, 1.7, 3.1)), tien: em(doan(s, 1.7, 3.1)), nay: 0, xong: em(doan(s, 3.4, 3.9)) };
  if (i === 1) return { i, len: em(doan(s, 0.1, 0.9)), mua: doan(s, 1, 1.3), hang: em(doan(s, 1.5, 2.6)), ban: doan(s, 2.8, 3.1), tien: 0.42 * em(doan(s, 3.3, 3.9)) * (1 - em(doan(s, 4, 4.5))), nay: doan(s, 3.7, 3.9), xong: em(doan(s, 4.5, 4.9)) };
  const lg = Math.log(CHAM[0]) * em(doan(s, 0.5, 2.1)) + (Math.log(CHAM[1]) - Math.log(CHAM[0])) * em(doan(s, 3.2, 4.8));
  return { i, tau: s >= 4.8 ? CHAM[1] : s >= 2.1 && s <= 3.2 ? CHAM[0] : Math.exp(lg) };
}
