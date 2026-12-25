// Cảnh bài 40: mỗi tuần là một cột tín hiệu, ô trắng là lệnh khớp. Fill rate tụt ngay từ tuần 5, còn lãi lỗ phải tới cuối quý mới lộ.
import { buocCua, doan, giua } from '../../core/nhip.js';
import { chayMay, DOI, khopHaiTuan, lanDau, SEED, tong, TUAN } from './mo-phong.js';

export const GIAY = [4.5, 4.5, 6];
export const MAY = chayMay(SEED, 'khop'), BAO = lanDau('khop', MAY); // tuần cảnh báo theo fill rate báo lần đầu
export const CUM = [[0, 0], ...MAY.map((x) => [x.t, tong(MAY.slice(0, x.t))])];
export const lai = (t) => CUM[t][1];
export const khopTu = (a, b) => { const d = MAY.slice(a, b); return d.reduce((s, x) => s + x.k, 0) / d.reduce((s, x) => s + x.s, 0); };
const MOC = [0, DOI - 1, BAO, TUAN];

export function khung(t) {
  const [i, s] = buocCua(GIAY, t), tuan = giua(MOC[i], MOC[i + 1], doan(s, 0.5, GIAY[i] - 1)), du = Math.floor(tuan + 1e-9);
  return { i, tuan, du, hai: khopHaiTuan(MAY.slice(0, du)) ?? 0, bao: du >= BAO, o: MAY.map((x) => [x.s, x.k].map((n) => Math.round(n * doan(tuan, x.t - 1, x.t)))) };
}
