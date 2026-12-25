// Cảnh bài 26: P/E là số ô “lãi” xếp vừa trong cột “giá”. Thiếu ô lãi thì đứng im, thiếu tin cổ phiếu thưởng thì vẫn xếp được nhưng ra số sai.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { chayThu, pe, Q } from './mo-phong.js';

export const GIAY = [4, 6, 5];
export const GOI_CAN = ['TT', 'BC', 'CT'];
export const RA = [['TT'], ['TT', 'BC'], ['TT', 'BC', 'CT']].map((g) => chayThu('re', g).trang); // dung, nham, chay
export const PE = { truoc: pe(Q.giaCu, Q.laiCu), sai: pe(Q.giaMoi, Q.laiCu), dung: pe(Q.giaMoi, Q.laiMoi) };

// cam: ba gói đã cắm vào thuật toán tới đâu. gia, lai: hai con số thuật toán đang cầm. xep: ô lãi đã xếp lên tới đâu. ra: kết luận đã hiện chưa.
export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  return {
    i, cam: [i ? 1 : em(doan(s, 0.4, 1.2)), i === 0 ? 0 : i === 1 ? em(doan(s, 0.3, 1)) : 1, i < 2 ? 0 : em(doan(s, 0.4, 1.2))],
    cot: i ? 1 : em(doan(s, 1.2, 2)), xep: i === 0 ? 0 : i === 1 ? doan(s, 1, 2.2) : 1,
    gia: i === 0 ? Q.giaCu : i === 1 ? giua(Q.giaCu, Q.giaMoi, em(doan(s, 3, 4.1))) : Q.giaMoi,
    lai: i < 2 ? Q.laiCu : giua(Q.laiCu, Q.laiMoi, em(doan(s, 1.5, 2.8))),
    ra: i === 0 ? doan(s, 2.5, 2.9) : i === 1 ? doan(s, 4.5, 4.9) : doan(s, 3.2, 3.6),
  };
}
