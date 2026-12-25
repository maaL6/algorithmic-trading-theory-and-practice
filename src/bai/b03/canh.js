// Cảnh bài 3: lỗi lặp lệnh mua ở ask rồi bán ở bid, mỗi giây một vòng. Để yên thì vài phút là bay phần lớn vốn; phóng to mấy giây đầu mới thấy giới hạn cắt ở đâu.
import { buocCua, doan, em, giua, ra } from '../../core/nhip.js';
import { GIAY_HET, khoa, kichBan, matKhiKhoa, matSau, MAT_VONG, VON } from './mo-phong.js';

export const GIAY = [5, 5, 5.5], VONG = 6, tr = (x) => x / 1e6;
const KB = kichBan(7); // cùng buổi sáng với phần đặt giới hạn trong bài
export const LAP = KB.sk.filter((x) => x.loi).slice(0, VONG * 2).map((x) => [x.t - KB.hong, x.gia]); // lần lượt mua, bán, mua, bán…
export const VON_CON = [[0, tr(VON)], ...Array.from({ length: GIAY_HET }, (_, s) => [s + 0.5, tr(VON - matSau(s))])];
export const PHUT = [2, 5, 10].map((p) => ({ p, s: p * 60, con: tr(VON - matSau(p * 60)) }));
export const CAT = [{ vong: 5 }, { vong: 20 }, { lo: 0.03 }].map((c) => { const k = khoa(KB, c), mat = tr(matKhiKhoa(KB, k)); return { ...c, s: k.t - KB.hong, mat, con: tr(VON) - mat }; });
export const GAN = 30; // số giây còn thấy sau khi phóng to

export function khung(t) {
  const [i, s] = buocCua(GIAY, t), z = i === 2 ? em(doan(s, 0.3, 1.8)) : 0;
  const lap = i ? VONG : giua(0, VONG, doan(s, 0.4, 4));
  return {
    i, lap, mat: Math.floor(lap + 0.5) * tr(MAT_VONG), den: i === 0 ? 0 : i === 1 ? giua(0, GIAY_HET, doan(s, 0.4, 3.8)) : GIAY_HET, z,
    rong: Math.exp(giua(Math.log(GIAY_HET), Math.log(GAN), z)), day: giua(0, 94, z), cat: CAT.map((_, j) => (i === 2 ? ra(doan(s, 2.1 + j * 0.8, 2.8 + j * 0.8)) : 0)),
  };
}
