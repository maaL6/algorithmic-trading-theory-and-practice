import { num } from '../../core/format.js';
import { BINH, CAN, DEM, DUONG_DEM, DUONG_SAT, SAT } from './canh.js';
import { DEM_XAU, NGUOC } from './mo-phong.js';

const [it, nhieu] = BINH;
export const CHU = [
  `Nạp ${num(SAT)} triệu là vừa đủ margin cho một hợp đồng. Thắng một lệnh rồi thua một lệnh, số dư còn ${num(DUONG_SAT.at(-1)[1], 1)} triệu, thấp hơn mức ${num(CAN, 2)} triệu, nên lệnh tiếp theo bị từ chối.`,
  `Nạp ${num(DEM)} triệu thì có khoản đệm. Dù thua cả ${num(DUONG_DEM.length - 1)} lệnh đầu, mất ${num(DEM_XAU / 1000, 1)} triệu, số dư vẫn trên mức margin và bạn vẫn chạy được hết tuần.`,
  `Nhưng cũng đừng nạp quá nhiều. Hệ thống lỗi thì cứ gửi lại lệnh cho tới khi hết tiền margin. Giá đi ngược ${num(NGUOC)} điểm, ${num(it.tien)} triệu mất ${num(it.mat, 1)} triệu, còn ${num(nhieu.tien)} triệu mở tới ${num(nhieu.so)} hợp đồng và mất ${num(nhieu.mat, 1)} triệu.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: nạp bao nhiêu tiền cho tuần chạy thử', soDu: 'Số dư sau từng lệnh, triệu đồng', can: (x) => `margin 1 hợp đồng: ${x}`, nap: (x) => `nạp ${x} triệu`, bat: (x) => `nạp ${x} triệu`, tuChoi: 'bị từ chối', conDu: (x) => `còn ${x}`,
  haiLenh: 'thắng 1 lệnh, thua 1 lệnh', thuaHet: (n) => `thua liền ${n} lệnh`, hopDong: '1 hợp đồng', thua: (n) => `✕ từ chối ${n} lệnh`, mat: (x) => `mất ${x} triệu`,
};
