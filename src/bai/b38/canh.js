// Cảnh bài 38: bộ lọc là một dải ô che bớt lệnh. Dò 20 dải trên 20 phiên đã thấy thì luôn có dải che trúng lệnh thua. Sang 20 phiên mới thì hết khéo.
import { buocCua, doan, em, giua, ra } from '../../core/nhip.js';
import { rng } from '../../core/rng.js';
import { ap, chonLoc, dayLoc, GIAY as LENH, HAT, HEN, SO_LOC, SO_PHIEN, tong } from './mo-phong.js';

export const GIAY = [4.5, 6, 5.5];
export { LENH };
export const BO = dayLoc(rng(HAT.loc)), DIEM = BO.map((m) => tong(ap(LENH, m).slice(0, HEN))), HAY = BO.indexOf(chonLoc(LENH, BO, HEN)), LOC = BO[HAY];
const CO = ap(LENH, LOC);
export const KQ = { dau: tong(LENH.slice(0, HEN)), dauLoc: tong(CO.slice(0, HEN)), sau: tong(LENH.slice(HEN)), sauLoc: tong(CO.slice(HEN)) };

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  const phien = i === 0 ? giua(0, HEN, doan(s, 0.4, 3.6)) : i === 1 ? HEN : giua(HEN, SO_PHIEN, doan(s, 0.5, 3.8));
  return {
    i, to: i === 0 ? 1 : i === 1 ? 1 - em(doan(s, 0, 0.4)) : 0, moc: LENH.map((_, n) => (phien >= n + 1 ? 1 : ra(Math.max(0, phien - n)))), nay: Math.floor(phien + 1e-9),
    do: i === 1 ? Math.min(SO_LOC, Math.floor(doan(s, 0.4, 3) * SO_LOC + 1e-9)) : 0, bay: i === 1 ? em(doan(s, 3.4, 4.5)) : i === 2 ? 1 : 0, che: i === 1 ? em(doan(s, 4.5, 5)) : i === 2 ? 1 : 0, kq: i === 2 ? em(doan(s, 4, 4.5)) : 0,
  };
}
