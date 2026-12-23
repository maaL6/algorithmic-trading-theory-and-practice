// Price momentum trên 62 phiên FPT (Hình 04) và trong thị trường tự dựng, có hoặc không có momentum.
import { rng, normal } from '../../core/rng.js';
import { FPT } from './gia-fpt.js';

export const VE = 3; // số phiên phải chờ từ lúc mua tới lúc bán được ở giá mở cửa
export const PHI = 0.0035; // thuế và phí hai chiều của cổ phiếu theo sách, tr. 32
export const CUOI = FPT.length - 1, DUNG = 22; // phiên 28/3, chỗ biểu đồ bị che
const dong = (t) => FPT[t][3], mo = (t) => FPT[t][0];
export const da = (t, N) => (t >= N ? dong(t) / dong(t - N) - 1 : null);

// Lệnh: { t0, mua, t1, ban, treo }. Mua bán ở giá mở cửa phiên sau; cổ phiếu về chiều phiên thứ hai (T+2), nên sớm nhất phiên thứ ba mới bán được ở giá mở cửa.
const gop = (lenh) => lenh.reduce((a, l) => a * (l.ban / l.mua) * (1 - PHI), 1) - 1;
export function luat(N, nguong) {
  const lenh = [];
  let giu = null;
  for (let t = N; t < CUOI; t++) {
    const m = da(t, N);
    if (!giu) { if (m > nguong) giu = { t0: t + 1, mua: mo(t + 1) }; }
    else if (t + 1 - giu.t0 >= VE && m < 0) { lenh.push({ ...giu, t1: t + 1, ban: mo(t + 1) }); giu = null; }
  }
  if (giu) lenh.push({ ...giu, t1: CUOI, ban: dong(CUOI), treo: true });
  return { lenh, ret: gop(lenh) };
}

// Chơi tay: moc là dãy phiên khớp lệnh, xen kẽ mua, bán. Còn giữ tới cuối thì tính theo giá đóng cửa phiên "den".
export function choiTay(moc, den) {
  const lenh = [];
  for (let i = 0; i < moc.length; i += 2) {
    const co = i + 1 < moc.length;
    lenh.push({ t0: moc[i], mua: mo(moc[i]), t1: co ? moc[i + 1] : den, ban: co ? mo(moc[i + 1]) : dong(den), treo: !co });
  }
  return { lenh, giu: moc.length % 2 === 1, ret: gop(lenh) };
}

export const NS = [5, 10, 15, 20], NGUONG = [0.03, 0.05, 0.08];

// Thị trường ảo: hôm nay tăng 1% thì hôm sau trung bình tăng thêm "theo" %. Giữ cổ phiếu khi giá cao hơn 10 phiên trước.
export const THEO = [-0.2, -0.15, -0.1, -0.05, 0, 0.05, 0.1, 0.15, 0.2], SO_LAN = 120, MUOI_NAM = 2500;
export function thiTruongAo(seed, theo) {
  const r = rng(seed), P = [1], von = [1];
  let x = 0, giu = 0, vong = 0;
  for (let t = 1; t <= MUOI_NAM; t++) {
    x = theo * x + 0.015 * normal(r);
    P.push(P[t - 1] * (1 + x));
    let v = von[t - 1] * (1 + giu * x);
    const moi = t >= 10 && P[t] > P[t - 10] ? 1 : 0;
    if (moi !== giu) { v *= 1 - PHI / 2; vong += 0.5; giu = moi; }
    von.push(v);
  }
  return { von, nam: von[MUOI_NAM] ** (1 / 10) - 1, vong: vong / 10 };
}
const nho = new Map();
export function phongThu(theo) {
  if (!nho.has(theo)) {
    const ds = Array.from({ length: SO_LAN }, (_, i) => thiTruongAo(i + 1, theo));
    const nam = ds.map((d) => d.nam), tb = nam.reduce((a, b) => a + b, 0) / SO_LAN;
    // Lần chạy vẽ ra là lần có lãi mỗi năm sát mức trung bình nhất.
    const giua = ds.reduce((a, d) => (Math.abs(d.nam - tb) < Math.abs(a.nam - tb) ? d : a));
    nho.set(theo, { tb, lai: nam.filter((x) => x > 0).length, vong: ds.reduce((a, d) => a + d.vong, 0) / SO_LAN, von: giua.von });
  }
  return nho.get(theo);
}
