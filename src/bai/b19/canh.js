// Cảnh bài 19: giá Biển chạy dần tới ngày quỹ mua, nên vào càng muộn thì phần còn tăng càng ít. Rồi cộng 10 đợt, có đợt sai mã.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { DAY, ketQua, LUC, phanDaVao } from './mo-phong.js';

export const GIAY = [5.5, 4.5, 5.5];
export const CACH = ['som', 'baocao', 'congbo'], SO_DOT = 10;
export const GIA = Array.from({ length: 71 }, (_, i) => { const t = -25 + i / 2; return [t, phanDaVao(t) * DAY * 100]; });
export const VAO = CACH.map((l) => ({ id: l, t: LUC[l].mua, gia: phanDaVao(LUC[l].mua) * DAY * 100, con: (1 - phanDaVao(LUC[l].mua)) * DAY * 100 }));
// 10 đợt của mỗi cách, đợt sai mã rải đều trong 10 đợt.
export const DOT = CACH.map((id) => {
  const k = ketQua(id), sai = Math.round((1 - k.chac) * SO_DOT), o = Array.from({ length: SO_DOT }, () => k.dung);
  for (let i = 0; i < sai; i++) o[Math.floor(((i + 0.5) * SO_DOT) / sai)] = k.sai;
  return { id, sai, tb: k.tb, dung: k.dung, lo: k.sai, o };
});
const moc = (s, dau, dai) => Array.from({ length: SO_DOT }, (_, i) => em(doan(s, dau + i * dai, dau + i * dai + 0.4)));
export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  return { i, phien: i ? 10 : giua(-25, 10, doan(s, 0.4, 3.4)), con: i ? 1 : em(doan(s, 3.7, 4.6)), hang: CACH.map((_, j) => (i === 0 ? moc(-1, 0, 1) : i === 1 ? moc(j ? -1 : s, 0.4, 0.28) : moc(s, 0.3 + j * 1.3, 0.1))) };
}
