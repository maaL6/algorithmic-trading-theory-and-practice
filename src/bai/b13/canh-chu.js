import { num } from '../../core/format.js';
import { BIEN, HON } from './canh.js';
import { chanBan, chanMua, HD, tienCoc, tong } from './mo-phong.js';

const c = tienCoc(BIEN);
export const CHU = [
  `Thị trường giảm ${num(BIEN * 100)}% rồi tăng ${num(BIEN * 100)}%. Hai leg lúc nào cũng ngược chiều nhau, nên tổng cộng đứng yên ở +${num(tong(BIEN, HON, 1, HD))} triệu.`,
  `Giờ thị trường đứng yên, chỉ có rổ đổi từ hơn thành kém thị trường ${num(HON * 100)} điểm phần trăm. Tổng cộng từ lãi ${num(tong(BIEN, HON, 1, HD))} thành lỗ ${num(-tong(BIEN, -HON, 1, HD))} triệu.`,
  `Lúc thị trường tăng, rổ lãi ${num(chanMua(BIEN, HON))} triệu nhưng tiền còn nằm trong cổ phiếu. Tài khoản hợp đồng thì mất ${num(-chanBan(BIEN, HD))} triệu margin, và bạn phải nộp thêm ${num(c.nop)} triệu tiền mặt.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: hai leg bù cho nhau', thiTruong: (x) => `Thị trường ${x}%`, ro: (x) => `Rổ so với thị trường ${x} điểm %`, long: 'Leg long', short: 'Leg short', tong: 'Tổng cộng',
  coPhieu: 'Lãi ở cổ phiếu', taiKhoan: 'Margin hợp đồng', can: (x) => `cần ${x} triệu`, con: (x) => `còn ${x} triệu`, thieu: (x) => `thiếu ${x}`,
};
