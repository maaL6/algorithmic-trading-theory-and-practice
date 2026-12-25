// Cảnh bài 44: đo từ đỉnh xuống đáy, mức đỉnh đi theo equity curve, rồi gỡ lại bằng số vốn đã nhỏ đi.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { BA_DUONG, canLai, GIA, HINH18, sut } from './mo-phong.js';

export const GIAY = [4.5, 6, 5.5];
const { dinh, day } = BA_DUONG.gia;
export const DINH = GIA[dinh], DAY = GIA[day], SUT_GIA = sut(DINH, DAY);
// Đỉnh cao nhất tính tới từng tháng, và lúc đó đang thấp hơn đỉnh bao nhiêu phần.
export const DINH_TOI = HINH18.map((_, i) => Math.max(...HINH18.slice(0, i + 1))), DUOI = HINH18.map((v, i) => sut(DINH_TOI[i], v));
export const MDD = Math.max(...DUOI), MDD_LUC = DUOI.indexOf(MDD);
// Ba mức mất để so: MDD vừa đo, rồi hai mức trong bảng của bài. Phần còn lại phải tự nhân lên bao nhiêu lần mới đầy lại.
export const GO = [MDD, 0.5, 0.9].map((mat) => ({ mat, con: 1 - mat, lai: canLai(mat) }));

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  if (i === 0) return { i, den: giua(0, 3, doan(s, 0.4, 2.2)), cot: em(doan(s, 2.4, 3)), roi: em(doan(s, 3, 3.6)) };
  if (i === 1) return { i, den: giua(0, HINH18.length - 1, doan(s, 0.5, 5)) };
  return { i, mat: em(doan(s, 0.5, 1.5)), go: GO.map((g, j) => em(doan(s, 1.9 + j * 0.9, 2.7 + j * 0.9))) };
}
