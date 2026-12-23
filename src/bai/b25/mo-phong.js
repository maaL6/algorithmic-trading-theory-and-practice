import { normal, rng } from '../../core/rng.js';
import { BIAS, CAU, LOAI } from './chu.js';

// Phần 1: sau chuỗi năm phiên tăng, năm phiên kế tiếp lãi lỗ bao nhiêu? Hai con số dưới là giả định dạy học.
export const LECH = 0.5, DAO = 4; // % lệch thật và % dao động của từng lần
export const MOC = [5, 20, 100, 500];
export const SEED = 325;          // chọn để 5 và 20 lần đầu nói ngược với sự thật
export const PHI = 0.35;          // % thuế phí một round trip cổ phiếu, sách tr. 32 (bản Anh p. 31)
// Chốt luật rồi chạy 100 lần, mỗi lần 100 triệu: trung bình được hay mất bao nhiêu triệu. phia: 'q' mua theo đà, 'h' bán ngược.
export const tienLuat = (phia, mu = -LECH) => 100 * 100 * ((phia === 'q' ? mu : -mu) - PHI) / 100;

// mu > 0: giá còn tăng tiếp (momentum). mu < 0: giá quay đầu (mean reversion).
export function quanSat(seed, mu, n = 500) {
  const r = rng(seed * 17 + 3);
  return Array.from({ length: n }, () => mu + DAO * normal(r));
}
export const tb = (d, n) => d.slice(0, n).reduce((s, x) => s + x, 0) / n;
// Trung bình cộng dồn sau n lần, từ lần thứ 3 cho đỡ giật.
export function congDon(d, toi) {
  const ra = []; let s = 0;
  for (let i = 0; i < toi; i++) { s += d[i]; if (i >= 2) ra.push([i + 1, s / (i + 1)]); }
  return ra;
}

// 1.000 thị trường, một nửa momentum, một nửa mean reversion: bao nhiêu nơi cho kết luận ngược sau n lần. Test tính lại.
export const SO_TT = 1000;
export const NGUOC = { 5: 392, 20: 296, 100: 115, 500: 1 };
export function demNguoc(n) {
  let c = 0;
  for (let s = 1; s <= SO_TT; s++) { const mu = s % 2 ? LECH : -LECH; if (tb(quanSat(s + 5000, mu, n), n) * mu < 0) c++; }
  return c;
}

// Phần 2: tám câu nói. nt: cognitive error, cx: emotional bias. Chữ nằm ở chu.js.
export const THE = [['neo', 'nt'], ['dau', 'cx'], ['so', 'cx'], ['khen', 'nt'], ['lai', 'nt'], ['thua-ke', 'cx'], ['thang', 'cx'], ['chat', 'nt']]
  .map(([id, nhom]) => ({ id, nhom, chu: CAU[id][0], loi: CAU[id][1] }));
export const DUNG = Object.fromEntries(THE.map((t) => [t.id, t.nhom]));

// Loại của 14 bias trong sách, cùng thứ tự với BIAS. gn và xl là hai loại cognitive error, cx là emotional bias.
export const LOAI_BIAS = ['gn', 'gn', 'gn', 'gn', 'xl', 'xl', 'xl', 'xl', 'cx', 'cx', 'cx', 'cx', 'cx', 'cx'];
export const BANG = BIAS.map(([ten, y, trang], i) => [ten, LOAI[LOAI_BIAS[i]], y, trang]);
