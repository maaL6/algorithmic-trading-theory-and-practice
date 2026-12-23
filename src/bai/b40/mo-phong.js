// Mười hai tuần chạy tiền thật. Máy đặt lệnh giới hạn, 10 hợp đồng mỗi lệnh, nên lãi 1 điểm là 1 triệu đồng.
// Mọi con số ở đây là giả định của bài học, không lấy từ sách, trừ ý "ngưỡng dừng là một bội số của MDD" (tr. 153).
import { rng, normal } from '../../core/rng.js';
import { normCdf } from '../../core/stats.js';

export const TUAN = 12, DOI = 5; // từ tuần 5 thị trường khác đi
export const HO_SO = { tinHieu: 20, khop: 0.6, thang: 0.55, lai: 0.6, lo: 0.55, mdd: 6, dung: 9 }; // lai, lo, mdd, dung: triệu đồng
export const NGUONG_KHOP = 0.42; // hai tuần liền gộp lại
export const KIEU = { khop: { m: 0.4, p: 0.42 }, thang: { m: 0.6, p: 0.42 }, khong: { m: 0.6, p: 0.55 } };
export const CHUONG = ['tuan', 'dung', 'khop', 'quy'];
export const SEED = 1586, SO_BAN = 2000;

const poisson = (r, l) => { const e = Math.exp(-l); let k = 0, p = r(); while (p > e) { k++; p *= r(); } return k; };
const nhiThuc = (r, n, p) => { let k = 0; for (let i = 0; i < n; i++) if (r() < p) k++; return k; };

// Mỗi tuần: s tín hiệu, k lệnh khớp, lãi l (triệu đồng).
export function chayMay(seed, kieu = 'khop', T = TUAN, doi = DOI) {
  const r = rng(seed), out = [];
  for (let t = 1; t <= T; t++) {
    const { m, p } = t < doi ? KIEU.khong : KIEU[kieu];
    const s = poisson(r, HO_SO.tinHieu), k = nhiThuc(r, s, m), w = nhiThuc(r, k, p);
    out.push({ t, s, k, l: Math.round((HO_SO.lai * w - HO_SO.lo * (k - w)) * 100) / 100 });
  }
  return out;
}

export const tong = (d) => d.reduce((s, x) => s + x.l, 0);
export const sutTuDinh = (d) => { let c = 0, dinh = 0; for (const x of d) { c += x.l; dinh = Math.max(dinh, c); } return dinh - c; };
export const khopHaiTuan = (d) => { const [a, b] = d.slice(-2); return b ? (a.k + b.k) / (a.s + b.s) : null; };

// Chuông có kêu sau tuần cuối cùng của dãy d không.
export function keu(loai, d) {
  if (!d.length) return false;
  if (loai === 'tuan') return d[d.length - 1].l < 0;
  if (loai === 'dung') return sutTuDinh(d) >= HO_SO.dung;
  if (loai === 'khop') { const f = khopHaiTuan(d); return f !== null && f < NGUONG_KHOP; }
  return d[d.length - 1].t === TUAN && tong(d) < 0;
}
export const lanDau = (loai, d) => { for (let i = 1; i <= d.length; i++) if (keu(loai, d.slice(0, i))) return d[i - 1].t; return null; };

// Bốn chuông trên 2.000 bàn khác, đổi ra trên 1.000 bàn. Làm tròn số cộng dồn (chưa báo nhầm, rồi thêm báo đúng)
// thay vì làm tròn từng cột, nên mỗi dòng cộng đúng 1.000 và cột cuối không bao giờ âm.
export function thongKe(kieu) {
  const g = Object.fromEntries(CHUONG.map((c) => [c, []]));
  for (let i = 0; i < SO_BAN; i++) { const d = chayMay(1000 + i, kieu); for (const c of CHUONG) g[c].push(lanDau(c, d)); }
  const moc = kieu === 'khong' ? Infinity : DOI;
  return Object.fromEntries(CHUONG.map((c) => {
    const dung = g[c].filter((t) => t !== null && t >= moc).sort((a, b) => a - b), tren = (n) => Math.round((n / SO_BAN) * 1000);
    const soNham = g[c].filter((t) => t !== null && t < moc).length, nham = tren(soNham), daBao = tren(soNham + dung.length);
    return [c, { nham, dung: daBao - nham, tuan: dung[dung.length >> 1] ?? null, im: 1000 - daBao }];
  }));
}

// Sự cố 1: dữ liệu đứng hình khi đang giữ 10 hợp đồng. Giá dao động khoảng 1 điểm trong một phút.
export const DONG_TAY = 0.5, PHUT = { cho: 25, khoi: 6 };
export const doXau = (phut) => 1.2816 * Math.sqrt(phut); // cứ 10 lần có 1 lần giá đi ngược quá mức này
export const kiemDoXau = (phut) => normCdf(-doXau(phut) / Math.sqrt(phut));
export function suCo(chon) {
  if (chon === 'dong') return -DONG_TAY;
  const g = Math.round(Math.sqrt(PHUT[chon]) * normal(rng(8)) * 10) / 10;
  return chon === 'khoi' ? g - DONG_TAY : g;
}
// Sự cố 2: mỗi lệnh bị gửi hai lần. Sửa thì nghỉ hai trong năm ngày; để yên thì cả tuần chạy gấp đôi cỡ lệnh.
export const loiGuiDoi = (chon, l) => Math.round((chon === 'sua' ? -0.4 * l : l) * 100) / 100;

// Sổ của người học: chỉ gồm những tuần máy có chạy.
export const daChay = (d, t, nghi) => d.filter((x) => x.t <= t && !nghi.includes(x.t));

// Tiền lãi: rút ra hay để lại (tr. 154–155). r là lãi lỗ mỗi kỳ, tính theo vốn.
export const rutLai = (r) => r.reduce((s, x) => s + x, 0);
export const deLai = (r) => r.reduce((s, x) => s * (1 + x), 1) - 1;
