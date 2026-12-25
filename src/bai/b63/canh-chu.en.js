import { num } from '../../core/format.js';
import { DONG, LON, SO_SAI, TOI_DA } from './canh.js';
import { BIEN, N } from './mo-phong.js';

export const CHU = [
  `New log lines keep coming and the numbers look close together, so at a glance the system seems fine. But a steady log only tells you that the program is still running.`,
  `On each tick, the SMA swaps one old price for one new price. Even an old price at the ceiling is only ${num(BIEN, 1)} points from the new one. Divide by ${num(N)}, and the SMA can move at most ${num(TOI_DA, 2)} points.`,
  `Check every line against that limit, and ${SO_SAI} of the ${DONG.length} can’t be right, even allowing for rounding. On one line the SMA jumps ${num(Math.abs(LON.doi), 2)} points in a single tick.`,
];
export const NHAN = {
  ten: 'Animation: a steady log with impossible numbers', log: 'logs.log', gio: 'time', truoc: 'SMA before', nay: 'SMA now', dungYen: (x) => `price steady at ${x}`, cuaSo: (n) => `${n} prices in the SMA`, giuNguyen: (n) => `${n} prices stay the same`,
  tran: (x) => `ceiling price ${x}`, moi: (x) => `price now ${x}`, cach: (x) => `${x} points apart`, chia: (n, x) => `÷ ${n} is ${x}`, cu: 'the furthest apart they can be', cuNgan: 'old', moiNgan: 'new', doi: 'SMA change after one tick, points', toiDa: (x) => `limit ±${x}`, ket: (a, b) => `${a} of ${b} lines can’t be right`,
};
