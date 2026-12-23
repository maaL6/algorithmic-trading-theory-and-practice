import { normal, rng } from '../../core/rng.js';
import { TEN_HIEU } from './doc-phieu.js';

export { chuMoHo, O_PHIEU, soi, soiLuat } from './doc-phieu.js';

// Phần 1. Có 48 tuần, mỗi lần backtest tốn 2 tuần, số tuần còn lại chia đều để tìm hiểu từng ý tưởng trước khi thử.
// Sách chỉ cho hai mốc: 0,5% ý tưởng tốt khi thử bừa và 10% khi chuẩn bị kỹ (tr. 34). Các mốc khác là giả định của web.
export const TUAN = 48, KIEM = 2, MAY = 0.05; // 5% ý tưởng dở vẫn đạt backtest nhờ may
const TRUNG = { 0: 0.005, 1: 0.02, 2: 0.045, 4: 0.10, 6: 0.11, 10: 0.13, 14: 0.15, 22: 0.15, 46: 0.15 };
export const MUC = [24, 16, 12, 8, 6, 4, 3, 2, 1]; // số ý tưởng đem thử
export const timHieu = (n) => TUAN / n - KIEM;
export const trung = (n) => TRUNG[timHieu(n)];
export const coHoi = (n) => 1 - (1 - trung(n)) ** n; // có ít nhất một ý tưởng tốt
export const hangThat = (n) => trung(n) / (trung(n) + (1 - trung(n)) * MAY); // trong những cái đạt, bao nhiêu là tốt thật
// 6653 được chọn để vài năm đầu ở mức nào cũng gần tỷ lệ chung, kẻo người học gặp một chuỗi hên hiếm có rồi tin nhầm.
export function motNam(n, s) {
  const r = rng(s * 6653 + n), p = trung(n);
  return Array.from({ length: n }, () => { const a = r(), b = r(); return a < p ? 'that' : b < MAY ? 'may' : 'truot'; });
}

// Phần 2. Một câu mơ hồ, bốn người viết ra bốn thuật toán, chạy trên cùng 1.000 phiên giá đi ngẫu nhiên.
export const GIU = 5, PHI = 0.95, SEED_GIA = 27;
export const HIEU = [
  { id: 'mot', ten: TEN_HIEU.mot, luat: (c, t) => c[t] / c[t - 1] - 1 > 0.01 },
  { id: 'hai', ten: TEN_HIEU.hai, luat: (c, t) => c[t] / c[t - 1] - 1 > 0.02 },
  { id: 'dinh', ten: TEN_HIEU.dinh, luat: (c, t) => { for (let k = 1; k <= 20; k++) if (c[t - k] >= c[t]) return false; return true; } },
  { id: 'lien', ten: TEN_HIEU.lien, luat: (c, t) => c[t] > c[t - 1] && c[t - 1] > c[t - 2] && c[t - 2] > c[t - 3] },
];
export function gia(seed, n = 1000) { const r = rng(seed), c = [1200]; for (let i = 0; i < n; i++) c.push(c[i] * (1 + 0.012 * normal(r))); return c; }
export function chayHieu(seed = SEED_GIA) {
  const c = gia(seed);
  return HIEU.map((h) => {
    let lenh = 0, diem = 0;
    for (let t = 21; t < c.length - GIU;) if (h.luat(c, t)) { lenh++; diem += c[t + GIU] - c[t] - PHI; t += GIU; } else t++;
    return { id: h.id, lenh, diem };
  });
}
