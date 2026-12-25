import { num } from '../../core/format.js';
import { CHAM, LO_MUON, SO, SUT, THEM } from './canh.js';
import { DOAN, N, NGUONG } from './mo-phong.js';

export const CHU = [
  `Tin xấu dồn dập nên bạn dừng thuật toán ${DOAN} lệnh. Đúng ${DOAN} lệnh đó lỗ ${num(-SO[0].bo, 1)} triệu, bạn đứng ngoài nên tránh được. Từ đó bạn dễ tin là linh cảm của mình đúng.`,
  `Trong năm còn bốn lần sợ nữa, lần nào bạn cũng dừng. Có lần tránh được lỗ, có lần bỏ lỡ lãi. Cộng cả ${SO.length} lần, các lệnh bị bỏ lãi tổng cộng ${num(LO_MUON)} triệu, và bạn mất khoản đó.`,
  `Sau lệnh ${CHAM}, vốn thấp hơn đỉnh ${num(SUT, 1)} triệu, quá ngưỡng ${NGUONG} triệu đã chốt từ đầu. Lần này đo được nên phải dừng. Nếu cứ chạy, ${N - CHAM} lệnh sau lỗ thêm ${num(-THEM, 1)} triệu.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: dừng vì sợ và dừng vì chạm ngưỡng', truc: 'Lãi lỗ cộng dồn, triệu đồng', deYen: 'cứ để chạy', dungNguong: 'dừng ở ngưỡng', dung: 'dừng mỗi lần sợ', cuChay: 'nếu cứ chạy',
  bo: 'Lãi lỗ của các lệnh bị bỏ', nguong: `Vạch vàng: thấp hơn đỉnh ${NGUONG} triệu`, neuChay: `Nếu cứ chạy sau lệnh ${CHAM}`, trieu: (x) => `${x} triệu`,
};
