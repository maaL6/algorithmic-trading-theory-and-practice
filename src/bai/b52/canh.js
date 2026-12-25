// Cảnh bài 52: giá chạy xong 5 điểm rồi tin mới lên, và điểm vào lệnh trong tin được đặt ngược về quá khứ. Người theo chỉ có đoạn sau tin.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { BUOC, GIU, PHIEN_1, TIN, TIN_MAU as T } from './mo-phong.js';

export const GIAY = [5.5, 4.5, 5];
export const DAU = PHIEN_1.tin[2].t, HET = T.t + GIU; // đoạn phiên được vẽ: từ tin trước tới lúc người theo thoát ra
export const LUI = Math.max(...PHIEN_1.gia.map((g, i) => (i < T.t && Math.abs(g - T.khoe) < 0.051 ? i : -1))); // lần gần nhất giá đúng bằng mức khoe
export const GIA = PHIEN_1.gia.slice(DAU, HET + 1).map((g, i) => [DAU + i, g]);
export const BAN = TIN.reduce((a, x, i) => [...a, [i + 1, a[i][1] + x.ban]], [[0, 0]]), HO = BAN.map(([i]) => [i, i * BUOC]);

// den: giá đã vẽ tới phút nào. tin: tin đã hiện chưa. lui: điểm vào của họ đã lùi về quá khứ tới đâu. theo: đếm qua bao nhiêu tin.
export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  return {
    i, den: i === 0 ? giua(DAU, T.t, doan(s, 0.4, 2.4)) : i === 1 ? giua(T.t, HET, doan(s, 0.8, 3)) : HET,
    tin: i ? 1 : doan(s, 2.5, 2.8), lui: i ? 1 : em(doan(s, 3.2, 4.5)), ra: i ? doan(i > 1 ? 9 : s, 3.1, 3.4) : 0, theo: i < 2 ? 0 : giua(0, TIN.length, doan(s, 0.5, 3.8)),
  };
}
