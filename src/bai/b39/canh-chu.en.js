import { num } from '../../core/format.js';
import { CUOI, MAY_SUA } from './canh.js';
import { MAY_DAU, SO } from './mo-phong.js';

export const CHU = [
  `Paper trading records the price at the moment of the signal and takes off a small fixed cost. Over ${SO} signals, it adds up to +${num(CUOI.giay)} points.`,
  `Same ${SO} signals, but the real order reaches the exchange ${num(MAY_DAU.tre)} seconds late, after price has moved. Every trade gives up a little, and only +${num(CUOI.cham)} points are left.`,
  `Cut the delay to ${num(MAY_SUA.tre)} second, add a watchdog that restarts the machine when it crashes, and you get +${num(CUOI.sua)} points. The algorithm is the same. Only order handling changed.`,
];
export const NHAN = { ten: 'Animation: paper trading and the real account', giay: 'Paper trading', cham: 'Real account, slow machine', sua: 'Real account, machine fixed', truc: (n) => `Total points over ${n} signals` };
