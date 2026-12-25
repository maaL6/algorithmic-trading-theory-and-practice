// Mean reversion trên 62 phiên FPT, và phép thử "giá rẻ hay công ty đã yếu đi" trong thị trường tự dựng.
import { rng, normal } from '../../core/rng.js';
import { FPT } from '../b14/gia-fpt.js';
import CHU from './chu.js';

export const PHI = 0.0035, MUC_MUA = 75000, DINH_GIA = 85000, CUOI = FPT.length - 1;
export const THAP_LAI = Math.min(...FPT.slice(25).map((x) => x[2])); // giá thấp nhất sau khi bán, phiên 10/5
export const CAO_NHAT = Math.max(...FPT.map((x) => x[1]));

// Mua khi giá thấp nhất trong phiên chạm mức mua, bán khi giá cao nhất chạm mức bán, sớm nhất hai phiên sau.
export function luatHoiQuy(ban, mua = MUC_MUA) {
  const lenh = [];
  let giu = null;
  FPT.forEach(([mo, cao, thap], t) => {
    if (!giu) { if (thap <= mua) giu = { t0: t, mua: Math.min(mua, mo) }; }
    else if (t - giu.t0 >= 2 && cao >= ban) { lenh.push({ ...giu, t1: t, ban: Math.max(ban, mo) }); giu = null; }
  });
  if (giu) lenh.push({ ...giu, t1: CUOI, ban: FPT[CUOI][3], treo: true });
  return { lenh, ret: lenh.reduce((a, l) => a * (l.ban / l.mua) * (1 - PHI), 1) - 1 };
}
export const BUOC = 500, MUC = Array.from({ length: 57 }, (_, i) => 77000 + i * BUOC); // 77.000 tới 105.000
export const DEN_DINH = 34; // phiên 14/4, giá cao nhất kỳ này
// Ba người trong bảng tr. 48. Người định giá 115.000 mua ngay đầu phiên 24/2 rồi giữ.
export const muaGiu = (FPT[CUOI][3] / FPT[0][0]) * (1 - PHI) - 1;

// Thị trường ảo: mỗi phiên giá trôi về giá trị thật 5% quãng còn lại, cộng nhiễu 2%.
const KEO = 0.05, NHIEU = 0.02;
export const THAT = 85000, HONG = 59500, MUA = 76500; // giá trị bạn ước, giá trị sau khi hỏng (giảm 30%), mức mua rẻ hơn 10%
const buoc = (P, V, r) => P * Math.exp(KEO * Math.log(V / P) + NHIEU * normal(r));

// Một ca: đường giá tới lúc rơi xuống 72.000, thêm 60 phiên sau đó.
export const XEM = 60, SAU = 60, DAY = 72000;
function chayCa(seed, hong) {
  const r = rng(seed), P = [THAT];
  let d = -1;
  for (let t = 1; d < 0 || t <= d + SAU; t++) {
    P.push(buoc(P[t - 1], hong && t >= 80 ? HONG : THAT, r));
    if (d < 0 && t >= (hong ? 80 : XEM) && P[t] <= DAY) d = t;
  }
  return { P, d };
}
export function motCa(seed, hong) {
  const { P, d } = chayCa(seed, hong);
  return P.slice(d - XEM, d + SAU + 1).map((x) => Math.round(x / 10) * 10);
}
export const phienHong = (seed) => 80 - (chayCa(seed, true).d - XEM); // giá trị giảm ở phiên thứ mấy của đường motCa(seed, true)
// Sáu ca: ba công ty còn lành, ba công ty đã hỏng, mỗi loại lấy ba seed đầu tiên. Ba ca sau có kèm tin.
export const CA = [
  { seed: 2, hong: false }, { seed: 1, hong: true }, { seed: 3, hong: true },
  { seed: 2, hong: true, tin: CHU.tin.khach },
  { seed: 1, hong: false, tin: CHU.tin.thiTruong },
  { seed: 3, hong: false, tin: CHU.tin.quy },
].map((c) => ({ ...c, gia: motCa(c.seed, c.hong) }));
export const VON_CA = 50; // triệu đồng đã mua ở 76.500
export const CHON = ['them', 'giu', 'cat'];
export function laiCa(c, chon) {
  const nay = c.gia[XEM], sau = c.gia[XEM + SAU];
  if (chon === 'cat') return VON_CA * (nay / MUA - 1);
  return VON_CA * (sau / MUA - 1) + (chon === 'them' ? VON_CA * (sau / nay - 1) : 0);
}
// Cùng ba lựa chọn ấy trên 500 công ty mỗi loại.
let caNamTram;
export function trungBinhCa() {
  caNamTram ??= [false, true].map((hong) => {
    const ds = Array.from({ length: 500 }, (_, i) => ({ gia: motCa(i + 1, hong) }));
    return Object.fromEntries(CHON.map((k) => [k, ds.reduce((a, c) => a + laiCa(c, k), 0) / 500]));
  });
  return caNamTram;
}

// Giao cho thuật toán, 250 phiên: mua khi giá ≤ 76.500, bán khi ≥ 85.000. catLo: lỗ 10% thì bán. toiDa: số lần cắt rồi nghỉ hẳn.
export const SO_LAN = 500;
export const LUAT = [
  { id: 'khong', ten: CHU.luat.khong, catLo: false, toiDa: Infinity },
  { id: 'lai', ten: CHU.luat.lai, catLo: true, toiDa: Infinity },
  { id: 'hai', ten: CHU.luat.hai, catLo: true, toiDa: 2 },
  { id: 'nghi', ten: CHU.luat.nghi, catLo: true, toiDa: 1 },
];
function chay(seed, hong, { catLo, toiDa }) {
  const r = rng(seed);
  let P = THAT, giu = 0, t0 = 0, ret = 0, lenh = 0, cat = 0, lo = 0;
  const dong = (gia) => { const x = gia / giu - 1 - PHI; ret += x; if (x < 0) lo++; giu = 0; };
  for (let t = 1; t <= 250; t++) {
    P = buoc(P, hong && t >= 100 ? HONG : THAT, r);
    if (!giu) { if (P <= MUA && cat < toiDa && t < 248) { giu = P; t0 = t; lenh++; } }
    else if (t - t0 >= 2) { if (P >= THAT) dong(P); else if (catLo && P <= giu * 0.9) { dong(P); cat++; } }
  }
  if (giu) dong(P);
  return { ret, lenh, lo };
}
const nho = new Map();
export function namTram(id, hong) {
  const k = `${id}${hong}`;
  if (!nho.has(k)) {
    const l = LUAT.find((x) => x.id === id), ds = Array.from({ length: SO_LAN }, (_, i) => chay(i + 1, hong, l));
    nho.set(k, { ret: ds.reduce((a, x) => a + x.ret, 0) / SO_LAN, lenh: ds.reduce((a, x) => a + x.lenh, 0) / SO_LAN, lo: ds.reduce((a, x) => a + x.lo, 0) / SO_LAN });
  }
  return nho.get(k);
}
