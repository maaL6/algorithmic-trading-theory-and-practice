// Cảnh bài 47: mỗi tín hiệu là một mieng beta chồng lên. Nhận hết thì chồng cao dần mà tiền gần như không khác. Rồi thị trường rơi, và 1.000 tài khoản.
import { buocCua, doan, em } from '../../core/nhip.js';
import { chay, gac, gacTheoLuat, LUAT, NAC, SAP, SO_SAP, TIN } from './mo-phong.js';

export const GIAY = [6, 4.5, 5], CACH = ['het', 'hep'];
export const NHAN_VAO = { het: TIN.map(() => true), hep: gacTheoLuat(...LUAT.hep) };
export const KQ = Object.fromEntries(CACH.map((c) => [c, gac(NHAN_VAO[c])]));
// Vốn sau từng tín hiệu (12 mốc), rồi qua ba phiên sập. Triệu đồng, bắt đầu từ 100.
export const VON = Object.fromEntries(CACH.map((c) => [c, [
  ...Array.from({ length: TIN.length + 1 }, (_, i) => [i, 100 * gac(NHAN_VAO[c].slice(0, i)).truoc]),
  ...Array.from({ length: SO_SAP }, (_, d) => [TIN.length + d + 1, 100 * KQ[c].truoc * (1 + KQ[c].beta * SAP) ** (d + 1)]),
]]));
export const mieng = (beta) => Math.round(beta / NAC);
export const nghin = () => Object.fromEntries(CACH.map((c) => { const { em: lai, co } = chay(...LUAT[c]); return [c, { em: lai, co }]; }));
const BAT = 0.4, MOI = 0.4;

export function khung(t) {
  const [i, s] = buocCua(GIAY, t), n = i ? TIN.length : Math.min(TIN.length, Math.max(0, Math.floor((s - BAT) / MOI)));
  // n: số tín hiệu đã xử lý xong. bay: tín hiệu đang tới đi được bao xa.
  return { i, n, bay: i || n === TIN.length || s < BAT ? 0 : em(doan(s, BAT + n * MOI, BAT + (n + 0.85) * MOI)), ngay: i === 1 ? TIN.length + SO_SAP * doan(s, 0.6, 3.6) : 0, sang: i === 2 ? em(doan(s, 0.8, 3)) : 0, hien: i === 2 ? doan(s, 0.2, 0.6) : 0 };
}
