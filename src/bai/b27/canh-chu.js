import { num } from '../../core/format.js';
import { cong, GO, LENH, LENH_DUNG } from './canh.js';
import { BANG, gio, NGUON_HAI } from './mo-phong.js';

const go = LENH.find((l) => l.i === GO), n = BANG.length;
export const CHU = [
  `Chạy mean reversion trên ${n} dòng vừa nhận. Giá rơi vọt thì mua, tăng vọt thì bán, dòng sau thì đóng lệnh. Cộng lại lãi ${num(cong(LENH, n))} điểm.`,
  `Nhìn kỹ lệnh lúc ${gio(BANG[GO].phut)}: mua ở ${num(go.vao, 1)}, phút sau đóng, lãi ${num(go.lai, 1)} điểm. Nhưng giá đúng lúc đó là ${num(NGUON_HAI[BANG[GO].that][0], 1)}, ${num(go.vao, 1)} chỉ là số gõ sai. Ngoài đời không ai mua được giá đó.`,
  `Đưa các dòng sai về đúng giá, đúng giờ rồi chạy lại y luật cũ. Mấy lệnh lãi lớn biến mất, chỉ còn cú giảm thật, và kết quả là lỗ ${num(-cong(LENH_DUNG, n), 1)} điểm.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: vài dòng giá sai biến lỗ thành lãi', gia: 'Giá theo từng dòng', diem: (x) => `${x} điểm`, tran: (x) => `trần ${x}`, mua: (x) => `mua ${x}`, dung: (x) => `đúng ra ${x}`, cot: 'Cột: lãi lỗ từng lệnh, điểm',
};
