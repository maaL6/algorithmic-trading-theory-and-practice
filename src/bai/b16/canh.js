// Cảnh bài 16: con đường từ giá đổ bể tới giá chào mua. Giá đi được bao xa trên đường đó thì phải chắc bấy nhiêu phần mới hòa vốn.
// Bước 2 xếp năm lần được, mỗi lần 5.000 đồng, vừa khít một lần mất 25.000.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { hoa, SACH } from './mo-phong.js';

export const GIAY = [4.5, 6, 5.5];
export const { O, D } = SACH, M = 45000; // giá mua ở câu hỏi đầu bài
export const DUOC = O - M, MAT = M - D, LAN = MAT / DUOC; // phải được mấy lần mới bù một lần mất
export const GIA = [M, 41000, 35000]; // giá ở đầu bài, giá ứng với 70% ở phần 1, giá trong ví dụ của sách
export const CAN = GIA.map((g) => hoa(g, O, D));

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  return {
    i, gia: i ? M : giua(D, M, em(doan(s, 0.7, 2.6))), con: i ? 1 : em(doan(s, 2.8, 3.4)), len: i === 1 ? em(doan(s, 0, 0.6)) : i ? 1 : 0,
    mat: i === 1 ? em(doan(s, 0.7, 1.3)) : 0, duoc: Array.from({ length: LAN }, (_, j) => (i === 1 ? em(doan(s, 1.5 + j * 0.6, 2.1 + j * 0.6)) : 0)), kq: i === 1 ? em(doan(s, 4.7, 5.1)) : 0,
    // Bước 3: mỗi mức giá là một con đường, tách từ con đường ngay phía trên rồi trượt điểm mua về chỗ của nó.
    hang: GIA.map((g, j) => (i < 2 ? { ra: j ? 0 : 1, gia: M } : { ra: j ? em(doan(s, 0.4 + (j - 1) * 2, 1 + (j - 1) * 2)) : 1, gia: j ? giua(GIA[j - 1], g, em(doan(s, 1 + (j - 1) * 2, 2 + (j - 1) * 2))) : g })),
  };
}
