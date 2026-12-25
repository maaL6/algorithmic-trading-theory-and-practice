// Cảnh bài 61: giá cắt đường SMA thì có tín hiệu. Hàm cộng thừa một giá nâng cả đường lên, nên điểm cắt trượt đi chỗ khác.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { banChep, congDon, diem, moiTinHieu, N0, sang, soHaiBan, tongO } from './mo-phong.js';

export const GIAY = [4.5, 5.5, 4.5];
export const TU = 4900, DEN = 5280, NHO = 20; // đoạn phóng to, tính bằng tick, và N nhỏ ở bước 3
const g = sang(), c = congDon(g), dai = Array.from({ length: DEN - TU + 1 }, (_, k) => TU + k);
export const GIA = dai.map((t) => [t, diem(g[t])]);
// p = 0: cộng đúng N giá. p = 1: cộng thêm cả giá thứ N + 1 mà vẫn chia cho N.
const smaO = (t, p) => (tongO(c, t, N0) + p * g[t - N0]) / N0 / 10;
export const duongSma = (p) => dai.map((t) => [t, smaO(t, p)]);
export const catDau = (p) => dai.find((t) => t > TU && diem(g[t - 1]) > smaO(t - 1, p) && diem(g[t]) <= smaO(t, p));
const dauTien = (dem) => moiTinHieu(g, N0, dem).find(([t]) => t > TU)[0];
export const CAT_DUNG = dauTien(N0), CAT_SAI = dauTien(N0 + 1), SOM = CAT_DUNG - CAT_SAI;
export const LECH = smaO(CAT_DUNG, 1) - smaO(CAT_DUNG, 0), HAI = soHaiBan();
const dung = banChep(NHO, NHO), sai = banChep(NHO);
export const GIA_CA = dung.gia, SMA_NHO = dung.sma, LECH_NHO = sai.sma.at(-1)[1] - dung.sma.at(-1)[1], TIN_NHO = sai.tinHieu;
export const nang = (p) => SMA_NHO.map(([t, v], i) => [t, giua(v, sai.sma[i][1], p)]);

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  const p = i === 0 ? 0 : em(doan(s, 0.6, i === 1 ? 3.4 : 2.8));
  return { i, den: i ? DEN : giua(TU, DEN, doan(s, 0.4, 3.5)), p, cat: i < 2 ? catDau(p) : 0 };
}
