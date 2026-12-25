// Cảnh bài 12: ba luật nhìn cùng một đường giá mà đặt lệnh khác nhau. Năm đi ngang và năm có xu hướng cho kết quả ngược hẳn.
import { buocCua, doan, giua } from '../../core/nhip.js';
import { HE, LUAT, NAM, seedGiua, THUOC, tranDau } from './mo-phong.js';

export const GIAY = [5.5, 5, 5];
export const GIA60 = THUOC.gia.map((v, i) => [i, v]), TB60 = THUOC.tb.map((v, i) => [i, v]), LENH = LUAT.map((id) => ({ id, pos: THUOC.pos[id] }));
// Hai năm này là hai hình đầu trong phần thử: thị trường có kết quả gần mức giữa nhất, không chọn cái đẹp.
export const NAMS = ['ngang', 'xuhuong'].map((k) => {
  const t = tranDau(seedGiua(k), k);
  return { k, gia: Array.from(t.gia, (v, i) => [i, (v / t.gia[0]) * 100]), luat: LUAT.map((id) => ({ id, von: Array.from(t.kq[id].equity, (v, i) => [i, v * 100]), con: 100 * (1 + t.kq[id].ret) })) };
});
export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  return { i, phien: i === 0 ? giua(0, HE, doan(s, 0.4, 4.6)) : giua(0, NAM, doan(s, 0.4, 3.9)), N: NAMS[Math.max(0, i - 1)] };
}
