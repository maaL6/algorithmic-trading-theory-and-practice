// Cảnh bài 30: bốn nguồn đua một tin, rồi đếm cả ngày. Nguồn về nhất nhiều lần chưa chắc là nguồn hay tới kịp.
import { buocCua, doan, em, giua, ra } from '../../core/nhip.js';
import { CAN, demNhat, HAT_NGAY, kip, MA, motNgay } from './mo-phong.js';

export const GIAY = [5, 4.5, 5];
const TIN = motNgay(HAT_NGAY);
export const NHAT = demNhat(TIN).map((x) => x / TIN.length), KIP = MA.map((_, i) => kip(TIN, i, CAN));
export const DUA = TIN[0].map(Math.round), DUA2 = TIN.find((t) => t[1] > 2000 && t[1] < Infinity).map(Math.round); // một tin bình thường, và một tin X1 bị khựng
export const NHAT_NHI = NHAT.indexOf(Math.max(...NHAT)), KIP_NHAT = KIP.indexOf(Math.max(...KIP));

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  const ms = i === 0 ? giua(0, 400, doan(s, 0.5, 4.2)) : 0;
  return { i, ms, thanh: MA.map((_, j) => (i === 0 ? 0 : i === 1 ? NHAT[j] * ra(doan(s, 0.5, 2.5)) : giua(NHAT[j], KIP[j], em(doan(s, 0.5, 2))))) };
}
