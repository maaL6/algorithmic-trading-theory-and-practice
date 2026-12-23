// Một tuần chạy thử thuật toán SMA bằng tiền thật. Tiền tính bằng nghìn đồng để toàn số nguyên.
import { rng } from '../../core/rng.js';
import { NGAY, NGAY_NGAN } from './chu.js';

export { NGAY, NGAY_NGAN };

export const KY_QUY = 28_985;              // 1.705 điểm × 100.000 đồng × 17%, xem mục tien-mo-mot-hop-dong
export const LOI = 3, LO = 3, PHI = 1;     // điểm. Phí, thuế, slippage gộp 1 điểm theo ví dụ ở tr. 256
export const THANG = (LOI - PHI) * 100, THUA = -(LO + PHI) * 100; // +200 và −400 nghìn đồng mỗi hợp đồng
export const VONG_NGAY = 3; // số lệnh mỗi ngày
export const NGAY_LOI = 3, NGUOC = 8;      // sáng thứ Năm hệ thống bị lỗi, giá đi ngược 8 điểm trước khi bạn dừng hệ thống
export const MIN = 20, MAX = 150, HAT = 60;

export const soHopDong = (tien) => Math.max(0, Math.floor(tien / KY_QUY));
export const matKhiLoi = (tien) => soHopDong(tien) * (NGUOC + PHI) * 100;

// Giá không có hướng, take-profit bằng stop-loss nên mỗi lệnh như tung đồng xu.
const vong = (r) => r() < 0.5;
export const tuan = (hat = HAT) => { const r = rng(hat); return NGAY.map(() => Array.from({ length: VONG_NGAY }, () => vong(r))); };

// Chạy từng ngày. nap: triệu đồng. Dừng khi số dư không còn đủ margin để mở lệnh.
export function chayTuan(nap, hat = HAT) {
  let du = nap * 1000, ket = false;
  return tuan(hat).map((ds, i) => {
    if (ket) return null;
    const ra = { i, dau: du, vong: [], tuChoi: false, loi: null };
    if (i === NGAY_LOI && soHopDong(du)) { ra.loi = { so: soHopDong(du), mat: matKhiLoi(du) }; du -= ra.loi.mat; }
    else for (const thang of ds) {
      if (!soHopDong(du)) { ra.tuChoi = ket = true; break; }
      ra.vong.push(thang); du += thang ? THANG : THUA;
    }
    ra.cuoi = du;
    return ra;
  }).filter(Boolean);
}

// Trong so tuần khác nhau, hệ thống không lỗi, bao nhiêu tuần chạy đủ 15 lệnh với số tiền này?
export const SO_TUAN = 1000;
const day = (() => {
  // Số tiền đệm tối thiểu của từng tuần: chỗ lún sâu nhất trước lần mở cuối cùng.
  const ra = [];
  for (let k = 0; k < SO_TUAN; k++) {
    const r = rng(6000 + k); let du = 0, sau = 0;
    for (let v = 0; v < NGAY.length * VONG_NGAY; v++) { sau = Math.min(sau, du); du += vong(r) ? THANG : THUA; }
    ra.push(-sau);
  }
  return ra;
})();
export const chayDu = (nap) => day.filter((x) => nap * 1000 - x >= KY_QUY).length;
export const DEM_XAU = (NGAY.length * VONG_NGAY - 1) * -THUA; // thua cả 14 lệnh đầu mà vẫn mở được lệnh 15
export const dat = (nap) => chayDu(nap) >= 0.95 * SO_TUAN && soHopDong(nap * 1000) === 1;

// 1.000 người cùng dùng một thuật toán, không ai gặp lỗi, mỗi người một chuỗi may rủi riêng.
export const SO_NGUOI = 1000;
export const nguoi = (tuanSo) => {
  let lai = 0, tong = 0;
  for (let k = 0; k < SO_NGUOI; k++) {
    const r = rng(9000 + k); let s = 0;
    for (let v = 0; v < tuanSo * NGAY.length * VONG_NGAY; v++) s += vong(r) ? THANG : THUA;
    lai += s > 0; tong += s;
  }
  return { lai, tb: tong / SO_NGUOI };
};
