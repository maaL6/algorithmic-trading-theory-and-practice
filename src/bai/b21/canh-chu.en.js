import { num } from '../../core/format.js';
import { BUOC, loThang, MUC } from './mo-phong.js';

export const CHU = [
  `Each block is ${BUOC} points. By the time price reaches level 5, the five short contracts are down ${num(loThang(5))} points, about everything the grid earned last month.`,
  `Price climbs five more levels. Every level adds a new contract, and every older contract loses another ${BUOC} points. The total loss reaches ${num(loThang(MUC))} points.`,
  `Restacked for comparison: a whole month of profit doesn’t fill one column, and the loss fills ${num(loThang(MUC) / 100, 1)}. Price went twice as far, and the loss grew ${num(loThang(MUC) / loThang(5), 1)} times.`,
];
export const NHAN = { ten: 'Animation: how grid losses pile up', lai: 'Last month', diem: (x) => `+${x} points`, lo: (x) => `Down ${x} points`, cot: 'Each column is one contract', xep: 'Each column is 100 points' };
