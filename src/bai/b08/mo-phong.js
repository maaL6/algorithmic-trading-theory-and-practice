import { TEN } from './chu.js';
// Mô hình giá giản lược, KHÔNG có trong sách. Giá đắt lên theo căn bậc hai của tỷ lệ "lệnh của mình ÷ lượng khớp của người khác".
export const GIA = 80_000, CAN = 5_000_000, KHOP = 2_500_000, DAO_DONG = 0.02;
const Y = 1, DE_LAI = 0.1;
export const VANG_TU = 6, VANG = 0.5; // từ phiên 6 thị trường chỉ còn khớp một nửa
export const TROI = 0.003;

// Mỗi cách trả về số cổ phiếu mua trong phiên: con lại, lượng khớp của người khác trong phiên đó.
export const CACH = {
  gap: { ten: TEN.gap, mua: (con, v) => Math.min(con, v) },
  pov: { ten: TEN.pov, mua: (con, v) => Math.min(con, 0.1 * v) },
  twap: { ten: TEN.twap, mua: (con) => Math.min(con, 250_000) },
};

export function mua(cach, { doi = null, vang = true, troi = 0, toi = 400 } = {}) {
  let gia = GIA, con = CAN, tien = 0, phien = 0, dinh = 0;
  const da = [[0, 0]], ty = [], khop = [], tra = [0]; // khop: giá khớp trung bình từng phiên. tra: tiền trả thêm cộng dồn
  while (con > 0.5 && phien < toi) {
    phien++;
    const v = vang && phien >= VANG_TU ? KHOP * VANG : KHOP;
    const f = typeof cach === 'function' ? cach : CACH[doi && phien >= VANG_TU ? doi : cach].mua;
    const q = f(con, v), k = q / v;
    khop.push(gia * (1 + Y * DAO_DONG * Math.sqrt(k)));
    tien += q * khop[phien - 1];
    gia *= (1 + DE_LAI * DAO_DONG * k) * (1 + troi);
    con -= q; dinh = Math.max(dinh, k);
    tra.push(tien - (CAN - con) * GIA);
    da.push([phien, (CAN - con) / 1e6]); ty.push([phien, k * 100]);
  }
  return { phien, them: tien - (CAN - con) * GIA, tb: tien / (CAN - con), dinh, da, ty, khop, tra, xong: con <= 0.5 };
}
// Chia đều trong n phiên, thị trường khớp như dự kiến, giá nền trôi đều mỗi phiên.
export const chiaDeu = (n, troi) => mua((con) => Math.min(con, CAN / n), { vang: false, troi }).them;
export const HAN = { yen: 5e9, len: 10e9 };
export const datHan = (n) => chiaDeu(n, 0) <= HAN.yen && chiaDeu(n, TROI) <= HAN.len;
