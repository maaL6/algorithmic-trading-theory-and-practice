import { num } from '../../core/format.js';
import { MOC_LON, SAI } from './canh.js';

const va = (ds) => ds.join(', ').replace(/, (\d+)$/, ' và $1');
export const CHU = [
  `Chia theo chữ “đặt” thì nhầm email ${va(SAI[0])}. Email 6 có chữ này, nhưng chưa ai quyết định là mua hay bán. Email 1 thì không có, dù việc mua đã chốt xong.`,
  `Đổi sang nhìn số lượng, từ ${num(MOC_LON)} cổ phiếu trở lên thì là việc đặt lệnh. Email 4 rất lớn nhưng chưa ai chọn mã, còn email 8 nhỏ mà đã quyết định bán. Vẫn nhầm ${SAI[1].length} email.`,
  `Hỏi xem mua bán gì và bao nhiêu đã chốt chưa thì đúng cả tám. Chốt rồi thì chỉ còn lo khớp giá tốt, đó là việc của execution algorithm. Chưa chốt thì phải có phần tìm kiếm lợi nhuận quyết định trước.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: chia tám email cho hai người', luat: ['Có chữ “đặt”', `Từ ${num(MOC_LON)} cổ phiếu trở lên`, 'Mua bán gì, bao nhiêu đã chốt'], thi: 'thì giao người đặt lệnh', lai: 'Người làm chiến lược', lenh: 'Người đặt lệnh',
  chuDat: 'đặt', nham: (n) => `Nhầm ${n} email`, dung: 'Đúng cả 8 email', chuGiai: ['', 'vạch đen: mốc', 'ô đen: đã chốt'],
};
