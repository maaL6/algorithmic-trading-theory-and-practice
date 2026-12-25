import { num } from '../../core/format.js';
import { caoNhat, demDong } from './canh.js';
import { BANG, gop, LENH } from './mo-phong.js';

const g = (x) => num(x, 1), [mot] = gop(2);
export const CHU = [
  `Đây là ${BANG.length} lần khớp thật trong hai giây. Có đúng một lần giá chạm ${g(LENH)} rồi xuống ngay, và lệnh bán bạn đặt sẵn ở mức đó đã khớp.`,
  `Hệ thống của bạn chỉ nhận được một dòng cho cả hai giây. Khối lượng cộng đủ ${num(mot.kl)} hợp đồng, nhưng giá thì chỉ giữ lần cuối là ${g(mot.gia)}. Backtest nhìn vào thì tưởng lệnh chưa khớp.`,
  `Gộp dày hơn thì thấy thêm được nhiều mức giá. Nhưng xuống tới 0,25 giây, có ${demDong(0.25)} dòng, giá cao nhất vẫn chỉ là ${g(caoNhat(0.25))}. Lần chạm ${g(LENH)} chỉ còn trong dữ liệu khớp lệnh của bạn.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: gộp tick làm mất mức giá nào', that: 'Từng lần khớp thật', dong: (s) => `Gộp ${s} giây thành một dòng`, con: (n) => `còn ${n} dòng`, lan: (n) => `${n} lần khớp`,
  lenh: 'lệnh bán của bạn', khop: 'lệnh bán của bạn đã khớp ✓', chuaCham: 'dữ liệu không chạm tới lệnh', giaCuoi: (x) => `giá cuối ${x}`, kl: 'Khối lượng', hopDong: (x) => `${x} hợp đồng`,
};
