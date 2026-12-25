// Cảnh của bài 29. Phiếu lệnh trượt vào quầy của công ty chứng khoán rồi quầy im lặng. Bước 2 mở quầy ra: có ba khả năng, và gửi lại thì sao.
// Bước 3: hỏi theo request ID trước, chỉ gửi lại khi quầy nói là không có lệnh.
import { doan, em } from '../../core/nhip.js';
import { MA_THAT } from './mo-phong.js';

export const GIAY = [4.5, 7, 7];
// di: phiếu đầu đã đi bao xa. tach: một quầy tách thành ba. mo: cửa quầy mở. hai: phiếu gửi lại đi bao xa.
// hoi, dap: câu hỏi đi vào và câu trả lời đi ra. im: đã hết 2 giây chờ.
export function khung(t) {
  const [a, b] = GIAY, s = t - a, u = t - a - b, k = (x, tu, den) => em(doan(x, tu, den));
  const hai = t <= a + b ? k(s, 3.4, 4.8) : 0, lai = k(u, 4.4, 5.6);
  return {
    di: k(t, 0.5, 1.9), im: doan(t, 3, 3.3) * (1 - doan(s, 0, 0.4)), giay: Math.min(2, Math.max(0, t - 1.6)), tach: k(s, 0.2, 1.2), mo: k(s, 1.3, 2.2),
    hoi: k(u, 0.8, 1.9), dap: k(u, 2.3, 3.4),
    hang: MA_THAT.map((id) => { const g = id === 'chua' ? Math.max(hai, lai) : hai; return { id, hai: g, lenh: (id === 'chua' ? 0 : 1) + (g === 1 ? 1 : 0) }; }),
  };
}
