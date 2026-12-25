import { num, pct } from '../../core/format.js';
import { E_CAO, E_LO, W0, W1, W2 } from './canh.js';
import { SACH } from './mo-phong.js';

export const CHU = [
  `The old function sorts the five stocks by P/E, then swaps the numbers: the cheapest stock gets the P/E of the most expensive one as its score. A’s own P/E is ${SACH.A}, but it holds E’s ${SACH.E}, so its weight is ${pct(W0.A)}.`,
  `When E’s P/E goes from ${SACH.E} to ${E_CAO}, the bar that A borrowed grows with it. A’s weight jumps from ${pct(W0.A)} to ${pct(W1.A, 1)}, with no news about A at all.`,
  `If E makes a loss, its P/E is ${num(E_LO)}. The function sorts the negative number first, takes E for the cheapest stock and gives it ${pct(W2.E, 1)}. The ${num(E_LO)} itself lands on D, whose weight becomes ${pct(W2.D, 1)}.`,
];
export const NHAN = { ten: 'Animation: the weighting function swaps P/Es', pe: 'P/E, from low to high', chia: 'Score received and weight', cot: 'The white bar is E’s P/E', cotLo: 'The red bar is E’s P/E, a loss' };
