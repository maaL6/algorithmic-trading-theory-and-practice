// Cảnh bài 18: take-profit ở gần, stop-loss ở xa. Giá đi ngẫu nhiên chạm mức gần 19 trong 20 lần, nhưng lần còn lại lấy hết.
import { buocCua, doan, em, ra } from '../../core/nhip.js';
import { rng } from '../../core/rng.js';
import { BOT, DAU, hoaVon, PHI, thangNgauNhien } from './mo-phong.js';

export const GIAY = [5, 5, 5];
const HAT = 13, NAC = 0.5; // giá đi từng nấc nửa điểm; seed cho đúng 19 lệnh thắng, 1 lệnh thua
export const LENH = Array.from({ length: DAU }, (_, j) => {
  const r = rng(HAT * 100 + j), ds = [0];
  while (ds.at(-1) < BOT.loi && ds.at(-1) > -BOT.lo) ds.push(ds.at(-1) + (r() < 0.5 ? NAC : -NAC));
  return ds;
});
export const thang = (ds) => ds.at(-1) > 0;
export const DAI = Math.max(...LENH.map((d) => d.length - 1));
export const P = thangNgauNhien(BOT.loi, BOT.lo), LIEN = P ** DAU, HOA = hoaVon(BOT.loi, BOT.lo);
export const DUOC = BOT.loi - PHI, MAT = BOT.lo + PHI; // sau phí
export const CAN = Math.round(MAT / DUOC); // số lệnh thắng bị một lệnh thua xóa
export const TRAM = { thang: Math.round(100 * P), thua: Math.round(100 * (1 - P)) };
TRAM.duoc = TRAM.thang * DUOC; TRAM.mat = TRAM.thua * MAT; TRAM.phi = 100 * PHI;

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  // Trục ngang của bước 1 là căn bậc hai của thời gian, nên lệnh ngắn và lệnh dài đều nhìn rõ. di: mỗi lệnh đã đi tới đâu trên trục đó.
  const di = LENH.map((_, j) => (i ? 1 : doan(s, 0.4 + j * 0.09, 2.5 + j * 0.09)) * Math.sqrt(DAI));
  const xong = LENH.map((ds, j) => di[j] >= Math.sqrt(ds.length - 1) - 1e-9);
  return {
    i, di, xong, thang: LENH.filter((ds, j) => xong[j] && thang(ds)).length, thua: LENH.filter((ds, j) => xong[j] && !thang(ds)).length,
    leo: i === 1 ? CAN * doan(s, 0.4, 3) : CAN, roi: i === 1 ? em(doan(s, 3.3, 4.1)) : 1,
    duoc: i === 2 ? ra(doan(s, 0.4, 1.5)) : 0, thuaTram: TRAM.thua * (i === 2 ? doan(s, 1.7, 3) : 0), thieu: i === 2 ? doan(s, 3.3, 3.8) : 0,
  };
}
