import { num } from '../../core/format.js';
import { BANG, MUA_DAU, S, THIEU } from './canh.js';

const tr = (x) => num(x / 1e6, 1), cho = BANG.find((b) => b.c === 'cho'), ngay = BANG.find((b) => b.c === 'ngay');
export const CHU = [
  `You decide to buy at 60,000 VND, but by the time the order goes out, price is ${MUA_DAU} VND higher (gray). Filling it pushes the price up further (white). Area is money: ${tr(S.delay)} plus ${tr(S.trading)} million VND.`,
  `You never got the last ${num(THIEU)} shares, and price kept rising, so you missed ${tr(S.opportunity)} million. Add ${tr(S.fee)} million in fees and taxes, and the total is ${tr(S.total)} million.`,
  `Four ways to buy, in million VND. Waiting at your price costs ${tr(cho.len)} on an up day and only ${tr(cho.xuong)} on a down day. Buying at once costs ${tr(ngay.len)} either way. No choice is always cheapest.`,
];
export const NHAN = {
  ten: 'Animation: the four parts of implementation shortfall', truc: 'Extra per share', trieu: (x) => `${x} million`, phi: (x) => `fees and taxes ${x}`, daMua: (x) => `${x} bought`, thieu: (x) => `${x} missed`, chuGiai: 'width is the number of shares',
  len: 'Up day', xuong: 'Down day', cach: { ngay: 'Buy at once', cho: 'Wait at 60,000', thieu: 'Wait 5 min, buy part', du: 'Wait 5 min, buy all' },
};
