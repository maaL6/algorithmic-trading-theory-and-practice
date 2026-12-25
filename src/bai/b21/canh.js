// Cảnh của bài 21. Mỗi ô là 10 điểm. Giá leo từ bậc 1 lên bậc 10, mỗi hợp đồng đã bán là một cột ô lỗ,
// rồi các ô được xếp lại thành cột 10 ô để so với cột lãi của tháng trước.
import { doan, em, giua } from '../../core/nhip.js';
import { BUOC, MUC } from './mo-phong.js';

export const GIAY = [4, 4.5, 4];
const NUA = MUC / 2;
// Giá nhảy từng bậc rồi nghỉ một chút, như bảng điện, chứ không trôi đều.
const leo = (p, a, b) => { const x = p * (b - a), n = Math.min(b - a - 1, Math.floor(x)); return p >= 1 ? b : a + n + em(doan(x - n, 0, 0.6)); };

export function khung(t) {
  const [a, b] = GIAY, g = t < a ? leo(doan(t, 0.4, a - 0.8), 1, NUA) : leo(doan(t, a, a + b - 0.9), NUA, MUC);
  const o = [];
  for (let j = 1; j < MUC; j++) for (let k = 1; k <= j; k++) { // ô thứ j của hợp đồng bán ở bậc k, lấp đầy khi giá đi từ bậc j lên j + 1
    const day = Math.min(1, Math.max(0, g - j));
    if (day <= 0) continue;
    const i = (j * (j - 1)) / 2 + k - 1, p = em(doan(t, a + b + 0.3 + i * 0.035, a + b + 1.3 + i * 0.035));
    o.push({ id: `${j}-${k}`, day, cot: giua(k - 1, Math.floor(i / MUC), p), bac: giua(j, i % MUC, p) });
  }
  return { g, o, lo: o.reduce((s, x) => s + x.day, 0) * BUOC, xep: em(doan(t, a + b, a + b + 0.8)) };
}
