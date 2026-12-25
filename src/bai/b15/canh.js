// Cảnh bài 15: giá bị kéo về giá trị như có lò xo. Giá trị đứng yên thì giá quay lại. Giá trị tụt thì giá đi theo, còn thuật toán vẫn so với con số cũ.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { CA, HONG, MUA, PHI, phienHong, SAU, THAT, XEM } from './mo-phong.js';

export const GIAY = [5, 5, 6], DAI = XEM + SAU;
export const LANH = CA[0].gia, YEU = CA[2].gia, TUT = phienHong(CA[2].seed); // hai công ty ở phần 2, cùng một bộ số ngẫu nhiên
// Luật của phần 3 chạy trên một đường giá: mua khi từ 76.500 trở xuống, bán khi từ 85.000 trở lên, có thể kèm cắt lỗ 10%.
export function chayLuat(gia, catLo) {
  const lenh = [];
  let giu = null;
  gia.forEach((p, t) => {
    if (!giu) { if (p <= MUA && t < gia.length - 2) giu = { t0: t, mua: p }; }
    else if (t - giu.t0 >= 2 && (p >= THAT || (catLo && p <= giu.mua * 0.9))) { lenh.push({ ...giu, t1: t, ban: p }); giu = null; }
  });
  if (giu) lenh.push({ ...giu, t1: gia.length - 1, ban: gia[gia.length - 1] });
  return { lenh, ret: lenh.reduce((a, l) => a + l.ban / l.mua - 1 - PHI, 0) };
}
export const LAN1 = chayLuat(LANH, false), CAT = chayLuat(YEU, true), GIU = chayLuat(YEU, false);
export const giaTri = (t) => giua(THAT, HONG, em(doan(t, TUT, TUT + 6))); // giá trị thật trong mô phỏng đổi ngay, hình cho trượt vài phiên để mắt theo kịp

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  const phien = i === 2 ? DAI : giua(0, DAI, doan(s, 0.4, 4)), b = CAT.lenh;
  const soi = i === 2 ? giua(b[0].t0 - 4, DAI, doan(s, 0.5, 4.6)) : i === 0 ? phien : 0; // ở bước 3 thời gian chạy lại trên đường đã vẽ
  return { i, phien, soi, that: i === 0 ? THAT : giaTri(phien), kq: em(doan(s, i === 2 ? 4.7 : 4.05, i === 2 ? 5.1 : 4.4)) };
}
