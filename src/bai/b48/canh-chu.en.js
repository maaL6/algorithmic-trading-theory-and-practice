import { num } from '../../core/format.js';
import { caoNhat, demDong } from './canh.js';
import { BANG, gop, LENH } from './mo-phong.js';

const g = (x) => num(x, 1), [mot] = gop(2);
export const CHU = [
  `Here are the ${BANG.length} real matches from those two seconds. Price touched ${g(LENH)} exactly once before dropping back, and that filled the sell order you had waiting there.`,
  `Your system receives one line for the whole two seconds. The volume adds up to all ${num(mot.kl)} contracts, but the only price kept is the last one, ${g(mot.gia)}. To a backtest, your order never filled.`,
  `Shorter windows show more prices. But even at 0.25 seconds, with ${demDong(0.25)} lines, the highest price is still ${g(caoNhat(0.25))}. The touch at ${g(LENH)} survives only in your own fill data.`,
];
export const NHAN = {
  ten: 'Animation: which prices tick aggregation loses', that: 'Every real match', dong: (s) => `One line per ${s} s`, con: (n) => `${n} ${n === 1 ? 'line' : 'lines'} left`, lan: (n) => `${n} ${n === 1 ? 'match' : 'matches'}`,
  lenh: 'your sell order', khop: 'your sell order filled ✓', chuaCham: 'the data never reaches your order', giaCuoi: (x) => `last price ${x}`, kl: 'Volume', hopDong: (x) => `${x} contracts`,
};
