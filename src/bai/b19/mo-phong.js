// Quỹ hư cấu bám chỉ số Kim Cương, dùng bộ quy tắc VNDiamond 2022 chép trong sách tr. 58.
import { normal, rng } from '../../core/rng.js';
import { mean } from '../../core/stats.js';
import { CHU_DK, CHU_LUC, CHU_MA, khoangPE, toiThieu } from './chu.js';

export const PE_BQ = 14;
// cu: mã đang trong rổ kỳ trước; moi: mã chưa có trong rổ. qua(x) đúng là đạt điều kiện.
export const DIEU_KIEN = [
  { id: 'thang', cu: 3, moi: 3 },
  { id: 'von', cu: 2000, moi: 2000 },
  { id: 'gtgd', cu: 8, moi: 10 },
  { id: 'kl', cu: 100, moi: 200 },
  { id: 'fol', cu: 80, moi: null },
  { id: 'pe', cu: 3 * PE_BQ, moi: 2 * PE_BQ, max: true },
].map((k) => ({ ...k, ...CHU_DK[k.id], chu: k.max ? khoangPE : toiThieu }));
export const MA = [
  { id: 'nui', cu: true, so: { thang: 48, von: 3200, gtgd: 8.6, kl: 120, fol: 84, pe: 30 } },
  { id: 'bien', cu: false, so: { thang: 30, von: 9000, gtgd: 45, kl: 900, fol: 98, pe: 11 } },
  { id: 'rung', cu: false, so: { thang: 40, von: 5500, gtgd: 9.1, kl: 350, fol: 99, pe: 10 } },
  { id: 'may', cu: true, so: { thang: 72, von: 1700, gtgd: 22, kl: 700, fol: 95, pe: 9 } },
  { id: 'gio', cu: false, so: { thang: 25, von: 8000, gtgd: 60, kl: 2000, fol: 97, pe: 31 } },
  { id: 'sao', cu: true, so: { thang: 80, von: 11000, gtgd: 55, kl: 1100, fol: 76, pe: 15 } },
].map((m) => ({ ...m, ...CHU_MA[m.id] }));
// Các điều kiện một mã bị trượt, theo đúng nhóm của nó.
export const truot = (m) => DIEU_KIEN.filter((k) => { const n = m.cu ? k.cu : k.moi; return n !== null && (k.max ? m.so[k.id] < 0 || m.so[k.id] > n : m.so[k.id] < n); }).map((k) => k.id);
export const dapAn = (m) => truot(m)[0] ?? 'dat';

// Quỹ 10.000 tỷ dành 5% cho mã mới. Mua 500 tỷ trên mã khớp 45 tỷ mỗi phiên đẩy giá theo luật căn bậc hai (giả định).
export const QUY = { quyMo: 10_000, tyTrong: 0.05, khop: 45 };
export const canMua = QUY.quyMo * QUY.tyTrong;
export const DAY = 0.7 * 0.02 * Math.sqrt(canMua / QUY.khop);
export const PHI = 0.0035;            // phí và thuế một vòng cổ phiếu theo sách tr. 32
export const PHI_HD = 0.43 / 1700;    // phí một vòng hợp đồng VN30, tính trên giá trị hợp đồng
export const G_MAU = 0.55;            // phần đà tăng đã vào giá ngay khi báo cáo ra
export const VON = 850e6, SO_HD = 5;  // 850 triệu bằng 5 hợp đồng ở 1.700 điểm

// Phần đà tăng đã nằm trong giá, theo số phiên tính tới ngày quỹ mua (0). g là mức ngay sau báo cáo.
export const phanDaVao = (t, g = G_MAU) => {
  const moc = [[-25, 0], [-17, 0.05 * (g / G_MAU)], [-16, g], [-11, g + (1 - g) * 0.2], [-10, g + (1 - g) * (2 / 3)], [0, 1], [10, 0.5]];
  for (let i = 1; i < moc.length; i++) if (t <= moc[i][0]) { const [a, u] = moc[i - 1], [b, v] = moc[i]; return u + ((t - a) / (b - a)) * (v - u); }
  return 0.5;
};
export const LUC = {
  som: { ...CHU_LUC.som, mua: -25, ban: 0, chac: 0.7 },
  baocao: { ...CHU_LUC.baocao, mua: -16, ban: 0, chac: 0.9 },
  congbo: { ...CHU_LUC.congbo, mua: -10, ban: 0, chac: 1 },
  cungquy: { ...CHU_LUC.cungquy, mua: 0, ban: 10, chac: 1 },
};
// Lãi lỗ theo phần trăm vốn, so với thị trường chung.
export function ketQua(luc, g = G_MAU) {
  const l = LUC[luc], gm = phanDaVao(l.mua, g), gb = phanDaVao(l.ban, g);
  const dung = DAY * (gb - gm) - PHI;
  const sai = -PHI - 0.6 * DAY * gm; // đoán sai mã: phần giá đã chạy trước mất đi 60%
  return { dung, sai, tb: l.chac * dung + (1 - l.chac) * sai, chac: l.chac };
}

// 200 kỳ mua sớm: có kỳ đoán sai mã, có kỳ cả thị trường lên hoặc xuống trong 25 phiên nắm giữ.
// Thị trường không có xu hướng, Biển có beta bằng 1. Seed 4 cho tỷ lệ kỳ lỗ sát với 100.000 kỳ (32% và 18,5%).
export const SO_KY = 200;
export function cacKy() {
  return kyGia(SO_KY, 4);
}
export function kyGia(so, seed) {
  const r = rng(seed), k = ketQua('som');
  return Array.from({ length: so }, () => {
    const goc = (r() < k.chac ? k.dung : k.sai) + 0.02 * normal(r), tt = 0.011 * Math.sqrt(25) * normal(r);
    return { tran: goc + tt, ho: goc - PHI_HD, tt };
  });
}
export const tomTat = (a) => ({ tb: mean(a), lo: a.filter((x) => x < 0).length, te: Math.min(...a) });
export const theoThiTruong = (m, ho) => ketQua('som').dung + (ho ? -PHI_HD : m);
