// Một ngày có 40 tín hiệu mua, mỗi tín hiệu giữ 10 phút rồi bán. Mô hình giả định của bài, không phải số của sách.
// Giá sau tín hiệu = phần trôi có thật (e0 điểm, đi được một nửa sau 15 giây) + nhiễu.
import { rng, normal, shuffled } from '../../core/rng.js';
import { VIEC } from './chu.js';

export const TIN_HIEU = 40, TAY_LAM = 28, PHI = 0.5, NUA = 15, GIU = 600, NHIEU = 2;
export const MAY = 2.5, TAY = 30, BUOC = 0.5, TRE_MAX = 60;
export const TROI = { mot: 1.6, hai: -0.5 };
export const SEED = 1;
export const DONG_DIEM = 100_000;

export const troi = (e0, t) => e0 * (1 - 0.5 ** (t / NUA));
// Lãi trung bình mỗi ngày theo mô hình: phần trôi còn lại sau khi tới muộn, trừ phí.
export const trungBinh = (q, tre, n) => n * (TROI[q] * 0.5 ** (tre / NUA) - PHI);

// Giá so với lúc có tín hiệu, từng nửa giây trong phút đầu, và giá lúc bán sau 10 phút.
export function ngay(seed, q) {
  const r = rng(seed * 2 + (q === 'hai' ? 1 : 0)), e0 = TROI[q], K = TRE_MAX / BUOC, sd = NHIEU / Math.sqrt(GIU);
  return Array.from({ length: TIN_HIEU }, () => {
    const duong = [0];
    let w = 0;
    for (let k = 1; k <= K; k++) { w += sd * Math.sqrt(BUOC) * normal(r); duong.push(troi(e0, k * BUOC) + w); }
    return { duong, cuoi: troi(e0, GIU) + w + sd * Math.sqrt(GIU - TRE_MAX) * normal(r) };
  });
}
// Người bấm tay bỏ sót 12 trong 40 tín hiệu.
export const tayLam = (seed) => new Set(shuffled(Array.from({ length: TIN_HIEU }, (_, i) => i), seed).slice(0, TAY_LAM));

export function chayNgay(ds, tre, lam) {
  const k = Math.round(tre / BUOC);
  const lay = ds.filter((_, i) => !lam || lam.has(i));
  const giaTre = lay.reduce((s, x) => s + x.duong[k], 0) / lay.length;
  const diem = lay.reduce((s, x) => s + x.cuoi - x.duong[k] - PHI, 0);
  return { n: lay.length, giaTre, diem, tien: diem * DONG_DIEM };
}
// Lãi lỗ từng lệnh khi máy làm đủ 40 tín hiệu.
export const tungLenh = (ds, tre) => ds.map((x) => x.cuoi - x.duong[Math.round(tre / BUOC)] - PHI);
export const duongTB = (ds) => ds[0].duong.map((_, k) => [k * BUOC, ds.reduce((s, x) => s + x.duong[k], 0) / ds.length]);

// Độ trễ nhỏ nhất (từng nửa giây) mà từ đó trở đi quy tắc Một hết lãi trong ngày này.
export function hetLai(ds) {
  let at = null;
  for (let k = TRE_MAX / BUOC; k >= 1; k--) { if (chayNgay(ds, k * BUOC).diem <= 0) at = k * BUOC; else break; }
  return at;
}

// Tám lần nhận giá liền nhau, cách nhau 2 giây, tín hiệu mua vẫn bật suốt. Hệ thống nào quên vị thế thì cứ mua tiếp.
export const VON = 100, COC = 25; // triệu đồng; cọc 20% của 1.250 điểm × 100.000 đồng
const GIA = [1250.4, 1250.6, 1250.5, 1250.9, 1250.7, 1251.0, 1251.2, 1250.8];
export function vongLap(quen) {
  let giu = 0;
  return GIA.map((gia, i) => {
    let lam = VIEC.dangGiu;
    if (quen ? (giu + 1) * COC <= VON : giu === 0) { giu++; lam = VIEC.mua; } else if (quen) lam = VIEC.tuChoi;
    return { giay: i * 2, gia, lam, giu };
  });
}
