import { num, pct } from '../../core/format.js';
import { E_CAO, E_LO, W0, W1, W2 } from './canh.js';
import { SACH } from './mo-phong.js';

export const CHU = [
  `Hàm cũ xếp năm mã theo P/E rồi đổi chéo: mã rẻ nhất nhận P/E của mã đắt nhất làm điểm. A có P/E ${SACH.A} nhưng lại cầm số ${SACH.E} của E, nên được chia ${pct(W0.A)}.`,
  `P/E của E tăng từ ${SACH.E} lên ${E_CAO} thì cột mà A đang mượn cũng cao lên theo. Tỷ trọng của A nhảy từ ${pct(W0.A)} lên ${pct(W1.A, 1)}, dù A không có tin gì.`,
  `Còn nếu E lỗ, P/E của nó là ${num(E_LO)}. Hàm xếp số âm lên đầu, tưởng E rẻ nhất nên chia cho nó ${pct(W2.E, 1)}. Số ${num(E_LO)} thì rơi vào D, và D nhận tỷ trọng ${pct(W2.D, 1)}.`,
];
export const NHAN = { ten: 'Cảnh minh hoạ: hàm chia tiền đổi chéo P/E', pe: 'P/E, xếp từ thấp lên cao', chia: 'Điểm nhận được và tỷ trọng', cot: 'Cột trắng là P/E của E', cotLo: 'Cột đỏ là P/E của E, đang lỗ' };
