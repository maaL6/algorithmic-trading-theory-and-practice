import { num, pct } from '../../core/format.js';
import { BAO, khopTu, lai } from './canh.js';
import { DOI, HO_SO, NGUONG_KHOP, TUAN } from './mo-phong.js';

const trieu = (x) => `${num(Math.abs(x), 1)} million VND`;
export const CHU = [
  `Each box is a signal, and a white box is an order that filled. Over the first ${DOI - 1} weeks the fill rate is ${pct(khopTu(0, DOI - 1))}, no worse than the backtest’s ${pct(HO_SO.khop)}, and the account is up ${trieu(lai(DOI - 1))}.`,
  `In week ${DOI} the market changes. Weeks ${BAO - 1} and ${BAO} together fill only ${pct(khopTu(BAO - 2, BAO))}, below the ${pct(NGUONG_KHOP)} threshold, so the alert goes off. The account is still up ${trieu(lai(BAO))}.`,
  `Only by week ${TUAN} has the account slipped to a loss of ${trieu(lai(TUAN))}. Every week brings about ${HO_SO.tinHieu} signals to count, so the fill rate shows trouble early. Profit hangs on a few wins and losses and takes many weeks to show it.`,
];
export const NHAN = { ten: 'Animation: the fill rate moves first, profit reports late', khop: 'Fill rate, last two weeks', chuGiai: 'each box is a signal, white ones filled', bao: 'alert', lai: 'Running profit, million VND', tuan: 'wk' };
