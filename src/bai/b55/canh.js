// Cảnh bài 55: cùng hai mươi con số return, chỉ đảo thứ tự. Gặp mấy năm lỗ sớm thì hết tiền. Rồi cho 100 người thêm vốn.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { DOI_DAU, motDoi, NAM, SACH, tyLeCan, vonCan, vonToiThieu, xucXac } from './mo-phong.js';

export const GIAY = [5, 5.5, 5];
export const VON = Math.round(vonToiThieu(SACH.chi, SACH.lai / 100) * 100) / 100, VON_DU = VON * 2; // 3,75 tỷ của công thức, và mức gấp đôi mà bài cho chọn
const Z = Array.from(xucXac(DOI_DAU)); // chính là kịch bản 1 ở phần thử
export const XUOI = motDoi({ ...SACH, von: VON }, Z), NGUOC = motDoi({ ...SACH, von: VON }, [...Z].reverse());
export const TB = XUOI.lai.reduce((a, b) => a + b, 0) / NAM;
let nho; // mười nghìn kịch bản, chỉ tính khi cần tới
export const hetTien = (von) => Math.round(100 * tyLeCan((nho ??= vonCan(SACH)), von)); // trên 100 người

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  if (i === 2) { const von = giua(VON, VON_DU, em(doan(s, 1.2, 4))); return { i, von, het: hetTien(von) }; }
  return { i, dao: i ? em(doan(s, 0.4, 1.7)) : 0, nam: i ? giua(0, NAM, doan(s, 1.9, 4.6)) : giua(0, NAM, doan(s, 0.4, 4.1)) };
}
