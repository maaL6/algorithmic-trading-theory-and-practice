// Số liệu của các bảng trong trận boss chương IV. bai.test.js tính lại mọi con số mà lời giải nhắc tới.
import { CHANG, NGAY, NGUOI } from './chu.js';

export const HO_SO = [
  { ten: NGUOI[0], bo: 800, thu: 0.61, mo: 0, rieng: null },
  { ten: NGUOI[1], bo: 4, thu: 0.19, mo: 1, rieng: 0.16 },
  { ten: NGUOI[2], bo: 300, thu: 0.48, mo: 25, rieng: 0.45 },
];
// Thuật toán mua ở giá thấp nhất của một phút, bán ở giá cao nhất của một phút khác. sauMua, sauBan: giá mở cửa của phút kế tiếp.
export const VONG = [
  { mua: 1401.2, sauMua: 1402.1, ban: 1404.0, sauBan: 1403.2 },
  { mua: 1398.5, sauMua: 1399.6, ban: 1400.9, sauBan: 1400.0 },
  { mua: 1403.0, sauMua: 1403.8, ban: 1405.1, sauBan: 1404.1 },
  { mua: 1399.7, sauMua: 1400.5, ban: 1401.6, sauBan: 1400.7 },
  { mua: 1402.4, sauMua: 1403.3, ban: 1404.9, sauBan: 1404.0 },
];
export const HAO = 1.04;
export const LENH = [
  { ngay: NGAY[0], mua: 24_450, ban: 24_600, kl: 200 },
  { ngay: NGAY[1], mua: 24_700, ban: 24_400, kl: 200 },
  { ngay: NGAY[2], mua: 2_460, ban: 24_550, kl: 2000 },
  { ngay: NGAY[3], mua: 24_650, ban: 24_500, kl: 200 },
  { ngay: NGAY[4], mua: 24_350, ban: 24_450, kl: 200 },
];
export const lai = (l) => (l.ban - l.mua) * l.kl;
export const TRE = [2, 0.05, 0.25].map((v, i) => [CHANG[i], v]);
