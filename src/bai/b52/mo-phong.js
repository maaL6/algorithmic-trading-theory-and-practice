// "Cỗ máy thời gian" của tr. 206: giá đã đi đủ 5 điểm rồi mới đăng tin là đã vào từ giá cũ.
// Giá trong ngày là bước ngẫu nhiên, nên không ai đoán trước được gì.
import { normal, rng } from '../../core/rng.js';

export const PHUT = 240, DAO_DONG = 0.7, BUOC = 5, GIU = 15, GIA_DAU = 1700; // điểm; người theo giữ 15 phút rồi ra
export const PHI = 0.43, DIEM = 100_000; // điểm mỗi vòng (mục tong-phi-phai-sinh-mot-vong), đồng mỗi điểm
export const SO_PHIEN = 20, SEED = 52, SO_NGUOI = 1000;
const mot = (x) => Math.round(x * 10) / 10;

function motPhien(r) {
  const gia = [GIA_DAU], tin = [];
  for (let i = 0; i < PHUT; i++) gia.push(mot(gia[i] + DAO_DONG * normal(r)));
  let moc = gia[0];
  for (let t = 1; t <= PHUT; t++) {
    const d = gia[t] - moc;
    if (Math.abs(d) < BUOC - 1e-9) continue;
    const h = Math.sign(d), ra = gia[Math.min(PHUT, t + GIU)];
    tin.push({ t, h, khoe: mot(gia[t] - BUOC * h), gia: gia[t], ra, ban: h * (ra - gia[t]) - PHI }); // ban: lãi lỗ của người theo, điểm
    moc = gia[t];
  }
  return { gia, tin };
}
export function dotTheo(seed, n = SO_PHIEN) { const r = rng(seed); return Array.from({ length: n }, () => motPhien(r)); }
export const DOT = dotTheo(SEED), TIN = DOT.flatMap((p) => p.tin);
export const PHIEN_1 = DOT[0], TIN_MAU = PHIEN_1.tin[3];
export const tong = (tin) => tin.reduce((s, x) => s + x.ban, 0);
export const SO = { nhom: TIN.length * BUOC, tin: TIN.length, ban: tong(TIN), thang: TIN.filter((x) => x.ban > 0).length };

// 1.000 người khác, mỗi người theo 20 phiên khác.
export function nhieuNguoi() {
  let lo = 0, s = 0;
  for (let i = 1; i <= SO_NGUOI; i++) { const b = tong(dotTheo(i).flatMap((p) => p.tin)); s += b; if (b < 0) lo++; }
  return { lo, tb: s / SO_NGUOI };
}
export const NGUOI = { lo: 922, tb: -33.2 }; // kết quả của nhieuNguoi(), bai.test.js tính lại

// Phút thứ t của phiên: sáng 9:00–11:30, chiều 13:00–14:30.
export const gio = (t) => { const m = (t <= 150 ? 540 : 630) + t; return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };
