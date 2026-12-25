import { num, signed } from '../../core/format.js';
import { TONG } from './canh.js';
import { NGUONG, rong } from './mo-phong.js';

export const CHU = [
  `Đặt cả chín mã lên cân, mua ròng bên phải, bán ròng bên trái. Bên phải nặng hơn ${num(TONG[0])} tỷ, đúng con số trong bản tin, nên thuật toán sẽ mua.`,
  `Nhưng H không nằm trong rổ VN30, nên không kéo hợp đồng đi đâu cả. Nhấc riêng ${num(rong('h'))} tỷ của H ra thì cân nghiêng về bên bán, còn ${signed(TONG[1])} tỷ. Chưa quá ${NGUONG} tỷ nên thuật toán đứng ngoài.`,
  `G vừa rời rổ và K cũng ở ngoài rổ, nên nhấc ra nốt. Còn lại đúng những mã mà hợp đồng VN30 đi theo: ${signed(TONG[2])} tỷ, và lệnh đổi hẳn từ mua sang bán.`,
];
export const NHAN = { ten: 'Cảnh minh hoạ: cộng những mã nào thì quyết định lệnh', tong: 'Tổng đang cộng', ty: (x) => `${x} tỷ`, lenh: { ban: 'bán', ngoai: 'đứng ngoài', mua: 'mua' } };
