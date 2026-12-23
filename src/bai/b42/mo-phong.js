// Định mua 10.000 cổ phiếu ở 60.000 đồng. Ngày giá lên lấy đúng ví dụ VIC của sách (tr. 162–163);
// hai nấc giá cuối, ngày giá xuống và các ngày ngẫu nhiên là giả định thêm của bài học.
import { rng, normal } from '../../core/rng.js';
import { shortfall } from '../../sim/shortfall.js';

export const MUON = 10_000, PD = 60_000, PHI = 200, BUOC = 100;
// Người bán đang chờ: số cổ phiếu, và giá cao hơn giá đang thấy bao nhiêu. Bốn nấc đầu là bốn lệnh khớp của sách.
export const NAC = [[3000, 100], [2000, 200], [2000, 300], [1000, 400], [1000, 500], [1000, 600]];
export const CACH = ['ngay', 'cho', 'thieu', 'du'];
export const PHAN = ['delay', 'trading', 'opportunity', 'fee'];
// p5: giá lúc 9:20, cuoi: giá cuối phiên, day: giá thấp nhất sau 9:15.
export const NGAY = { len: { p5: 60_100, cuoi: 60_800, day: 60_000 }, xuong: { p5: 59_900, cuoi: 59_200, day: 59_100 } };

const quet = (gia, toiDa) => NAC.filter(([, them]) => them <= toiDa).map(([qty, them]) => ({ qty, price: gia + them }));
export function datLenh(cach, n) {
  if (cach === 'ngay') return { arrive: PD, fills: quet(PD, Infinity) };
  if (cach === 'cho') return { arrive: PD, fills: n.day < PD ? [{ qty: MUON, price: PD }] : [] }; // giá xuống dưới 60.000 thì lệnh chờ mới chắc chắn khớp
  return { arrive: n.p5, fills: quet(n.p5, cach === 'thieu' ? 400 : Infinity) };
}
export function haoPhi(cach, n, phi = PHI) {
  const { arrive, fills } = datLenh(cach, n);
  const r = shortfall({ want: MUON, decide: PD, arrive, fills, last: n.cuoi, feePerShare: phi });
  const kl = fills.reduce((s, f) => s + f.qty, 0), tien = fills.reduce((s, f) => s + f.qty * f.price, 0), giay = MUON * (n.cuoi - PD);
  return { ...r, arrive, fills, kl, tien, giay, that: kl * n.cuoi - tien - kl * phi };
}
export const thuPham = (r) => PHAN.reduce((a, b) => (r[b] > r[a] ? b : a));

// Ngày ngẫu nhiên: 225 phút khớp liên tục, giá dao động khoảng 900 đồng một ngày (1,5%).
export const PHUT = 225, DAO_DONG = 900, SO_NGAY = 2000;
export const TIN_HIEU = { khong: { som: 0, ca: 0 }, nhich: { som: 600 * (5 / PHUT), ca: 600 }, chay: { som: 500, ca: 600 } };
export function ngayNgauNhien(seed, kieu) {
  const r = rng(seed), { som, ca } = TIN_HIEU[kieu], buoc = DAO_DONG / Math.sqrt(PHUT);
  let P = PD, day = PD, p5 = PD;
  for (let t = 1; t <= PHUT; t++) {
    P += (t <= 5 ? som / 5 : (ca - som) / (PHUT - 5)) + buoc * normal(r);
    const g = Math.round(P / BUOC) * BUOC;
    day = Math.min(day, g);
    if (t === 5) p5 = g;
  }
  return { p5, day, cuoi: Math.round(P / BUOC) * BUOC };
}
export function nhieuNgay(kieu) {
  const g = Object.fromEntries(CACH.map((c) => [c, []]));
  let khop = 0, lo = 0; // lo: giá cuối phiên hơn 60.000 bao nhiêu trong những ngày lệnh chờ không khớp
  for (let i = 0; i < SO_NGAY; i++) {
    const n = ngayNgauNhien(700 + i, kieu);
    if (n.day < PD) khop++; else lo += n.cuoi - PD;
    for (const c of CACH) g[c].push(haoPhi(c, n).total);
  }
  return { khop: khop / SO_NGAY, lo: Math.round(lo / (SO_NGAY - khop) / 10) * 10, ...Object.fromEntries(CACH.map((c) => {
    const a = g[c].sort((x, y) => x - y);
    return [c, { tb: a.reduce((s, x) => s + x, 0) / SO_NGAY, thap: a[SO_NGAY * 0.05], cao: a[SO_NGAY * 0.95 - 1] }];
  })) };
}
