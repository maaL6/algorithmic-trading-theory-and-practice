// Cảnh bài 56: ba lỗi mà Python không báo. Trung bình tính sai, mạng đứt thì treo, và bot tưởng lệnh nào cũng khớp.
import { buocCua, doan, giua } from '../../core/nhip.js';
import { chayBot, GIA, MAT, N, NHIP, taiKhoan, tomTat } from './mo-phong.js';

export const GIAY = [5, 4.5, 5.5];
const GOC = chayBot('goc'), CHI_B = chayBot('b');
export const TB = GOC.tb.map((v, i) => [i + 1, v]), DUONG_GIA = GIA.map((v, i) => [i + 1, v]);
export const MUA = GOC.lenh[0][0], BAN = GOC.lenh[1][0], DUT = MAT[0], SO_LENH = GOC.lenh.length;
export const DAU = N + 1, HET1 = 30; // bước 1 vẽ tới nhịp 30, bước 2 vẽ từ nhịp 21
// Bước 3: chỉ sửa dòng B. nho là số hợp đồng bot tưởng mình giữ, that là tài khoản.
const that = taiKhoan(CHI_B.lenh);
export const THAT = that.slice(0, DUT), NHO = THAT.map((_, n) => CHI_B.lenh.filter((l) => l[0] <= n).reduce((s, l) => s + l[1], 0));
export const TU_CHOI1 = CHI_B.lenh.find((l) => !l[2])[0], LECH = CHI_B.lenh.find((l) => l[0] > TU_CHOI1)[0], KQ = tomTat(CHI_B);
export const TU3 = 60;
export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  return { i, nhip: i === 0 ? giua(1, HET1, doan(s, 0.5, 4)) : i === 1 ? giua(DAU, NHIP, doan(s, 0.3, 3.7)) : giua(TU3, DUT - 1, doan(s, 0.4, 4.4)) };
}
