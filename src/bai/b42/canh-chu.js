import { num } from '../../core/format.js';
import { BANG, MUA_DAU, S, THIEU } from './canh.js';

const tr = (x) => num(x / 1e6, 1), cho = BANG.find((b) => b.c === 'cho'), ngay = BANG.find((b) => b.c === 'ngay');
export const CHU = [
  `Định mua ở 60.000 đồng, nhưng lúc gửi lệnh giá đã cao hơn ${MUA_DAU} đồng (phần xám). Mua dần thì phải trả giá cao hơn nữa (phần trắng). Diện tích là tiền: ${tr(S.delay)} cộng ${tr(S.trading)} triệu.`,
  `Còn ${num(THIEU)} cổ phiếu không mua được, rồi giá lên tiếp, nên lỡ mất ${tr(S.opportunity)} triệu. Thêm ${tr(S.fee)} triệu phí và thuế thì tổng là ${tr(S.total)} triệu.`,
  `So bốn cách mua, đơn vị triệu đồng. Đặt chờ tốn ${tr(cho.len)} khi giá lên mà chỉ ${tr(cho.xuong)} khi giá xuống. Mua ngay thì hôm nào cũng ${tr(ngay.len)}. Không cách nào luôn rẻ nhất.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: bốn khoản của implementation shortfall', truc: 'Trả thêm mỗi cổ phiếu', trieu: (x) => `${x} triệu`, phi: (x) => `phí và thuế ${x}`, daMua: (x) => `đã mua ${x}`, thieu: (x) => `thiếu ${x}`, chuGiai: 'bề ngang là số cổ phiếu',
  len: 'Hôm giá lên', xuong: 'Hôm giá xuống', cach: { ngay: 'Mua ngay', cho: 'Đặt chờ ở 60.000', thieu: 'Chờ 5 phút, mua thiếu', du: 'Chờ 5 phút, mua đủ' },
};
