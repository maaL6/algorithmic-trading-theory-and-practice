// Thương vụ mua lại: giá chào mua O, giá đang bán M, giá khi đổ bể D, khả năng thành p.
import { rng } from '../../core/rng.js';
import { NSC } from './gia-nsc.js';
import CHU from './chu.js';

export const PHI = 0.0035, SACH = { O: 50000, D: 20000, M: 35000 };
export const hoa = (M, O = 50000, D = 20000) => (M - D) / (O - D); // phải chắc bao nhiêu thì mới hòa
export const kyVong = ({ O, M, D, p }) => p * (O / M - 1) + (1 - p) * (D / M - 1); // lãi trung bình trên mỗi đồng bỏ ra

// Sáu thương vụ giả định, tên và tình trạng ở chu.js. p là khả năng thành công do người học tự ước sau khi đọc tài liệu.
export const HO_SO = [
  { O: 50000, M: 45000, D: 20000, p: 0.75 },
  { O: 50000, M: 26000, D: 20000, p: 0.35 },
  { O: 30000, M: 29500, D: 28000, p: 0.9 },
  { O: 40000, M: 39500, D: 25000, p: 0.95 },
  { O: 60000, M: 42000, D: 30000, p: 0.6 },
  { O: 25000, M: 21000, D: 12000, p: 0.65 },
].map((h, i) => ({ ...h, ten: CHU.ten(i + 1), ke: CHU.ke[i] }));
export const VON = 50; // triệu đồng mỗi thương vụ
export const nenMua = (h) => kyVong(h) - PHI > 0;
export const laiMotLan = (h, thanh) => VON * ((thanh ? h.O : h.D) / h.M - 1 - PHI);
export const vanMay = (lan) => { const r = rng(lan); return HO_SO.map((h) => r() < h.p); };

// mua: mảng sáu giá trị đúng/sai. bot: khả năng thật thấp hơn bạn ước bao nhiêu. Tính thẳng, không cần chạy thử.
export const trungBinh = (mua, bot = 0) => HO_SO.reduce((a, h, i) => a + (mua[i] ? VON * (kyVong({ ...h, p: h.p - bot }) - PHI) : 0), 0);
export const SO_LAN = 2000;
export function tyLeLai(mua) {
  let n = 0;
  for (let s = 1; s <= SO_LAN; s++) { const v = vanMay(s); if (HO_SO.reduce((a, h, i) => a + (mua[i] ? laiMotLan(h, v[i]) : 0), 0) > 0) n++; }
  return n / SO_LAN;
}

// NSC: mua ở giá đóng cửa phiên t, tính tới giá đóng cửa phiên cuối (16/5), sau thuế phí.
export const TIN = 5, CHO_TOI = 30, CUOI = NSC.length - 1;
export const DINH = NSC.reduce((a, x, t) => (x[3] > NSC[a][3] ? t : a), 0); // phiên đóng cửa cao nhất
export const laiNSC = (t) => (NSC[CUOI][3] / NSC[t][3]) * (1 - PHI) - 1;
