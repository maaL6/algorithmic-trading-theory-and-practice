// Cảnh bài 22: hàm cũ xếp P/E từ thấp lên cao rồi đảo ngược, nên cột P/E của E bay sang làm điểm cho A.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { CA_E, hoanDoi, MA, SACH, voiE } from './mo-phong.js';

export const GIAY = [5, 4.5, 6];
export const E_CAO = CA_E[1], E_LO = CA_E[3];
export const W0 = hoanDoi(voiE(SACH.E)), W1 = hoanDoi(voiE(E_CAO)), W2 = hoanDoi(voiE(E_LO));
const hang = (pe) => Object.keys(pe).sort((a, b) => pe[a] - pe[b]);
export const HANG0 = hang(SACH), HANG2 = hang(voiE(E_LO));

// ma: mỗi mã đang ở cột nào (cot), P/E bao nhiêu (pe), cột của nó đã bay được bao xa sang mã đối diện (bay), rơi vào cột nào (toi).
export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  const e = i === 0 ? SACH.E : i === 1 ? giua(SACH.E, E_CAO, em(doan(s, 0.6, 3))) : giua(E_CAO, E_LO, em(doan(s, 0.4, 1.4)));
  const doi = i === 2 ? em(doan(s, 1.6, 2.5)) : 0, cuoi = i === 2 ? HANG2 : HANG0;
  const ma = MA.map((m) => {
    const r = cuoi.indexOf(m), tre = (cuoi.length - 1 - r) * 0.25; // mã đắt nhất bay trước
    return { m, pe: m === 'E' ? e : SACH[m], cot: giua(HANG0.indexOf(m), r, doi), toi: cuoi.length - 1 - r, bay: i === 1 ? 1 : i === 0 ? em(doan(s, 0.8 + tre, 1.9 + tre)) : em(doan(s, 2.8 + tre, 3.8 + tre)) };
  });
  return { i, ma, w: i === 1 ? hoanDoi(voiE(e)) : i === 0 ? W0 : W2, xong: i === 1 || ma.every((x) => x.bay === 1) };
}
