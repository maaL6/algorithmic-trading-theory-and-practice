// Số liệu cho các bảng trong trận. Tất cả là mô phỏng; bai.test.js tính lại mọi khoản mất ghi trong trận từ đây.
import { DOAN } from './chu.js';

// Giá lúc có tín hiệu mua, giá khớp mua, giá bán (điểm VN30F1M).
export const LENH = [
  [1500.0, 1500.9, 1500.6], [1503.2, 1504.3, 1504.3], [1498.5, 1499.4, 1498.9], [1506.0, 1507.2, 1507.1], [1501.4, 1502.3, 1502.2],
];
export const PHI_DIEM = 0.4, LENH_TUAN = 30, HD = 5;
export const DIEM = 0.1; // triệu đồng mỗi điểm một hợp đồng

// Giá đổi trong phiên (%), số bài nhắc tới mã.
export const BAI_DANG = [
  [0.2, 40], [4.1, 55], [-0.3, 310], [0.1, 90], [3.8, 60], [-0.6, 280], [0, 70], [4.4, 65], [-0.5, 340],
];
export const NGUONG_BAI = 250, PHI_CO_PHIEU = 0.35;

export const LUOI = [1505, 1510, 1515, 1520]; // giá của bốn lệnh short mà grid đã vào
export const GIA_LUOI = 1530, GIA_CUOI = 1560;

// Luật momentum qua hai market regime: [đoạn, giá đầu, giá cuối, số lệnh thắng, triệu mỗi lệnh thắng, số lệnh thua, triệu mỗi lệnh thua]
export const HAI_DOAN = [[DOAN[0], 1350, 1520, 3, 7, 1, 3], [DOAN[1], 1500, 1530, 0, 0, 6, 3]];
export const OM = { q: 12, von: 1500, nay: 1495, cuoi: 1485, them: 1490 }; // bot market making đang giữ một chiều
export const MA_G = { gia: 20000, cu: 1000 * 5, moi: 1000 };
