// Bảng 01 và 02 của sách (tr. 124–125), đọc lại từng ô từ trang in phóng to và so với bản tiếng Anh: 350 ô khớp nhau.
// Ô N = 70, α = 0,2 của Bảng 02 bản Việt in 49,66 (thiếu dấu trừ), bản Anh in −49,66.
import { TEN_THUOC } from './chu.js';

export const N = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 30, 35, 40, 50, 60, 70, 80, 90, 100];
export const A = [1, 0.5, 0.4, 0.3, 0.2, 0.1, 0]; // ngưỡng α, phần trăm

// Lãi cả đoạn in-sample, phần trăm.
export const LAI = [
  [31.14, 31.80, 36.25, 39.21, 28.89, 23.35, 40.49], [56.37, 44.78, 40.92, 57.59, 53.29, 44.98, 27.81], [40.28, 30.04, 40.70, 32.61, 57.54, 62.84, 63.26],
  [61.11, 53.82, 69.78, 72.87, 92.04, 95.15, 101.91], [65.49, 60.00, 61.07, 67.03, 108.66, 108.37, 109.46], [65.87, 87.48, 91.35, 103.95, 105.67, 96.87, 106.08],
  [44.41, 73.34, 74.29, 100.07, 96.99, 78.48, 66.47], [44.38, 66.81, 97.42, 91.91, 99.71, 93.14, 88.48], [33.88, 80.73, 89.67, 83.56, 114.37, 103.67, 106.45],
  [23.05, 56.39, 86.08, 94.80, 127.62, 106.80, 77.59], [26.33, 79.93, 78.89, 89.22, 97.79, 106.73, 119.42], [28.73, 62.44, 74.08, 81.40, 94.34, 120.04, 126.37],
  [26.62, 65.72, 73.89, 83.91, 100.20, 115.15, 106.74], [23.83, 70.45, 80.64, 80.30, 79.38, 105.56, 94.19], [23.81, 64.85, 85.31, 78.46, 87.39, 103.04, 105.60],
  [15.67, 70.25, 84.69, 77.35, 89.31, 119.43, 120.79], [12.27, 48.63, 84.17, 71.70, 83.77, 128.11, 120.72], [25.69, 49.60, 59.57, 54.42, 60.35, 90.48, 70.46],
  [14.46, 48.11, 41.14, 34.14, 42.18, 60.89, 67.19], [21.73, 31.15, 25.46, 31.83, 22.40, 37.99, 32.35], [2.74, 13.87, 27.10, 8.51, 3.29, 16.87, 18.50],
  [0.94, 17.40, 2.87, 16.82, 8.12, 23.82, 47.46], [1.78, 10.61, 1.29, 9.50, 1.45, 27.76, 24.63], [6.12, 27.96, 23.99, 21.63, 17.79, 13.21, 36.59],
  [9.16, 25.68, 15.70, 22.87, 14.39, 28.82, 28.12],
];
// Max drawdown, phần trăm. Sách in số âm, ở đây lưu trị tuyệt đối.
export const SUT = [
  [14.86, 25.02, 26.00, 31.51, 31.13, 30.31, 34.20], [10.56, 18.25, 22.49, 22.94, 18.25, 20.79, 20.24], [14.40, 16.77, 20.80, 24.19, 31.17, 28.79, 25.55],
  [10.56, 13.61, 16.00, 18.03, 18.75, 20.48, 20.36], [10.56, 11.89, 13.28, 19.43, 18.86, 18.20, 19.50], [11.02, 11.96, 17.24, 16.20, 21.16, 28.80, 35.84],
  [16.18, 14.07, 14.57, 14.23, 16.08, 22.01, 26.17], [16.10, 16.10, 16.10, 12.74, 13.29, 23.04, 21.59], [15.92, 14.88, 14.88, 14.98, 14.73, 17.72, 18.86],
  [21.27, 14.25, 15.03, 12.33, 11.83, 18.58, 21.28], [16.75, 12.78, 15.02, 14.22, 16.73, 16.50, 18.74], [15.14, 10.56, 11.11, 15.18, 17.51, 19.10, 19.01],
  [16.69, 12.61, 11.35, 11.58, 13.52, 17.64, 19.11], [17.79, 10.56, 12.89, 11.49, 13.88, 16.95, 27.26], [17.43, 10.56, 10.56, 12.53, 11.81, 21.59, 29.77],
  [18.05, 10.57, 12.69, 12.45, 13.52, 17.79, 24.13], [10.58, 13.61, 10.56, 12.58, 16.58, 14.04, 16.36], [13.66, 12.88, 12.68, 11.69, 15.37, 15.68, 20.98],
  [14.63, 13.76, 15.57, 23.86, 21.67, 26.50, 21.43], [12.62, 29.78, 29.26, 27.91, 23.62, 20.80, 24.83], [14.67, 27.78, 27.35, 33.80, 29.71, 36.81, 34.31],
  [23.09, 23.50, 32.18, 36.76, 49.66, 34.92, 36.13], [18.91, 24.01, 30.59, 30.11, 35.91, 28.74, 45.10], [17.91, 25.29, 23.65, 34.18, 41.32, 30.29, 38.98],
  [14.21, 20.97, 32.35, 31.40, 39.82, 32.63, 45.89],
];

export const HANG = N.length, COT = A.length, TONG = HANG * COT; // 25 × 7 = 175
export const LUOT = HANG + COT - 1; // quét một cột rồi quét một dòng: 31
export const MO_IT_NHAT = 10;
export const so = (i, j) => i * COT + j;
export const oCua = (k) => [Math.floor(k / COT), k % COT];
const MOI = Array.from({ length: TONG }, (_, k) => k);

// Ba cách chấm điểm. Điểm cao hơn là tốt hơn.
export const THUOC = {
  lai: { ten: TEN_THUOC.lai, diem: (i, j) => LAI[i][j] },
  tyle: { ten: TEN_THUOC.tyle, diem: (i, j) => LAI[i][j] / SUT[i][j] },
  sut: { ten: TEN_THUOC.sut, diem: (i, j) => -SUT[i][j] },
};
export const diem = (t, k) => THUOC[t].diem(...oCua(k));
export const bang = (t) => LAI.map((r, i) => r.map((_, j) => THUOC[t].diem(i, j)));
export const hang = (t, k) => 1 + MOI.filter((x) => diem(t, x) > diem(t, k) + 1e-9).length;
export const totNhat = (t, ds = MOI) => ds.reduce((a, b) => (diem(t, b) > diem(t, a) ? b : a));
export const dongHang = (t) => { const v = diem(t, totNhat(t)); return MOI.filter((k) => Math.abs(diem(t, k) - v) < 1e-9); };

const trongBang = (i, j) => i >= 0 && i < HANG && j >= 0 && j < COT;
export const ke4 = (k) => { const [i, j] = oCua(k); return [[-1, 0], [1, 0], [0, -1], [0, 1]].map(([a, b]) => [i + a, j + b]).filter(([a, b]) => trongBang(a, b)).map(([a, b]) => so(a, b)); };
export const ke8 = (k) => { const [i, j] = oCua(k), o = []; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if ((a || b) && trongBang(i + a, j + b)) o.push(so(i + a, j + b)); return o; };

// Leo đồi: nhìn bốn ô kề, bước sang ô cao nhất nếu nó cao hơn chỗ đang đứng. Ô chưa mở thì tốn một lượt.
export function leoDoi(t, tu, daMo = [], luot = Infinity) {
  const mo = [...daMo], duong = [tu];
  const nhin = (k) => { if (mo.includes(k)) return true; if (mo.length >= luot) return false; mo.push(k); return true; };
  if (!nhin(tu)) return { mo, duong, het: true };
  for (let o = tu; ;) {
    for (const k of ke4(o)) if (!nhin(k)) return { mo, duong, het: true };
    const b = totNhat(t, ke4(o));
    if (diem(t, b) <= diem(t, o)) return { mo, duong, het: false };
    duong.push(o = b);
  }
}
// Cách ưu tiên của sách: giữ α = 1,0 quét mọi N, rồi giữ N vừa tìm được quét mọi α.
export function uuTien(t) {
  const cot = N.map((_, i) => so(i, 0)), i0 = oCua(totNhat(t, cot))[0], dong = A.map((_, j) => so(i0, j));
  return { mo: [...new Set([...cot, ...dong])], o: totNhat(t, dong) };
}
// Thả người leo đồi vào đủ 175 chỗ xuất phát: có bao nhiêu đỉnh con, bao nhiêu chỗ tới được ô đứng đầu.
export function thaLeo(t) {
  const den = MOI.map((k) => leoDoi(t, k).duong.at(-1)), dau = dongHang(t);
  return { dinh: new Set(den).size, toi: den.filter((k) => dau.includes(k)).length };
}

// Ba ô đem so khi nhích một bậc.
export const O_DINH = totNhat('lai'), O_SACH = so(N.indexOf(19), A.indexOf(0.2));
export const tb9 = (k) => { const o = [k, ...ke8(k)]; return o.reduce((s, x) => s + diem('lai', x), 0) / o.length; };
export const O_VUNG = MOI.filter((k) => ke8(k).length === 8).reduce((a, b) => (tb9(b) > tb9(a) ? b : a));
export const nhich = (k) => { const v = ke8(k).map((x) => diem('lai', x)); return { thap: Math.min(...v), cao: Math.max(...v) }; };
