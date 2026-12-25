// Cảnh bài 17: hai lệnh chờ ở hai bên mid price. Hai bên cùng khớp thì được spread trừ phí; đặt quá sát thì phí ăn hết; giá chạy một chiều thì chỉ một bên khớp.
import { buocCua, doan, em, giua, ra } from '../../core/nhip.js';
import { chayPhien, HAT, KHONG_CHAN, motVong, PHI, PHIEU, PHUT, trungBinh } from './mo-phong.js';

export const GIAY = [4.5, 4.5, 6];
export const XA = PHIEU.xa, SAT = PHIEU.sat;
let nho;
// Tính khi cần, vì trung bình 400 phiên không nên chạy lúc mở web.
export const so = () => (nho ??= { xa: trungBinh('em', XA, KHONG_CHAN), sat: trungBinh('em', SAT, KHONG_CHAN), chieu: chayPhien('chieu', XA, KHONG_CHAN, HAT.chieu, true) });

export function khung(t) {
  const [i, s] = buocCua(GIAY, t), d = i === 1 ? giua(XA, SAT, em(doan(s, 0.3, 1.2))) : XA;
  // khach: người mua và người bán lần lượt đi tới lệnh của bạn. Đặt sát thì khớp nhiều lần hơn.
  const khach = i === 2 ? [] : i === 0 ? [doan(s, 0.4, 1.2), doan(s, 1.3, 2.1)].map(ra) : Array.from({ length: 6 }, (_, j) => ra(doan(s, 1.2 + j * 0.2, 1.7 + j * 0.2)));
  const dau = i === 0 ? 2.2 : 2.9;
  return { i, d, khach, cot: em(doan(s, dau, dau + 0.4)), phi: em(doan(s, dau + 0.5, dau + 0.9)), con: 2 * d - PHI, phut: i === 2 ? PHUT * doan(s, 0.4, 4.8) : 0 };
}
export { motVong };
