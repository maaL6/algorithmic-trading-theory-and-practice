// Cảnh bài 41: cùng 60 nghìn cổ phiếu, dồn một chỗ thì tự đẩy giá lên, chia theo chỗ đông thì ít đẩy. Rồi một ngày may mắn so với 1.000 ngày.
import { buocCua, doan, em, giua, ra } from '../../core/nhip.js';
import { CACH, cham, GIA, LENH, N, ngay, nhieuNgay, SEED, THUONG } from './mo-phong.js';

export const GIAY = [4, 5, 6];
// Hai bước đầu dùng một ngày thường: giá đứng yên ở 20.000, người khác khớp đúng lượng thường ngày. Phần giá tăng thêm hoàn toàn do lệnh của bạn.
const YEN = { gia: Array(N).fill(GIA), kl: THUONG }, DAU = cham(YEN, CACH.dau), KL = cham(YEN, CACH.kl);
export const DAY_GIA = { dau: DAU.khop.map((f) => (f ? f - GIA : 0)), kl: KL.khop.map((f) => f - GIA) };
export const CHIEM = { dau: LENH / (LENH + THUONG[0]), kl: CACH.kl[0] / (CACH.kl[0] + THUONG[0]) };
export const THU_TU = ['dau', 'deu', 'kl', 'cuoi'];
let nho;
export const nhieu = () => (nho ??= nhieuNgay(CACH));
export const motNgay = Object.fromEntries(THU_TU.map((c) => [c, cham(ngay(SEED), CACH[c]).soV]));

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  if (i === 2) { const p = em(doan(s, 2.2, 3.6)); return { i, hien: ra(doan(s, 0.3, 0.9)), p, dong: THU_TU.map((c) => { const n = nhieu()[c]; return { c, cham: giua(motNgay[c], n.tb, p), a: giua(motNgay[c], n.dep, p), b: giua(motNgay[c], n.xau, p) }; }) }; }
  // nhac: lệnh còn treo phía trên cột. tach: năm miếng đã rời nhau bao xa.
  const nhac = i ? em(doan(s, 0.2, 0.9)) * (1 - em(doan(s, 2.1, 2.8))) : 1 - em(doan(s, 0.9, 1.8)), tach = i ? em(doan(s, 0.9, 2)) : 0;
  const day = i ? DAY_GIA.kl.map((v, j) => (s < 2 ? (j ? 0 : DAY_GIA.dau[0] * (1 - em(doan(s, 0.2, 0.9)))) : v * em(doan(s, 2.6, 3.6)))) : DAY_GIA.dau.map((v) => v * em(doan(s, 1.6, 2.6)));
  return { i, nhac, tach, day };
}
