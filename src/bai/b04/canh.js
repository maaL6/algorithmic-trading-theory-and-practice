// Cảnh bài 4: thuật toán là tấm đế có sẵn ổ cắm. Làm các phần khác trước thì phải đoán hình chốt, thuật toán rõ rồi mới biết chốt nào không vừa.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { HAN, tinh } from './mo-phong.js';

export const GIAY = [6, 4.5, 5.5], PHAN = ['kho', 'api', 'gia', 'so'];
export const SAU = tinh(['kho', 'api', 'gia', 'so', 'tt'], 'ps'), TRUOC = tinh(['tt', 'kho', 'api', 'gia', 'so'], 'ps');
const cua = (r, viec, loai) => r.khoi.find((k) => k.viec === viec && k.loai === loai);
export const phaiLai = (v) => !!cua(SAU, v, 'lai');
const xong = (k, w) => doan(w, k.tu, k.den);

// tuan: đang ở tuần nào. ro: thuật toán đã rõ tới đâu. phan: day là phần đã làm được, len là đã đẩy lên tới đâu (1 là cắm khít),
// tron: chốt còn là hình đoán, hong: chốt không vừa ổ.
export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  if (i === 2) {
    const a = 0.4, b = 3.7, tuan = giua(0, TRUOC.tong, doan(s, a, b));
    return { i, tuan, ro: xong(cua(TRUOC, 'tt', 'lam'), tuan), phan: PHAN.map((v) => { const k = cua(TRUOC, v, 'lam'), den = a + ((b - a) * k.den) / TRUOC.tong; return { day: xong(k, tuan), len: em(doan(s, den, den + 0.5)), tron: false, hong: false }; }) };
  }
  const a = 0.4, b = 2.9, tuan = i ? giua(HAN, SAU.tong, doan(s, a, b)) : giua(0, HAN, doan(s, 0.5, 4)), cham = i ? 1 : em(doan(s, 4.2, 4.8));
  return {
    i, tuan, ro: xong(cua(SAU, 'tt', 'lam'), tuan),
    phan: PHAN.map((v) => {
      const lai = cua(SAU, v, 'lai');
      if (!lai) return { day: xong(cua(SAU, v, 'lam'), tuan), len: cham, tron: false, hong: false };
      if (i === 0) return { day: xong(cua(SAU, v, 'lam'), tuan), len: cham, tron: true, hong: cham === 1 };
      const den = a + ((b - a) * (lai.den - HAN)) / (SAU.tong - HAN), lam = tuan > lai.tu;
      return { day: lam ? xong(lai, tuan) : 1, len: em(doan(s, den, den + 0.5)), tron: !lam, hong: !lam };
    }),
  };
}
