import { num } from '../../core/format.js';
import { LECH, LECH_NHO, NHO, SOM } from './canh.js';
import { N0 } from './mo-phong.js';

export const CHU = [
  `The dotted line is the SMA, the average of the last ${num(N0)} prices. When the price crosses from above the line to below it, the algorithm opens a short.`,
  `Your colleague’s function adds ${num(N0 + 1)} prices but still divides by ${num(N0)}. That lifts the whole line by ${num(LECH, 2)} points, and the price crosses it ${num(SOM)} seconds earlier. All morning, the two versions don’t share a single signal.`,
  `Same bug with N = ${num(NHO)}: the SMA floats ${num(LECH_NHO)} points above the price and never gives a signal. With N = ${num(N0)}, the error is too small to notice on a chart.`,
];
export const NHAN = {
  ten: 'Animation: one extra price moves the crossing', dung: 'Correct SMA', dangNang: 'Adding one extra price', sai: 'SMA with one extra price', short: 'open short', som: 'opens short here', chuGiai: 'solid line: price, dotted line: SMA',
  nangLen: (x) => `SMA lifted by ${x} points`, nho: (n) => `Same bug, N = ${n}`, diem: (x) => `${x} points`, gia: 'price', smaSai: 'SMA with one extra price',
};
