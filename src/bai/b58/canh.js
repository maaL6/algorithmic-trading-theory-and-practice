// Cảnh bài 58: con số của cả ngày tới 15:00 mới có. Backtest kéo nó ngược về 9:00 cùng ngày thì lãi, trả nó về đúng chỗ thì hết lãi.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { chay, HAT, namGia, PHI, VON, viThe } from './mo-phong.js';

export const GIAY = [4.5, 5, 5.5];
// Sáu phiên liền trong đúng năm của bài, chọn chỗ hai luật khác nhau rõ. Phiên thứ n của năm nằm ở vị trí n + 2.
export const TU = 103, SO = 6;
const { F, gia } = namGia(HAT, 0), ds = Array.from({ length: SO }, (_, i) => TU + i);
const lai = (luat) => ds.map((t) => ((viThe(F, t, luat) * gia[t] - PHI) * VON) / 1e6);
export const LAI = { ngay: lai('ngay'), mai: lai('mai') }, TONG = { ngay: LAI.ngay.reduce((a, b) => a + b), mai: LAI.mai.reduce((a, b) => a + b) };
export const NAM = { ngay: chay(HAT, 0, 'ngay').lai, mai: chay(HAT, 0, 'mai').lai };
export const SO_LIEU = [TU - 1, ...ds].map((t) => Math.sign(F[t])); // con số có lúc 15:00 của phiên trước, rồi của từng phiên
export const GIA = ds.reduce((a, t) => [...a, a[a.length - 1] + gia[t] * 100], [0]);
// lui: các con số đã bị kéo ngược về 9:00 bao xa. kq: kết quả từng phiên đã hiện tới đâu.
export function khung(t) {
  const [i, s] = buocCua(GIAY, t), luat = i === 1 ? 'ngay' : 'mai', den = i === 0 ? giua(0, SO, doan(s, 0.4, 3.6)) : SO;
  return { i, den, lui: i === 0 ? 0 : i === 1 ? em(doan(s, 0.5, 1.7)) : 1 - em(doan(s, 0.5, 1.7)), luat, kq: i === 0 ? 0 : SO * doan(s, 2, 4) };
}
