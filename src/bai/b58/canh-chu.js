import { num } from '../../core/format.js';
import { NAM, SO, TONG } from './canh.js';

export const CHU = [
  `Đường giá qua ${SO} phiên của năm mô phỏng, chọn đoạn dễ thấy nhất. Khối ngoại mua ròng hay bán ròng thì phải hết phiên, tới 15:00 mới biết, nên con số nào cũng nằm ở cuối phiên của nó.`,
  `Backtest theo luật cùng ngày kéo con số đó ngược về 9:00 sáng để vào lệnh. Nó biết trước chuyện buổi chiều nên lãi ${num(TONG.ngay, 1)} triệu, và cả năm lãi ${num(NAM.ngay)} triệu. Ngoài đời không ai đặt được những lệnh này.`,
  `Trả con số về đúng 15:00 thì sớm nhất cũng phải sáng hôm sau mới vào lệnh được. Vẫn ${SO} phiên đó, vẫn những con số đó, giờ lỗ ${num(-TONG.mai, 1)} triệu, và cả năm lỗ ${num(-NAM.mai)} triệu.`,
];
export const NHAN = { ten: 'Cảnh minh hoạ: dùng con số cuối phiên từ buổi sáng', dau: ['Số của khối ngoại', 'Dùng ngay từ 9:00', 'Sáng hôm sau mới dùng'], trieu: (x) => `${x} triệu`, mua: 'mua', ban: 'bán', truc: 'lãi lỗ sau phí, triệu' };
