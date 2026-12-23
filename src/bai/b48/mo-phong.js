// Bảng 05, tr. 188: mười lần khớp thật bị gộp thành một dòng dữ liệu.
import { rng, normal } from '../../core/rng.js';

const GIO = ['56:134', '56:466', '56:519', '56:772', '56:983', '57:431', '57:522', '57:733', '57:738', '57:962'];
const GIA = [1081.5, 1081.6, 1082.0, 1082.5, 1082.4, 1082.3, 1081.9, 1081.9, 1081.7, 1082.0];
const KL = [19, 3, 144, 200, 38, 40, 135, 30, 201, 10];
export const BANG = GIO.map((g, i) => ({ id: `d${i}`, gio: `11:29:${g}`, t: (Number(g.slice(0, 2)) - 56) + Number(g.slice(3)) / 1000, gia: GIA[i], kl: KL[i] }));
export const LENH = 1082.5; // lệnh bán giới hạn trong phiếu
export const CUA_SO = [2, 1, 0.5, 0.25];

// Gộp theo cửa sổ w giây: giá là lần khớp cuối trong cửa sổ, khối lượng là tổng.
export function gop(w) {
  const nhom = new Map();
  for (const d of BANG) { const k = Math.ceil(d.t / w); const n = nhom.get(k) ?? { t: k * w, kl: 0 }; n.kl += d.kl; n.gia = d.gia; nhom.set(k, n); }
  return [...nhom.values()];
}
export const banKhop = (dong, g) => dong.some((d) => d.gia >= g); // lệnh bán giới hạn ở g
export const catLoBat = (dong, c) => dong.some((d) => d.gia <= c); // giá rơi tới c thì lệnh cắt lỗ bật
export const biChe = (g, c, w) => ({ ban: banKhop(BANG, g) && !banKhop(gop(w), g), cat: catLoBat(BANG, c) && !catLoBat(gop(w), c) });
export const lechTB = BANG.reduce((a, d) => a + d.kl * Math.abs(d.gia - 1082), 0) / 820; // tính theo khối lượng

// Đo trượt giá bằng lệnh của mình. Trượt thật trung bình 0,3 điểm, từng lệnh lệch nhau 0,5 điểm.
export const TRUOT = 0.3, LECH = 0.5, GIA_DINH = 0.1, SO_BAN = 20, SO_LENH = [30, 100, 1000];
export const saiSo = (n) => (1.96 * LECH) / Math.sqrt(n);
export function doTruot(n, hat = 480) {
  const r = rng(hat + n);
  return Array.from({ length: SO_BAN }, () => { let s = 0; for (let i = 0; i < n; i++) s += TRUOT + LECH * normal(r); return s / n; });
}
export const lechXa = (n) => doTruot(n).filter((x) => Math.abs(x - TRUOT) > 0.05).length;
