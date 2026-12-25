import { num } from '../../core/format.js';
import { MAY, PHI, TAY } from './mo-phong.js';
import { QT } from './canh.js';

const { mot: a, hai: b } = QT;
export const CHU = [
  `Quy tắc A báo mua và giá bắt đầu chạy. Máy vào lệnh ở giây ${num(MAY, 1)}, lúc giá mới nhích ${num(a.may, 1)} điểm.`,
  `Bạn bấm tay thì tới giây ${TAY} mới mua được, giá đã đắt thêm ${num(a.tay, 1)} điểm. Trừ ${num(PHI, 1)} điểm phí (đoạn xám), máy còn lãi ${num(a.laiMay, 1)}, còn bạn lỗ ${num(-a.laiTay, 1)} điểm mỗi lệnh.`,
  `Với quy tắc B thì giá đi xuống sau khi có tín hiệu. Máy mua sớm nên mua đắt hơn bạn, và lỗ ${num(-b.laiMay, 1)} điểm mỗi lệnh thay vì ${num(-b.laiTay, 1)}. Quy tắc sai hướng thì nhanh cũng không cứu được.`,
];
export const NHAN = { ten: 'Cảnh minh hoạ: máy và người cùng mua theo một tín hiệu', mot: 'Quy tắc A', hai: 'Quy tắc B', may: 'Máy', tay: 'Bạn', ban: 'Bán', giay: (x) => `Giây ${x} sau tín hiệu`, moc: (g) => (g ? `${g} giây` : 'Tín hiệu') };
