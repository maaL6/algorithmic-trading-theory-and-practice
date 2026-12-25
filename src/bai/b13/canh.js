// Cảnh của bài 13. Bước 1: thị trường lên xuống 10%, hai leg bù cho nhau. Bước 2: rổ từ hơn thành kém 2 điểm phần trăm. Bước 3: margin bên short.
import { doan, em, giua } from '../../core/nhip.js';
import { chanBan, chanMua, HD, tienCoc, TIEN_COC, tong } from './mo-phong.js';

export const GIAY = [6, 4, 5], BIEN = 0.1, HON = 0.02;
export function khung(t) {
  const [a, b, c] = GIAY;
  const r = t < 2.9 ? giua(0, -BIEN, em(doan(t, 0.7, 2.3))) : giua(-BIEN, BIEN, em(doan(t, 2.9, 5.2)));
  const hon = giua(HON, -HON, em(doan(t, a + 0.5, a + 2.5)));
  const qua = em(doan(t, a + b, a + b + 0.6)); // 0: ba cột, 1: tài khoản margin
  const p = em(doan(t, a + b + 1, a + b + c - 1.6)), co = tienCoc(BIEN * p);
  return { r, hon, mua: chanMua(r, hon), ban: chanBan(r, HD), tong: tong(r, hon, 1, HD), qua, lai: chanMua(BIEN * p, HON), coc: { dau: TIEN_COC, ...co } };
}
