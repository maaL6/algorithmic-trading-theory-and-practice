import { num } from '../../core/format.js';
import { CUOI, MAY_SUA } from './canh.js';
import { MAY_DAU, SO } from './mo-phong.js';

export const CHU = [
  `Paper trading ghi giá đúng lúc có tín hiệu rồi trừ sẵn một ít chi phí. Qua ${SO} tín hiệu, con số cộng dồn là +${num(CUOI.giay)} điểm.`,
  `Vẫn ${SO} tín hiệu đó, nhưng lệnh thật tới sàn trễ ${num(MAY_DAU.tre)} giây, lúc giá đã chạy. Lệnh nào cũng thiệt một chút, cộng lại chỉ còn +${num(CUOI.cham)} điểm.`,
  `Rút độ trễ xuống ${num(MAY_SUA.tre)} giây, thêm bộ canh tự khởi động lại khi máy sập, thì được +${num(CUOI.sua)} điểm. Thuật toán không đổi, chỉ có phần đặt lệnh đổi.`,
];
export const NHAN = { ten: 'Cảnh minh hoạ: paper trading và tài khoản thật', giay: 'Paper trading', cham: 'Tài khoản thật, máy chậm', sua: 'Tài khoản thật, máy đã sửa', truc: (n) => `Điểm cộng dồn qua ${n} tín hiệu` };
