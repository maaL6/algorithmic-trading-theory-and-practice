// Tìm mức sụt sâu nhất trên ba đường, rồi hỏi: mức sụt lúc kiểm thử nói được gì về lúc chạy thật?
import { rng, normal } from '../../core/rng.js';
import { maxDrawdown } from '../../core/stats.js';

export const sut = (dinh, day) => (dinh - day) / dinh;
export const canLai = (d) => 1 / (1 - d) - 1; // phần trăm phải lãi để về lại đỉnh cũ
export const soNam = (d, lai = 0.2) => Math.log(1 / (1 - d)) / Math.log(1 + lai); // lãi kép mỗi năm

export const GIA = [100, 115, 90, 117]; // nghìn đồng, ví dụ tr. 170
export const HINH18 = [1100, 1450, 1250, 1350, 1200, 1600, 1400, 1650]; // triệu đồng, Hình 18 tr. 172
export const SACH_MDD = { Genesis: 0.1248, Moon: 0.5188, Thor: 0.2993, Polaris: 0.3552 }; // tr. 173

// Đường ba năm: 750 phiên, xu hướng 35% mỗi năm, dao động 22% mỗi năm.
export const PHIEN = 750, NAM = 250;
export function duong(seed, { n = PHIEN, mu = 0.35, sd = 0.22, dau = 100 } = {}) {
  const r = rng(seed), out = new Float64Array(n + 1);
  out[0] = dau;
  for (let t = 1; t <= n; t++) out[t] = out[t - 1] * (1 + mu / NAM + (sd / Math.sqrt(NAM)) * normal(r));
  return out;
}
// Cú sụt lớn nhất tính bằng tiền, thứ mà mắt nhìn thấy đầu tiên trên trục thường.
export function sutTien(v) {
  let p = 0, best = { tien: 0, from: 0, to: 0 };
  for (let i = 1; i < v.length; i++) { if (v[i] > v[p]) p = i; if (v[p] - v[i] > best.tien) best = { tien: v[p] - v[i], from: p, to: i }; }
  return best;
}
export { maxDrawdown };
export const HAT = 1728; // chọn sẵn để cú sụt to nhất theo tiền và theo phần trăm nằm ở hai chỗ khác nhau
export const DAI = duong(HAT);
export const LECH = 367; // trên 1.000 đường đầu tiên có bấy nhiêu đường hai cú sụt ấy khác nhau, bai.test.js đếm lại

export const BA_DUONG = {
  gia: { v: GIA, dinh: 1, day: 2 },
  thang: { v: HINH18, dinh: 1, day: 4 },
  dai: { v: DAI, ...(({ from, to }) => ({ dinh: from, day: to }))(maxDrawdown(DAI)) },
};
// Chấm chỗ người học vừa đặt. Lệch dưới 0,3 điểm phần trăm vẫn tính là đúng, vì trên màn nhỏ khó chạm trúng từng phiên.
export function cham(k, dinh, day) {
  const { v } = BA_DUONG[k], that = maxDrawdown(v).mdd;
  if (day <= dinh) return { ok: false, vi: 'nguoc' };
  const s = sut(v[dinh], v[day]);
  if (s <= 0) return { ok: false, vi: 'khong-sut', sut: s };
  if (that - s < 0.003) return { ok: true, sut: s };
  for (let i = 0; i < day; i++) if (v[i] > v[dinh]) return { ok: false, vi: 'chua-dinh', sut: s };
  for (let i = dinh; i < v.length && v[i] <= v[dinh]; i++) if (v[i] < v[day]) return { ok: false, vi: 'chua-day', sut: s };
  return { ok: false, vi: 'cho-khac', sut: s };
}
// Thả tay thì kéo về đỉnh hoặc đáy cao thấp nhất trong khoảng gan phiên quanh đó.
export function hut(v, i, dinh, gan = 8) {
  let j = i;
  for (let k = Math.max(0, i - gan); k <= Math.min(v.length - 1, i + gan); k++) if (dinh ? v[k] > v[j] : v[k] < v[j]) j = k;
  return j;
}

// Ngày mai: kiểm thử ba năm rồi chạy thật ba năm. Khỏe là vẫn lãi 24% mỗi năm, hỏng là lỗ 24% mỗi năm, dao động đều 16%.
export const KHOE = 0.24, HONG = -0.24, SD = 0.16, SO_BAN = 1000;
export const NGUONG = [1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 2.75, 3];
export const OAN_KHAC = [485, 526]; // ngưỡng 100%, năm bộ seed khác: số bàn khỏe bị tắt, bai.test.js đếm lại
const nho = new Map();
export function ngayMai(goc = 44000) {
  if (nho.has(goc)) return nho.get(goc);
  const b = SD / Math.sqrt(NAM), kt = [], tyLe = [], dung = NGUONG.map(() => []), sot = NGUONG.map(() => []);
  for (let i = 1; i <= SO_BAN; i++) {
    const r = rng(goc + i);
    const chay = (mu, moi) => { let e = 1, p = 1, x = 0; for (let t = 0; t < PHIEN; t++) { e *= 1 + mu / NAM + b * normal(r); if (e > p) p = e; const d = 1 - e / p; if (d > x) { x = d; moi?.(d, e); } } return { mdd: x, e }; };
    const m = chay(KHOE).mdd;
    kt.push(m); tyLe.push(chay(KHOE).mdd / m);
    let k = 0;
    const h = chay(HONG, (d, e) => { while (k < NGUONG.length && d >= NGUONG[k] * m) dung[k++].push(1 - e); });
    for (; k < NGUONG.length; k++) sot[k].push(1 - h.e);
  }
  const giua = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : null; };
  const kq = { giuaKiemThu: giua(kt), theo: NGUONG.map((g, i) => ({ g, oan: tyLe.filter((x) => x >= g).length, kip: dung[i].length, lo: giua([...dung[i], ...sot[i]]) })) };
  nho.set(goc, kq);
  return kq;
}
