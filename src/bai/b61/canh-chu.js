import { num } from '../../core/format.js';
import { LECH, LECH_NHO, NHO, SOM } from './canh.js';
import { N0 } from './mo-phong.js';

export const CHU = [
  `Đường chấm là SMA, trung bình của ${num(N0)} giá gần nhất. Khi giá đang ở trên mà cắt xuống dưới đường này thì thuật toán mở short.`,
  `Hàm chép từ sách cộng ${num(N0 + 1)} giá mà vẫn chia cho ${num(N0)}, nên cả đường bị nâng lên ${num(LECH, 2)} điểm và giá cắt nó sớm hơn ${num(SOM)} giây. Cả buổi, hai hàm không trùng nhau tín hiệu nào.`,
  `Vẫn lỗi đó, nhưng cho N = ${num(NHO)} thì đường SMA bay lên cao hơn giá ${num(LECH_NHO)} điểm và cả buổi không có tín hiệu nào. Với N = ${num(N0)}, lỗi nhỏ tới mức nhìn đồ thị không ra.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: cộng thừa một giá làm điểm cắt lệch đi', dung: 'SMA tính đúng', dangNang: 'Cộng thừa một giá', sai: 'SMA cộng thừa một giá', short: 'mở short', som: 'mở short ở đây', chuGiai: 'nét liền là giá, nét chấm là SMA',
  nangLen: (x) => `đường SMA bị nâng ${x} điểm`, nho: (n) => `Cùng lỗi đó, N = ${n}`, diem: (x) => `${x} điểm`, gia: 'giá', smaSai: 'SMA cộng thừa một giá',
};
