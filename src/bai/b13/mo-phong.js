// Ví dụ market-neutral của sách (tr. 41–42), tính bằng triệu đồng, thêm beta và margin.
import { rng, normal } from '../../core/rng.js';

export const RO = 500; // triệu đồng mua rổ cổ phiếu
export const DIEM0 = 1000; // giá hợp đồng lúc mở, tính bằng điểm
export const MOI_DIEM = 0.1; // triệu đồng mỗi điểm của một hợp đồng
export const COC = 0.2, HD = 5; // cọc 20% giá trị hợp đồng, 5 hợp đồng
export const TIEN_COC = COC * HD * DIEM0 * MOI_DIEM; // 100 triệu

// r: thị trường đổi bao nhiêu; hon: rổ hơn thị trường bao nhiêu; beta: rổ nhạy gấp mấy lần thị trường.
export const chanMua = (r, hon, beta = 1) => RO * (hon + beta * r);
export const chanBan = (r, n) => -n * DIEM0 * MOI_DIEM * r + 0;
export const tong = (r, hon, beta, n) => chanMua(r, hon, beta) + chanBan(r, n);
export const soCan = (beta, ro = RO, diem = DIEM0) => (beta * ro) / (diem * MOI_DIEM);

// Tài khoản phái sinh: tiền cọc còn lại sau khi chân bán lãi hoặc lỗ, so với mức cọc phải có ở giá mới.
export function tienCoc(r, n = HD, dat = TIEN_COC) {
  const con = dat + chanBan(r, n), can = COC * n * DIEM0 * (1 + r) * MOI_DIEM;
  return { con, can, nop: Math.max(0, can - con) };
}

// 24 tháng: thị trường lên xuống 6% mỗi tháng, phần hơn của rổ dao động 2% quanh số 0.
export const THANG = 24, BETA = 1.3;
export function haiNam(seed, n, beta = BETA) {
  const r = rng(seed), cong = [0];
  let xau = Infinity;
  for (let t = 0; t < THANG; t++) {
    const x = tong(0.06 * normal(r), 0.02 * normal(r), beta, n);
    xau = Math.min(xau, x);
    cong.push(cong[t] + x);
  }
  return { cong, xau };
}
export const SEED = 1, SO_LAN = 500;
// Tháng tệ nhất trong 24 tháng, lấy trung bình trên 500 lần chạy.
const nho = new Map();
export function thangXau(n) {
  if (!nho.has(n)) { let s = 0; for (let i = 1; i <= SO_LAN; i++) s += haiNam(i, n).xau; nho.set(n, s / SO_LAN); }
  return nho.get(n);
}
