import { MUC } from './chu.js';

// Đường trong Hình 27 (tr. 232), đọc lại từ trang sách: mỗi phút một số, đơn vị 100 triệu đồng.
// Phút 0 là 9:00, phút 150 là 11:30 rồi nhảy sang 13:00, phút 240 là 14:30. Sai số đọc hình chừng 200 triệu.
const HINH_27 = [
  0, 1, 41, 1, 5, 28, 44, 41, 39, 46, 44, 6, 3, 20, 17, 14, 15, 18, 17, 18, 23, -4, -5, -4, -6, -7, -11, -13, 2, -24,
  -2, -28, -26, -30, 10, 12, 13, 7, 7, -30, -29, -42, -46, -42, -40, -23, -32, -31, -37, 61, 67, 71, 66, 32, 51, 25, 19, 34, 49, 66,
  84, 53, 47, 18, 10, 17, 15, -12, -17, -4, -21, -7, -7, 15, -3, -4, -6, -4, -6, -9, -7, -1, -8, -28, -20, -12, -13, 6, 6, 4,
  2, 3, -9, -16, -25, -33, -43, -48, -41, -45, -45, -54, -41, -59, -77, -71, -53, -75, -129, -114, -112, -110, -102, -100, -85, -79, -84, -81, -60, -62,
  -66, -64, -71, -87, -90, -91, -103, -106, -118, -117, -103, -105, -98, -90, -82, -63, -66, -65, -64, -68, -76, -78, -79, -86, -90, -79, -83, -82, -86, -107,
  -124, -126, -122, -123, -121, -124, -127, -128, -110, -111, -19, -10, -24, -16, 45, 35, 61, 48, 47, 37, 39, 38, 37, 25, 29, 22, 17, 18, 23, 20,
  26, 10, 8, 2, 3, -5, -5, -12, -26, -22, -30, -26, -7, -11, -11, -14, -26, -10, -15, -18, -20, -2, 2, 37, 25, 12, 10, 30, -26, -37,
  -43, -49, -98, -107, -114, -127, -104, -86, -32, -35, -41, -40, -52, -59, -74, -77, -80, -86, -103, -133, -138, -140, -152, -156, -159, -174, -183, -179, -205, -213,
  -201,
];
export const DUONG = HINH_27.map((v, i) => [i, v / 10]); // tỷ đồng
export const ROI = 108; // 10:48, đáy của cú rơi buổi sáng
export const CUOI = 240;
export const gio = (m) => { const t = m <= 150 ? 540 + m : 780 + m - 150; return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
export const DINH = DUONG.slice(0, ROI).reduce((a, b) => (b[1] > a[1] ? b : a));
export const HOI = DUONG.slice(ROI).reduce((a, b) => (b[1] > a[1] ? b : a)); // chỗ cao nhất sau cú rơi

// Hai bảng ngưỡng ở tr. 233
export { MUC };
export const NGUONG_TY = [50, 100, 200, 500, 1000];
export const NGUONG_PT = [0.002, 0.004, 0.008, 0.02, 0.04];
const bac = (x, n) => { const i = n.findIndex((g) => Math.abs(x) < g); return i < 0 ? n.length : i; };
export const mucTy = (x) => bac(x, NGUONG_TY);
export const mucPt = (x) => bac(x, NGUONG_PT);
export const MAU_SO = NGUONG_TY.map((t, i) => t / NGUONG_PT[i]); // cả năm dòng cùng ra một mẫu số

// Cuối một phiên khác, mô phỏng. Đơn vị tỷ đồng, trừ phần hợp đồng.
export const BAN_TIN = 1050, THOA_THUAN = 800, KHOP = BAN_TIN - THOA_THUAN;
export const DIEM = 1250, HOP_DONG = -3400;
export const quyDoi = (ty, diem) => (ty * 1e9) / (diem * 100_000);
export const TONG = quyDoi(KHOP, DIEM) + HOP_DONG;
export const SAN = [8000, 15000, 25000, 40000];
