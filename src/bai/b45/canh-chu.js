import { money, num } from '../../core/format.js';
import { DESKS, EX, losers } from '../../sim/kelly.js';
import { CAO, CAP, dienHinh, KELLY, THANG, THUA } from './canh.js';

const tien = (L) => money(dienHinh(L) * 100e6);
export const chu = (g) => [
  `Ở leverage ${CAO} lần, thắng một lệnh thì 100 triệu thành ${num(THANG * 100)} triệu, thua lệnh kế tiếp thì còn ${num(THANG * THUA * 100, 2)}. Hụt có chút xíu, nhưng sau ${num(CAP)} cặp như vậy chỉ còn ${num(dienHinh(CAO) * 100, 1)} triệu.`,
  `Mỗi chấm là một desk sau ${num(EX.trades)} lệnh, nét trắng là desk điển hình. Tăng leverage từ 1 lên ${num(KELLY, 2)} lần, desk điển hình đi từ ${tien(1)} lên ${tien(KELLY)}. Đây là đỉnh.`,
  `Tăng tiếp thì tiền giảm mà rủi ro vẫn tăng: số desk lỗ từ ${losers(KELLY)} thành ${losers(CAO)} trên ${DESKS}. ${Math.abs(g - KELLY) < 0.35 ? 'Mức bạn chọn nằm sát đỉnh.' : g > KELLY ? 'Mức bạn chọn đã nằm bên kia đỉnh.' : 'Mức bạn chọn nằm trước đỉnh.'}`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: vì sao leverage quá đỉnh thì mất tiền', trieu: (x) => `${x} triệu`, cap: (n) => (n === '1' ? 'một thắng, một thua' : `sau ${n} cặp thắng thua`),
  truc: (d) => ['1 triệu', '10 triệu', '100 triệu', '1 tỷ', '10 tỷ', '100 tỷ'][d + 2], ban: 'bạn chọn', lev: (x) => `Leverage ${x} lần`, lo: (n) => `${n} desk lỗ`,
};
