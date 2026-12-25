import { num } from '../../core/format.js';
import { CO1, DAI1, GOM, HAI, LENH, P0, P1 } from './canh.js';

const [that, nham] = HAI;
export const CHU = [
  `Một giờ có ${num(LENH.length)} lệnh, cứ hết ${P0} giây thì xuống một hàng mới. Bỏ hết các cỡ khác, chỉ giữ ${GOM.length} lệnh ${CO1} cổ phiếu, thì các chấm vẫn rải khắp nơi.`,
  `Kéo hàng dài ra tới đúng ${P1} giây. Lệnh của người gom cách nhau đúng ${P1} giây nên rơi vào cùng một chỗ và dựng thành một cột: ${DAI1.dem} lệnh trong dải vàng, trong khi ngẫu nhiên chỉ có khoảng ${num(DAI1.cho)}.`,
  `Chờ thêm một giờ để kiểm tra. Cột của người gom vẫn có ${that.gio[1].dem} lệnh. Mã thứ hai không có ai gom, nhịp đáng ngờ nhất khi quét có ${nham.gio[0].dem} lệnh, sang giờ sau ${nham.gio[1].dem ? `chỉ còn ${nham.gio[1].dem}` : 'thì mất hẳn'}.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: nhịp lệnh lặp lại nổi lên giữa đám đông', lenh: (n) => `${n} lệnh, đủ mọi cỡ`, cung: (n, co) => `${n} lệnh cỡ ${co} cổ phiếu`, hang: (p) => `mỗi hàng ${p} giây`, trongDai: (n) => `${n} lệnh một cột`,
  ma: { that: 'Mã thứ nhất', nham: 'Mã thứ hai' }, nhip: (co, p) => `${co} mỗi ${p} giây`, gioNay: (n) => `giờ này: ${n}`, gioSau: (n) => `giờ sau: ${n}`, dangCho: 'giờ sau',
};
