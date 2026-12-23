// Bốn mươi phiên paper trading, mỗi phiên một lệnh. Đơn vị: triệu đồng trên vốn 100 triệu, nên 1 triệu là 1%.
// Lãi lỗ mỗi lệnh ~ chuẩn(mu, 1). mu = 0,13 là thuật toán còn tốt (thắng khoảng 55%), mu = 0 là không có lợi thế, mu = -0,13 là đã hỏng.
import { rng, normal } from '../../core/rng.js';

export const SO_PHIEN = 40, HEN = 20, TOT = 0.13, HONG = -0.13, SO_LOC = 20, GIU = 0.7, SUT_CU = 5;
// ngoaiMau: 125 phiên có max drawdown 5 triệu, êm hơn thường lệ (xem SUT_GIUA). giay: 40 phiên có năm lệnh thua liên tiếp ở phiên 16–20.
// loc: bộ lọc có hiệu quả sát mức trung bình của 1.000 lần dò. moi: 40 phiên đếm lại, cũng sát mức trung bình.
export const HAT = { ngoaiMau: 2686, giay: 24243, loc: 1265, moi: 3816 };

export const lenh = (mu, n, r) => Array.from({ length: n }, () => mu + normal(r));
export function duong(x) { let s = 0; return [0, ...x.map((v) => (s += v))]; }
// Max drawdown tính bằng triệu đồng, và phiên đầu tiên chạm ngưỡng.
export function sut(x, nguong = Infinity) {
  let s = 0, dinh = 0, lon = 0, cham = null;
  x.forEach((v, i) => { s += v; dinh = Math.max(dinh, s); lon = Math.max(lon, dinh - s); if (cham === null && dinh - s >= nguong) cham = i + 1; });
  return { lon, cham };
}
export const tong = (x) => x.reduce((a, b) => a + b, 0);

// Hai mươi bộ lọc vu vơ: mỗi bộ bỏ ngẫu nhiên khoảng 3 lệnh trong 10. Chọn bộ làm T phiên đầu đẹp nhất.
export function dayLoc(r, n = SO_PHIEN) { return Array.from({ length: SO_LOC }, () => Array.from({ length: n }, () => r() < GIU)); }
export function chonLoc(x, bo, T) {
  let hay = 0, best = -Infinity;
  bo.forEach((m, k) => { let s = 0; for (let i = 0; i < T; i++) if (m[i]) s += x[i]; if (s > best) { best = s; hay = k; } });
  return bo[hay];
}
export const ap = (x, m) => x.map((v, i) => (m[i] ? v : 0));

// Kiểm tra n thuật toán theo đúng tiêu chí đã chốt, ba cách làm. Cùng dãy lệnh, cùng bộ lọc, chỉ khác lúc nào thì được sửa luật.
export function chamBan(mu, { nguong, lai }, n = 1000, goc = 60000) {
  let giu = 0, loc = 0, moi = 0, tat = 0;
  for (let b = 1; b <= n; b++) {
    const r = rng(goc + b), x = lenh(mu, SO_PHIEN, r), bo = dayLoc(r), s = sut(x, nguong);
    if (s.cham !== null) tat++;
    if (s.cham === null && tong(x) >= lai) giu++;
    const T = Math.min(HEN, s.cham ?? HEN), m = chonLoc(x, bo, T), y = ap(x, m);
    if (sut(y, nguong).cham === null && tong(y) >= lai) loc++;
    const z = ap(lenh(mu, SO_PHIEN, r), m);
    if (sut(z, nguong).cham === null && tong(z) >= lai) moi++;
  }
  return { giu: giu / n, loc: loc / n, moi: moi / n, tat: tat / n };
}

// Bốn mươi phiên của người học. Đường đi chỉ phụ thuộc tiêu chí đã chốt và cách xử lý, nên tải lại trang vẫn y như cũ.
export const NGOAI_MAU = lenh(TOT, 125, rng(HAT.ngoaiMau));
export const GIAY = lenh(TOT, SO_PHIEN, rng(HAT.giay));
const BO = dayLoc(rng(HAT.loc)), MOI = lenh(TOT, SO_PHIEN, rng(HAT.moi));
// Phiên xảy ra chuyện: chạm ngưỡng, hoặc phiên 20 sau năm lệnh thua liên tiếp.
export function henCua(nguong) { const c = sut(GIAY.slice(0, HEN), nguong).cham; return { T: c ?? HEN, cham: c !== null }; }
export function locCua(T) { return chonLoc(GIAY, BO, T); }
// Kết quả cuối theo cách xử lý. x là dãy lệnh được ghi vào báo cáo, dung là phiên thuật toán dừng theo ngưỡng (nếu có).
export function ketQua({ nguong, lai }, quyet) {
  const { T, cham } = henCua(nguong), m = locCua(T);
  if (quyet === 'dung') return { x: GIAY.slice(0, T), dat: false, dung: T, dungKy: cham };
  const goc = quyet === 'giu' ? GIAY : quyet === 'loc' ? ap(GIAY, m) : ap(MOI, m);
  const c = sut(goc, nguong).cham, x = c === null ? goc : goc.slice(0, c);
  return { x, dat: c === null && tong(x) >= lai, dung: c, dungKy: true };
}

// Tỷ lệ bị dừng trong 40 phiên, theo ngưỡng: thuật toán còn tốt (dừng oan) và thuật toán đã hỏng (dừng đúng).
export function tyLeTat(mu, nguong, n = 1000, goc = 60000) {
  let k = 0;
  for (let b = 1; b <= n; b++) if (sut(lenh(mu, SO_PHIEN, rng(goc + b)), nguong).cham !== null) k++;
  return k / n;
}
// Xác suất gặp ít nhất một chuỗi k lệnh thua liên tiếp trong n lệnh, tính bằng quy hoạch động.
export function xacSuatChuoi(p, n, k) {
  let st = [1, ...Array(k - 1).fill(0)], gap = 0;
  for (let i = 0; i < n; i++) {
    const nx = Array(k).fill(0);
    st.forEach((s, j) => { nx[0] += s * p; if (j + 1 === k) gap += s * (1 - p); else nx[j + 1] += s * (1 - p); });
    st = nx;
  }
  return gap;
}
export const CHUOI = 0.33; // xacSuatChuoi(0.55, 40, 5), test tính lại

// Đoạn out-of-sample là một đoạn êm: chạy lại chính thuật toán ấy n lần 125 phiên, trung vị của max drawdown là bao nhiêu.
export function sutGiua(n = 1000, goc = 700000) {
  const s = Array.from({ length: n }, (_, i) => sut(lenh(TOT, NGOAI_MAU.length, rng(goc + i))).lon).sort((a, b) => a - b);
  return s[Math.floor(n / 2)];
}
export const SUT_GIUA = 7.2; // sutGiua(), test tính lại
// Chuỗi lệnh thua liên tiếp dài nhất trong một dãy.
export function chuoiDai(x) { let k = 0, dai = 0; for (const v of x) { k = v < 0 ? k + 1 : 0; dai = Math.max(dai, k); } return dai; }
export const thuaLien = (x) => { let k = 0; for (let i = x.length - 1; i >= 0 && x[i] < 0; i--) k++; return k; };
