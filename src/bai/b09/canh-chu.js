import { num } from '../../core/format.js';
import { CAT4, CO, DAU, DUOC, KHONG, PHI, THUA1 } from './canh.js';
import { CHOT_LOI } from './mo-phong.js';

export const CHU = [
  `${DAU} lệnh đầu của anh ấy. Cứ lãi ${CHOT_LOI} điểm là chốt, trừ ${num(PHI, 2)} điểm phí và slippage thì còn ${num(DUOC, 2)}. Phía dưới không có gì chặn, nên lệnh ${THUA1 + 1} trôi tới cuối phiên, mất ${num(-KHONG.kq[THUA1], 2)} điểm.`,
  `Chạy tiếp tới lệnh ${KHONG.n}. Thắng ${KHONG.thang} lần được ${num(KHONG.duoc, 1)} điểm, còn thua có ${KHONG.thua} lần mà mất ${num(-KHONG.mat, 1)}. Vốn từ 100 triệu còn ${num(KHONG.con, 1)}, không đủ margin để vào lệnh nữa.`,
  `Đặt stop-loss ${CAT4} điểm cho cùng đường giá đó. Không còn cú lỗ nào quá ${num(-CO.te, 2)} điểm, nhưng số lần thua tăng lên ${CO.thua}, nên vốn vẫn chỉ còn ${num(CO.con, 1)} triệu. Stop-loss chặn được lỗ lớn, còn lãi thì phải đến từ tín hiệu.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: giao dịch không có stop-loss', gia: (n) => `Giá sau khi vào lệnh, ${n} lệnh`, chot: (x) => `chốt lời +${x} điểm`, thang: (n) => `${n} lệnh thắng, điểm`, thua: (n) => `${n} lệnh thua, điểm`,
  khong: 'Không stop-loss', co: (x) => `Stop-loss ${x} điểm`, trieu: (x) => `${x} triệu`,
};
