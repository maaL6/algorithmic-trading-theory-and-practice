import { num } from '../../core/format.js';
import { cong, GO, LENH, LENH_DUNG } from './canh.js';
import { BANG, gio, NGUON_HAI } from './mo-phong.js';

const go = LENH.find((l) => l.i === GO), n = BANG.length;
export const CHU = [
  `Mean reversion runs on the ${n} rows you received. It buys when price suddenly drops, sells when it jumps, and closes on the next row. In total it makes ${num(cong(LENH, n))} points.`,
  `Look at the ${gio(BANG[GO].phut)} trade. It buys at ${num(go.vao, 1)}, closes a minute later and makes ${num(go.lai, 1)} points. But the real price was ${num(NGUON_HAI[BANG[GO].that][0], 1)}, and ${num(go.vao, 1)} was a typo. Nobody could have bought there.`,
  `Put the bad rows back at the right price and time, then run the same rule again. The big winners vanish, only the real drop is left, and the result is a loss of ${num(-cong(LENH_DUNG, n), 1)} points.`,
];
export const NHAN = {
  ten: 'Animation: a few bad prices turn a loss into a profit', gia: 'Price, row by row', diem: (x) => `${x} points`, tran: (x) => `ceiling ${x}`, mua: (x) => `buy ${x}`, dung: (x) => `really ${x}`, cot: 'Bars: profit or loss per trade, points',
};
