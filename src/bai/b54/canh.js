// Cảnh bài 54: mỗi ô là một lệnh, diện tích ô là số tiền. Bot chỉ thêm ô, còn ô xanh hay đỏ là do luật của khách.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { CU, HAO, laiCu, MOI, nuaNam, PHIEN } from './mo-phong.js';

export const GIAY = [4.5, 5, 5];
export const LAI_CAO = 2; // điểm lãi trước phí ở bước 3, đúng bằng mức cao nhất của thanh kéo trong bài
// Tiền tính bằng triệu đồng. tay, bot: số lệnh nửa năm.
export const KHACH2 = [
  { id: 'moi', tay: Math.round(MOI.tay * PHIEN), bot: MOI.may * PHIEN, moi: nuaNam(0, 1, 1) / 1e6 },
  { id: '12-nam', tay: CU.tay, bot: CU.may, moi: laiCu(1) / 1e6 },
];
export const TIEN_BOT = (lai, vong = MOI.may) => nuaNam(lai, vong) / 1e6;
export { HAO };
export function khung(t) {
  const [i, s] = buocCua(GIAY, t), p = i === 0 ? doan(s, 0.6, 3.4) : doan(s, 0.4, 3.8);
  return { i, lenh: KHACH2.map((k) => (i > 1 ? k.bot : Math.round((i ? k.bot : k.tay) * p))), xong: i > 1 || p === 1, lai: i === 2 ? giua(0, LAI_CAO, em(doan(s, 0.8, 3.8))) : 0 };
}
