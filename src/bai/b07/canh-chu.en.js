import { num } from '../../core/format.js';
import { MOC_LON, SAI } from './canh.js';

const va = (ds) => ds.join(', ').replace(/, (\d+)$/, ' and $1');
export const CHU = [
  `Sort by the word “place” and emails ${va(SAI[0])} go to the wrong person. Email 6 uses the word, but nobody has decided whether to buy or sell. Email 1 doesn’t, though the purchase is already settled.`,
  `Go by size instead: ${num(MOC_LON)} shares or more means execution. Email 4 is big, but nobody has picked the stock. Email 8 is small, yet the sale is already decided. Still ${SAI[1].length} mistakes.`,
  `Ask whether what to trade and how much are already settled, and all eight land right. If they are, only the price is left to work on: a job for an execution algorithm. If not, a profit-seeking algorithm has to decide first.`,
];
export const NHAN = {
  ten: 'Animation: sorting eight emails between two people', luat: ['It says “place”', `${num(MOC_LON)} shares or more`, 'What and how much are settled'], thi: 'so the execution trader gets it', lai: 'Strategist', lenh: 'Execution trader',
  chuDat: 'place', nham: (n) => `${n} in the wrong place`, dung: 'All 8 are right', chuGiai: ['', 'black line: cutoff', 'black box: settled'],
};
