// Cảnh bài 34: leo đồi chỉ nhìn bốn ô kề nên dễ dừng ở một đỉnh thấp hơn. Số liệu là Bảng 01 của sách, chấm bằng lãi.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { A, diem, ke4, LAI, leoDoi, N, O_DINH, oCua, so, thaLeo, TONG } from './mo-phong.js';

export const GIAY = [5.5, 4, 5];
const phang = LAI.flat(), THAP = Math.min(...phang), CAO = Math.max(...phang);
export const sang = (k) => (diem('lai', k) - THAP) / (CAO - THAP); // 0 là ô thấp nhất bảng, 1 là ô cao nhất
export const LEO = leoDoi('lai', so(N.indexOf(21), A.indexOf(0.3))); // cùng chỗ xuất phát với bảng bốn cách tìm trong phần thử
export const DUNG = LEO.duong[LEO.duong.length - 1];
// Mỗi chặng: đứng ở một ô, mở các ô kề chưa mở, rồi bước sang ô cao nhất.
const mo = new Set([LEO.duong[0]]);
export const CHANG = LEO.duong.map((k) => { const moi = ke4(k).filter((x) => !mo.has(x)); moi.forEach((x) => mo.add(x)); return { k, moi }; });
const NHIP = 1.05;

// Thả một người leo vào từng ô trong 175 ô.
export const DOAN_LEO = Array.from({ length: TONG }, (_, k) => leoDoi('lai', k).duong), DAI_NHAT = Math.max(...DOAN_LEO.map((d) => d.length - 1));
export const THA = thaLeo('lai');
export const DEN = DOAN_LEO.reduce((m, d) => m.set(d[d.length - 1], (m.get(d[d.length - 1]) ?? 0) + 1), new Map()); // đỉnh nào, bao nhiêu người dừng

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  if (i === 0) {
    const hien = new Set([LEO.duong[0]]);
    CHANG.forEach((c, j) => c.moi.forEach((x, n) => { if (s >= 0.5 + j * NHIP + n * 0.12) hien.add(x); }));
    let [a, b] = oCua(LEO.duong[0]);
    LEO.duong.slice(1).forEach((k, j) => { const p = em(doan(s, 1 + j * NHIP, 1.5 + j * NHIP)), [c, d] = oCua(k); a = giua(a, c, p); b = giua(b, d, p); });
    return { i, hien: [...hien], nguoi: [a, b], chang: LEO.duong.findLastIndex((_, j) => j === 0 || s >= 1.5 + (j - 1) * NHIP), dung: s >= 0.9 + (LEO.duong.length - 1) * NHIP };
  }
  return { i, quet: i === 1 ? Math.round(giua(0, N.length, doan(s, 0.4, 2.8))) : N.length, thay: i === 2 || s >= 3 ? O_DINH : null, di: i === 2 ? doan(s, 0.6, 3.9) ** 1.5 * DAI_NHAT : 0, kq: i === 2 ? em(doan(s, 3.9, 4.3)) : 0 };
}
// Người thả ở ô k đang ở đâu sau khi đi được n bước (n có thể lẻ).
export function viTri(k, n) {
  const d = DOAN_LEO[k], j = Math.min(d.length - 1, Math.floor(n)), [a, b] = oCua(d[j]);
  if (j === d.length - 1) return [a, b];
  const [c, e] = oCua(d[j + 1]), p = em(n - j);
  return [giua(a, c, p), giua(b, e, p)];
}
export const daToi = (dinh, n) => DOAN_LEO.filter((d) => d[d.length - 1] === dinh && d.length - 1 <= n).length; // bao nhiêu người đã tới đỉnh này
