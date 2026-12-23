// Bốn nguồn dữ liệu đua nhau từng tin. Các con số dưới đây là giả định, chọn cho số lần về nhất giống Hình 07 (tr. 104).
import { rng } from '../../core/rng.js';
import { LUAT as CHU } from './chu.js';

// Độ trễ (mili giây) = nen + phần ngẫu nhiên trung bình `rung`; có lúc khựng thêm 2 tới 5 giây; có lúc mất hẳn.
export const NGUON = {
  X0: { nen: 119, rung: 60, khung: 0.02, mat: 0.002 },
  X1: { nen: 100, rung: 60, khung: 0.08, mat: 0.03 },
  X2: { nen: 114, rung: 60, khung: 0.01, mat: 0.002 },
  X3: { nen: 148, rung: 120, khung: 0, mat: 0 },
};
export const MA = Object.keys(NGUON);
export const SO_TIN = 3441;
export const HAN = [130, 250, 1000, 6000]; // tin tới sau chừng này mili giây thì thuật toán hết dùng được
export const HAT_NGAY = 4, HAT_CHUOI = 65, NGAY = 20, TIN_NGAY = 300;
export const CAN = 250; // thuật toán trong bài cần tin trong 250 mili giây

export function motNgay(seed, them = {}, n = SO_TIN) {
  const r = rng(seed), tin = [];
  for (let i = 0; i < n; i++) tin.push(MA.map((k) => {
    const N = NGUON[k], mat = r() < N.mat, d = N.nen + (them[k] ?? 0) - N.rung * Math.log(1 - r());
    const khung = r() < N.khung ? 2000 + 3000 * r() : 0;
    return mat ? Infinity : d + khung;
  }));
  return tin;
}
// Ai về nhất ở một tin (chỉ số trong MA), -1 nếu cả bốn cùng mất.
export function nhat(t) { let b = -1; t.forEach((d, i) => { if (d < (b < 0 ? Infinity : t[b])) b = i; }); return b; }
export function demNhat(tin) { const w = [0, 0, 0, 0]; for (const t of tin) { const b = nhat(t); if (b >= 0) w[b]++; } return w; }
export const kip = (tin, i, han) => tin.reduce((s, t) => s + (t[i] <= han), 0) / tin.length;
export const kipBon = (tin, han) => tin.reduce((s, t) => s + (Math.min(...t) <= han), 0) / tin.length;
export function soDo(tin, i) {
  const toi = tin.map((t) => t[i]).filter(Number.isFinite).sort((a, b) => a - b);
  return { tb: toi.reduce((s, x) => s + x, 0) / toi.length, p99: toi[Math.floor(0.99 * toi.length)], mat: 1 - toi.length / tin.length };
}

// Nhiều ngày liền: mỗi nguồn có thể rơi vào đợt nghẽn, chậm thêm 80 tới 200 mili giây, kéo dài vài ngày.
export const NGHEN = { vao: 0.1, ra: 0.35 };
export function chuoiNgay(seed, han, n = TIN_NGAY, soNgay = NGAY) {
  const r = rng(seed * 31 + 7), nay = { X0: 0, X1: 0, X2: 0, X3: 0 }, ngay = [];
  for (let d = 0; d <= soNgay; d++) {
    if (d) for (const k of MA) { if (nay[k]) { if (r() < NGHEN.ra) nay[k] = 0; } else if (r() < NGHEN.vao) nay[k] = 80 + Math.round(120 * r()); }
    const tin = motNgay(seed * 1000 + d, nay, n);
    ngay.push({ nghen: { ...nay }, w: demNhat(tin), k: MA.map((_, i) => kip(tin, i, han)), bon: kipBon(tin, han) });
  }
  return ngay;
}
const max = (a) => a.indexOf(Math.max(...a));
// Mỗi cách chọn nguồn cho ngày mai bằng số liệu của hôm nay. -1 là dùng cả bốn.
export const LUAT = {
  x1: { ...CHU.x1, chon: () => 1 },
  thang: { ...CHU.thang, chon: (h) => max(h.w) },
  kip: { ...CHU.kip, chon: (h) => max(h.k) },
  bon: { ...CHU.bon, chon: () => -1 },
};
export function chayLuat(ngay, luat) {
  const o = [];
  for (let d = 1; d < ngay.length; d++) { const i = LUAT[luat].chon(ngay[d - 1]); o.push({ i, kip: i < 0 ? ngay[d].bon : ngay[d].k[i] }); }
  return { o, tb: o.reduce((s, x) => s + x.kip, 0) / o.length };
}
export const doiNguon = (o) => o.filter((x, d) => d && x.i !== o[d - 1].i).length;
// Trung bình của 200 lần chạy với 200 seed khác nhau (bai.test.js tính lại).
export const TB200 = { x1: 0.684, thang: 0.76, kip: 0.796, bon: 0.984 };
export const HON200 = 173; // trong 200 lần ấy, số lần cách lấy nguồn vừa thắng hơn giữ mãi X1
