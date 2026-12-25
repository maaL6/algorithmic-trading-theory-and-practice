// Cảnh bài 53: phần mềm và tài khoản là hai cuốn sổ. Một lệnh hụt làm hai bên lệch nhau, và không ai báo lại nên chỗ lệch cứ nằm đó.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { chayPhien, LUOT, namPhien, P } from './mo-phong.js';

export const GIAY = [6, 4.5, 6], PHIEN = 0; // phiên đầu tiên, cũng là phiên người học thấy đầu tiên trong phần thử
export const TIN = chayPhien(PHIEN, P, 'tin'), DOC = chayPhien(PHIEN, P, 'doc');
export const LECH = namPhien(P, 'tin').lech;
export const duong = (x) => [[0, 0], ...x.sau.map((v, k) => [k + 1, v])];
const taiLuot = (x, n) => (n < 1 ? 0 : x.sau[Math.min(LUOT, Math.floor(n + 1e-9)) - 1]);

// nghi: phần mềm nghĩ đang giữ mấy hợp đồng. that: tài khoản giữ thật. lenh: tờ lệnh đang bay (p tới đâu, hut là không khớp).
// hoi: câu hỏi đi sang tài khoản rồi con số đi về, từ 0 tới 2. luot: đã vẽ tới round trip thứ mấy.
export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  if (i === 0) {
    // Lượt đầu của phiên này: lệnh mua khớp, lệnh bán hụt.
    const mua = em(doan(s, 0.5, 1.7)), ban = em(doan(s, 2.5, 3.5));
    return { i, nghi: s < 0.5 ? 0 : s < 2.5 ? 1 : 0, that: mua === 1 ? 1 : 0, lenh: s < 2.3 ? { huong: 1, p: mua, hut: false } : { huong: -1, p: ban, hut: true }, hoi: 0, luot: em(doan(s, 4, 4.8)) };
  }
  if (i === 1) { const luot = giua(1, LUOT, doan(s, 0.4, 3.4)); return { i, nghi: 0, that: taiLuot(TIN, luot), lenh: null, hoi: 0, luot }; }
  const hoi = 2 * doan(s, 0.4, 1.8), luot = giua(1, LUOT, doan(s, 2.3, 5));
  return { i, nghi: hoi === 2 ? taiLuot(DOC, luot) : 0, that: taiLuot(DOC, luot), lenh: null, hoi, luot };
}
