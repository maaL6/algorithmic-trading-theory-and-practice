// Cảnh bài 24: bán ngay theo tin hay chờ nguồn thứ hai. Tin giả, rồi tin thật, rồi tin phải chắc tới đâu mới đáng bán ngay.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { E_BOT, GIA, haiTheGioi, hoa, PHUT, THAT, XAC_NHAN } from './mo-phong.js';

export const GIAY = [5, 5, 5];
export const BAN = -PHUT[0].g; // bot bán khi giá đã rơi chừng này %
// Tin thật: rơi tiếp tới mức cuối, đi qua mức nguồn thứ hai xác nhận ở phút 5.
export const GIA_THAT = [[0, 0], [1, -BAN], [5, -XAC_NHAN], [10, -THAT]];
export const MAT = { ban: haiTheGioi('ban'), cho: haiTheGioi('cho') };
export const CAN = [E_BOT[0], E_BOT[2]].map((e) => Math.round(hoa(e) * 100)); // trong 100 tin, bao nhiêu tin thật thì bán ngay mới đáng

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  return { i, phut: i < 2 ? giua(0, 10, doan(s, 0.5, 3.6)) : 10, kq: i < 2 ? em(doan(s, 3.7, 4.3)) : 1, o: i < 2 ? 0 : giua(0, CAN[0], doan(s, 0.4, 1.6)) + (CAN[1] - CAN[0]) * doan(s, 2.8, 4.2) };
}
export const duong = (i) => (i === 0 ? GIA : GIA_THAT);
