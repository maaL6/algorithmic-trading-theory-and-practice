import { num } from '../../core/format.js';
import { BUOC, loThang, MUC } from './mo-phong.js';

export const CHU = [
  `Mỗi ô là ${BUOC} điểm. Giá lên tới bậc 5 thì năm hợp đồng đang short lỗ ${num(loThang(5))} điểm, mất gần đúng số lãi của cả tháng trước.`,
  `Giá leo thêm năm bậc. Mỗi bậc có thêm một hợp đồng mới, còn mọi hợp đồng cũ đều lỗ thêm ${BUOC} điểm. Tổng lỗ lên ${num(loThang(MUC))} điểm.`,
  `Xếp lại cho dễ so: lãi cả tháng chưa đầy một cột, còn lỗ là ${num(loThang(MUC) / 100, 1)} cột. Giá đi gấp đôi mà lỗ gấp ${num(loThang(MUC) / loThang(5), 1)} lần.`,
];
export const NHAN = { ten: 'Cảnh minh hoạ: lỗ của grid chồng lên thế nào', lai: 'Lãi tháng trước', diem: (x) => `+${x} điểm`, lo: (x) => `Lỗ ${x} điểm`, cot: 'Mỗi cột là một hợp đồng', xep: 'Mỗi cột là 100 điểm' };
