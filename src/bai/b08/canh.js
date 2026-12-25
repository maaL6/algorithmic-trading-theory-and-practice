// Cảnh của bài 8. Bước 1 mua gấp trong hai phiên. Bước 2 và 3 chia đều 20 phiên, tới phiên 6 thì thị trường chỉ còn khớp một nửa.
import { doan, giua } from '../../core/nhip.js';
import { KHOP, mua, VANG, VANG_TU } from './mo-phong.js';

export const GIAY = [5, 4, 5.5];
export const GAP = mua('gap'), DEU = mua('twap'), PHIEN = DEU.phien;
export const nguoiKhac = (i) => (i + 1 >= VANG_TU ? KHOP * VANG : KHOP) / 1e6; // triệu cổ phiếu người khác khớp ở phiên thứ i + 1

// n: đã chạy tới phiên nào (có phần lẻ), cot: phần đã mua của từng phiên, con: còn phải mua, them: tiền trả thêm tới lúc này.
export function khung(t) {
  const [a, b, c] = GIAY, gap = t <= a, x = gap ? GAP : DEU;
  const n = gap ? 2 * doan(t, 1.2, a - 1.4) : t <= a + b ? giua(0, VANG_TU - 1, doan(t, a + 0.9, a + b - 0.6)) : giua(VANG_TU - 1, PHIEN, doan(t, a + b + 0.6, a + b + c - 1));
  const cot = x.da.slice(1).map(([, da], i) => (da - x.da[i][1]) * doan(n, i, i + 1)), k = Math.floor(n);
  return { gap, x, n, cot, con: 5 - cot.reduce((s, v) => s + v, 0), them: k >= x.phien ? x.tra[x.phien] : giua(x.tra[k], x.tra[k + 1], n - k) };
}
