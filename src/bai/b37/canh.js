// Cảnh bài 37: vì sao ba năm out-of-sample đẹp mà năm sau vẫn có thể lỗ. Mười cột năm tự xếp lại theo market regime, rồi 200 năm thứ 11 hiện ra.
import { buocCua, doan, em, giua, ra } from '../../core/nhip.js';
import { cat, DAI, LAI, SO_NAM, tomTat, tuongLai } from './mo-phong.js';

export const GIAY = [4.5, 5, 6.5], CHIA = 7, BAO = cat(CHIA);
export const KIEU = ['len', 'xuong', 'ngang'];
export const NHOM_NAM = KIEU.map((k) => DAI.flatMap((x, i) => (x === k ? [i] : [])));
// Chỗ đứng của từng năm sau khi xếp theo nhóm, giữa hai nhóm chừa thêm một khoảng.
export const HO = 0.35, CHO = [];
NHOM_NAM.flat().forEach((nam, vt) => { CHO[nam] = vt + HO * KIEU.indexOf(DAI[nam]); });
let nho;
export const nam11 = () => (nho ??= (() => { const ds = tuongLai(); return { ds, tt: tomTat(ds) }; })()); // chỉ tính khi cảnh thật sự hiện ra

export function khung(t) {
  const [i, s] = buocCua(GIAY, t), xep = i ? em(doan(i > 1 ? 9 : s, 0.6, 2.6)) : 0;
  return {
    i, xep, moc: LAI.map((_, n) => (i ? 1 : ra(doan(s, 0.3 + n * 0.22, 0.8 + n * 0.22)))), cho: LAI.map((_, n) => giua(n + (n < CHIA ? 0 : 2 * HO), CHO[n], xep)), kq: i === 0 ? em(doan(s, 3, 3.5)) : i === 1 ? em(doan(s, 2.8, 3.3)) : 1,
    ngay: i === 2 ? Math.round(giua(0, SO_NAM, doan(s, 0.4, 2.2))) : 0, giay: i === 2 ? Math.round(giua(0, SO_NAM, doan(s, 3.2, 5.2))) : 0,
  };
}
