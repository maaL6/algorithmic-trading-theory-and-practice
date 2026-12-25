import { num } from '../../core/format.js';
import { PE } from './canh.js';
import { Q } from './mo-phong.js';

export const CHU = [
  'The Low P/E algorithm divides price by earnings. With prices but no financial statements it can’t do the division, so it stops, and you know right away that data is missing.',
  `With the statements it can, and Q’s P/E is ${num(PE.truoc)}. This morning a 1-for-1 bonus issue cut Q’s price in half. The algorithm doesn’t know that, gets ${num(PE.sai)}, thinks Q is cheap and buys it.`,
  `Add the bonus share data and earnings per share are halved too, to ${num(Q.laiMoi)} VND. The P/E is still ${num(PE.dung)}. Q never got any cheaper, so the algorithm leaves it alone.`,
];
export const NHAN = {
  ten: 'Animation: missing data that stops an algorithm, and missing data that makes it buy the wrong stock', goi: { TT: 'Prices', BC: 'Statements', CT: 'Bonus shares' }, chuaCo: 'not bought',
  dong: (x) => `${x} VND`, thuong: '1 share becomes 2', pe: (x) => `P/E = ${x}`, motO: (x) => `${x} VND per block`, chuaCoLai: 'earnings unknown',
  ra: { dung: 'Stops: no data', nham: 'Buys Q by mistake', chay: 'Doesn’t buy Q' },
};
