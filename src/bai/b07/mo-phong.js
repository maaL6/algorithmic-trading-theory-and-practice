// Tám email và bốn luật chia việc. Chữ nằm ở chu.js.
// da: mua bán gì, bao nhiêu đã có người quyết trước khi thuật toán chạy hay chưa. sl: số cổ phiếu ghi trong email.
// dat: trong email có chữ “đặt”. re: email nói tới giá có lợi. Hai dấu hiệu này được bai.test.js soi lại trên chữ của cả hai thứ tiếng.
import { CHU_THU, TEN_LUAT } from './chu.js';

export const THU = [
  { id: 1, da: true, sl: 1_000_000, dat: false, re: true },
  { id: 2, da: false, sl: 2_000, dat: false, re: false },
  { id: 3, da: true, sl: 600_000, dat: true, re: false },
  { id: 4, da: false, sl: 500_000, dat: false, re: true },
  { id: 5, da: true, sl: 400_000, dat: true, re: false },
  { id: 6, da: false, sl: 1_000, dat: true, re: true },
  { id: 7, da: false, sl: 0, dat: false, re: true },
  { id: 8, da: true, sl: 40_000, dat: false, re: true },
].map((t) => ({ ...t, ...CHU_THU[t.id] }));
export const cho = (t) => (t.da ? 'lenh' : 'lai');

// Mỗi luật nhìn vào một dấu hiệu trong email rồi nói giao cho ai.
export const LUAT = [
  { id: 'dat', xep: (t) => (t.dat ? 'lenh' : 'lai') },
  { id: 're', xep: (t) => (t.re ? 'lai' : 'lenh') },
  { id: 'chot', xep: cho },
  { id: 'lon', xep: (t) => (t.sl >= 300_000 ? 'lenh' : 'lai') },
].map((l) => ({ ...l, ten: TEN_LUAT[l.id] }));
export const saiCua = (id) => { const l = LUAT.find((x) => x.id === id); return THU.filter((t) => l.xep(t) !== cho(t)).map((t) => t.id); };
