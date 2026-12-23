// Bot vào lệnh ngẫu nhiên trên giá đi ngẫu nhiên: mỗi lệnh có một mức take-profit và một mức stop-loss, tính bằng điểm.
import { rng } from '../../core/rng.js';

export const PHI = 0.43; // điểm mỗi round trip, khớp số ở hien-nay-1.js
export const DIEM_DONG = 100_000;
export const BOT = { loi: 1, lo: 19 }; // bot của người bán
export const SO_BOT = 1000, DAU = 20, TONG = 200;
export const NHIEU = 100_000; // số lệnh khi chấm một cặp

// Giá đi ngẫu nhiên không xu hướng thì chạm mức gần trước thường hơn, đúng theo tỷ lệ này.
export const thangNgauNhien = (loi, lo) => lo / (loi + lo);
export const kyVong = (p, loi, lo, phi = PHI) => p * loi - (1 - p) * lo - phi;
export const hoaVon = (loi, lo, phi = PHI) => (lo + phi) / (loi + lo);

// Đi thật từng nấc 0,1 điểm cho tới khi chạm một trong hai mức. Dùng trong test để kiểm công thức trên.
export function motLenh(r, loi, lo) {
  let g = 0;
  const tren = Math.round(loi * 10), duoi = -Math.round(lo * 10);
  while (g < tren && g > duoi) g += r() < 0.5 ? 1 : -1;
  return g === tren;
}

// Lệnh thắng hay thua của bot số b, từ lệnh đầu tới lệnh thứ n.
export function lenhCuaBot(b, n = TONG, p = thangNgauNhien(BOT.loi, BOT.lo)) {
  const r = rng(b * 31 + 7);
  return Array.from({ length: n }, () => r() < p);
}
let nhoBot = null;
export function tuongBot() {
  if (nhoBot) return nhoBot;
  const bot = Array.from({ length: SO_BOT }, (_, i) => {
    const t = lenhCuaBot(i + 1);
    const dau = t.slice(0, DAU).filter(Boolean).length;
    return { b: i + 1, dau, sau: lai(t.slice(DAU)) };
  });
  const dep = bot.filter((x) => x.dau === DAU);
  return (nhoBot = { bot, dep, sauLai: dep.filter((x) => x.sau > 0).length, sauTb: dep.reduce((s, x) => s + x.sau, 0) / dep.length });
}
export const lai = (thang, loi = BOT.loi, lo = BOT.lo) => thang.reduce((s, w) => s + (w ? loi : -lo) - PHI, 0);
// Lãi lỗ cộng dồn, tính bằng điểm, có cả mốc 0 trước lệnh đầu.
export const congDon = (thang) => { const o = [0]; for (const w of thang) o.push(o[o.length - 1] + (w ? BOT.loi : -BOT.lo) - PHI); return o; };

const nhoCap = new Map();
export function chamCap(loi, lo) {
  const k = `${loi}/${lo}`;
  if (!nhoCap.has(k)) {
    const r = rng(loi * 100 + lo), p = thangNgauNhien(loi, lo);
    let w = 0;
    for (let i = 0; i < NHIEU; i++) if (r() < p) w++;
    nhoCap.set(k, { thang: w / NHIEU, tb: kyVong(w / NHIEU, loi, lo) });
  }
  return nhoCap.get(k);
}

export const GIOI = 0.56; // bot có tài thật: thắng 56% khi chốt lời bằng cắt lỗ
export const CO = [1, 2, 4, 8];
export const coGioi = (t) => kyVong(GIOI, t, t);
