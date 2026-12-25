// Cảnh bài 7: tám email rơi vào hai khay theo dấu hiệu mà mỗi luật nhìn vào. Chữ “đặt” và số lượng đều lừa được, chỉ câu hỏi “đã chốt chưa” là chia đúng.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { cho, LUAT, saiCua, THU } from './mo-phong.js';

export const GIAY = [5, 4.5, 5], THEO = ['dat', 'lon', 'chot'], MOC_LON = 300_000;
const khay = (id, t) => (LUAT.find((l) => l.id === id).xep(t) === 'lenh' ? 1 : -1); // −1: khay chiến lược ở trên, 1: khay đặt lệnh ở dưới, 0: chưa chia
export const SAI = THEO.map(saiCua);

export function khung(t) {
  const [i, s] = buocCua(GIAY, t), xet = [4.2, 2.7, 3.6][i], luat = i && s < 0.4 ? i - 1 : i; // xet: giây chấm đúng sai
  return {
    i, luat, cham: s >= xet, sai: SAI[i].length,
    thu: THU.map((e, j) => {
      const [a, b] = i === 0 ? [0.5 + j * 0.4, 1 + j * 0.4] : i === 1 ? [1.1, 2.3] : [2.2, 3.3], lo = i === 0 ? a - 0.2 : i === 1 ? 0.4 : 0.5 + j * 0.18;
      return { id: e.id, sl: e.sl, dat: e.dat, da: e.da, dung: cho(e) === 'lenh' ? 1 : -1, o: giua(i ? khay(THEO[i - 1], e) : 0, khay(THEO[i], e), em(doan(s, a, b))), lo: s >= lo ? i : i - 1, nham: (s >= xet && SAI[i].includes(e.id)) || (i > 0 && s < (i === 1 ? 1.1 : 2.2) && SAI[i - 1].includes(e.id)) };
    }),
  };
}
