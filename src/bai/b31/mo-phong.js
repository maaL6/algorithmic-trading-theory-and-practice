// Một thuật toán lạ có ba tham số. Bên trong nó chỉ tung đồng xu: đổi tham số thì đồng xu rơi khác đi.
import { normal, rng, shuffled } from '../../core/rng.js';
import { mean } from '../../core/stats.js';
import { MA_THAT, XEP_LOAI } from './chu.js';

export { MA_THAT };

export const NAM = 250;                        // số phiên coi là một năm
export const TRONG = 175, KIN = 75, SAU = 250; // 70% in-sample, 30% out-of-sample (tr. 18), rồi một năm chưa xảy ra
export const TONG = TRONG + KIN + SAU;
export const DO_LECH = 0.01;                   // mỗi phiên vốn lên hoặc xuống cỡ 1%
export const SO_BO = 1000;
export const TOI_THIEU = 100;                  // phải thử ngần này bộ mới được mở phần out-of-sample
export const TRO_LY = 20;                      // trợ lý mở phần out-of-sample của ngần này bộ đứng đầu
export const TIEN = 100e6;
export const TAU = [0, 0.001, 0.002];          // alpha thật mỗi phiên, khác nhau giữa các bộ

// 10 × 10 × 10 = 1.000 bộ tham số, thử theo thứ tự xáo trộn.
const NHIN = Array.from({ length: 10 }, (_, i) => (i + 1) * 5), LECH = Array.from({ length: 10 }, (_, i) => (i + 1) / 10);
const GIO = ['9:15', '9:30', '9:45', '10:00', '10:15', '10:30', '10:45', '13:15', '13:30', '13:45'];
export const BO = shuffled(NHIN.flatMap((nhin) => LECH.flatMap((lech) => GIO.map((gio) => ({ nhin, lech, gio })))), 31);

export function thiTruong(van) {
  const r = rng(van * 3101 + 7);
  return Float64Array.from({ length: TONG }, () => DO_LECH * normal(r));
}
// Lãi từng phiên của bộ thứ j: đồng xu quyết định mua hay bán. tau > 0 thì mỗi bộ có thêm một phần alpha thật, bộ được cộng, bộ bị trừ.
export function laiPhien(gia, van, j, tau = 0) {
  const r = rng(van * 100_003 + j * 17 + 5), them = tau ? tau * normal(rng(van * 7001 + j * 29 + 3)) : 0;
  return Float64Array.from(gia, (x) => (r() < 0.5 ? x : -x) + them);
}
// Lãi quy ra một năm, cộng đơn giản: trung bình mỗi phiên nhân 250.
export function quyNam(lai, tu, den) { let s = 0; for (let t = tu; t < den; t++) s += lai[t]; return (s / (den - tu)) * NAM; }

const nho = new Map();
export function moiBo(van, tau = 0) {
  const k = `${van}/${tau}`;
  if (!nho.has(k)) {
    if (nho.size > 6) nho.clear();
    const gia = thiTruong(van);
    nho.set(k, Array.from({ length: SO_BO }, (_, j) => {
      const l = laiPhien(gia, van, j, tau);
      return { j, trong: quyNam(l, 0, TRONG), kin: quyNam(l, TRONG, TRONG + KIN), sau: quyNam(l, TRONG + KIN, TONG) };
    }));
  }
  return nho.get(k);
}
// n bộ đã thử, xếp từ lãi nhất tới lỗ nhất khi chạy in-sample.
export const xepHang = (van, n) => moiBo(van).slice(0, n).sort((a, b) => b.trong - a.trong);
// Bộ trợ lý giới thiệu: trong số các bộ đứng đầu, bộ lãi out-of-sample cao nhất.
export function boKhoe(van, n) {
  const dau = xepHang(van, n).slice(0, TRO_LY);
  const at = dau.reduce((b, x, i) => (x.kin > dau[b].kin ? i : b), 0);
  return { ...dau[at], hang: at + 1, dau };
}
// Vốn 100 cộng dồn qua từng phiên.
export function duongVon(van, j, den) {
  const l = laiPhien(thiTruong(van), van, j), out = [[0, 100]];
  let v = 100;
  for (let t = 0; t < den; t++) { v += l[t] * 100; out.push([t + 1, v]); }
  return out;
}

// Quả chuông may rủi thuần túy: độ lệch chuẩn của lãi quy năm khi chỉ có d phiên.
export const lechNam = (d) => (DO_LECH * NAM) / Math.sqrt(d);
export const O = 0.05; // bề rộng một cột
export function cot(ds) { const m = new Map(); for (const x of ds) { const k = Math.floor(x / O + 1e-9); m.set(k, (m.get(k) ?? 0) + 1); } return m; }

export function tuongQuan(a, b) {
  const ma = mean(a), mb = mean(b);
  let ab = 0, aa = 0, bb = 0;
  for (let i = 0; i < a.length; i++) { ab += (a[i] - ma) * (b[i] - mb); aa += (a[i] - ma) ** 2; bb += (b[i] - mb) ** 2; }
  return ab / Math.sqrt(aa * bb);
}
// Bảng ở tr. 108. Mốc 0,5 nằm ở cả hai hàng trong sách, ở đây xếp vào hàng trên.
export const bacTuongQuan = (r) => (r < 0.3 ? 0 : r < 0.5 ? 1 : r <= 0.8 ? 2 : 3);
export const xepLoai = (r) => XEP_LOAI[bacTuongQuan(r)];

// Trung bình qua rất nhiều lượt: bai.test.js tính lại.
// Lượt 1 gặp một bộ lãi 73% trong 300 bộ đầu: 1 − Φ(0,73 / 0,189)^300 = 1,6%, tức khoảng 2 trong 100 lượt.
export const HIEM = { lai: 0.73, moi100: 2 };
export const NHIEU_VAN = { trong300: 0.54, kin300: 0, khoe300: 0.54, loMotNam: 500, dat40: 6 };
