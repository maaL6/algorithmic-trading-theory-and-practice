import { num } from '../../core/format.js';
import { MAY, PHI, TAY } from './mo-phong.js';
import { QT } from './canh.js';

const { mot: a, hai: b } = QT;
export const CHU = [
  `Rule A says buy, and price starts to run. The machine is in at ${num(MAY, 1)} seconds, when price has moved only ${num(a.may, 1)} points.`,
  `By hand, you don’t get in until second ${TAY}, and price is already ${num(a.tay, 1)} points higher. After the ${num(PHI, 1)}-point fee (the gray part), the machine makes ${num(a.laiMay, 1)} points per trade and you lose ${num(-a.laiTay, 1)}.`,
  `With rule B, price falls after the signal. The machine buys sooner, so it pays more than you do and loses ${num(-b.laiMay, 1)} points per trade instead of ${num(-b.laiTay, 1)}. Speed can’t save a rule that points the wrong way.`,
];
export const NHAN = { ten: 'Animation: the machine and you buy on the same signal', mot: 'Rule A', hai: 'Rule B', may: 'Machine', tay: 'You', ban: 'Sell', giay: (x) => `${x} seconds after the signal`, moc: (g) => (g ? `${g} sec` : 'Signal') };
