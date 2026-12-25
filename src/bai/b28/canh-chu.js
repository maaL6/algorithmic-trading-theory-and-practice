import { num } from '../../core/format.js';
import { HAN_NGAN, LECH } from './canh.js';

export const CHU = [
  'Đường trắng là giá thật, đường vàng là giá trong cache. Mạng tốt thì vài giây lại có giá mới, nên hai đường dính vào nhau.',
  `Mạng đứt. Giá thật rơi, còn cache cứ trả về giá cũ mà không báo gì. Thuật toán vẫn tin là mình có giá, và lệch tới ${num(LECH.dai, 1)} điểm.`,
  `Đặt TTL ${HAN_NGAN} giây thì giá cũ tự hết hạn ngay sau khi mạng đứt. Thuật toán biết là thiếu giá nên hỏi nguồn thứ hai, và chỉ còn lệch chừng ${num(LECH.ngan, 1)} điểm.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: giá cũ trong cache khi mạng đứt', khongTtl: 'Không đặt hạn', ttl: (s) => `TTL ${s} giây`, lech: (x) => `Lệch ${x} điểm`, dut: 'mạng đứt', cache: 'giá trong cache', that: 'giá thật', hetHan: 'hết hạn', nguonHai: 'nguồn thứ hai',
};
