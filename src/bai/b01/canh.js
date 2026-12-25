// Cảnh của bài 1. Giá trung bình sau tín hiệu của ngày hôm qua: máy mua ở giây 2,5, người mua ở giây 30, cả hai cùng bán sau mười phút.
import { doan, em, giua } from '../../core/nhip.js';
import { BUOC, duongTB, MAY, ngay, PHI, SEED, TAY, TRE_MAX } from './mo-phong.js';

export const GIAY = [4, 5.5, 6];
const tinh = (q) => {
  const ds = ngay(SEED, q), duong = duongTB(ds), ban = ds.reduce((s, x) => s + x.cuoi, 0) / ds.length, mua = (g) => duong[Math.round(g / BUOC)][1];
  return { duong, ban, may: mua(MAY), tay: mua(TAY), laiMay: ban - mua(MAY) - PHI, laiTay: ban - mua(TAY) - PHI };
};
export const QT = { mot: tinh('mot'), hai: tinh('hai') };

// giay: đồng hồ đã chạy tới giây nào sau tín hiệu. ban: đường giá đã nối tới lúc bán bao nhiêu phần. cot: cột lãi lỗ mọc bao nhiêu phần.
export function khung(t) {
  const [a, b] = GIAY;
  if (t <= a) return { q: 'mot', giay: giua(0, 20, doan(t, 0.6, a)), ban: 0, cot: 0 };
  if (t <= a + b) return { q: 'mot', giay: giua(20, TRE_MAX, doan(t, a, a + 2.8)), ban: em(doan(t, a + 2.8, a + 3.4)), cot: em(doan(t, a + 3.5, a + 4.4)) };
  const s = t - a - b;
  return { q: 'hai', giay: giua(0, TRE_MAX, doan(s, 0.4, 3.2)), ban: em(doan(s, 3.2, 3.8)), cot: em(doan(s, 3.9, 4.8)) };
}
