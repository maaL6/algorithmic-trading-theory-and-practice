import { num, signed } from '../../core/format.js';
import { BAN, DUT, KQ, LECH, TB, TU_CHOI1 } from './canh.js';
import { N, NHIP } from './mo-phong.js';

export const CHU = [
  `Line B always divides by ${N}, even when there’s only one price. At step 1 the “average” is just ${num(TB[0][1])}, so any price is above it and the bot buys. From step ${BAN} it adds one price too many, the average jumps above the price, and the bot sells.`,
  `From then on the average stays above the price, so the bot does nothing. At step ${DUT} the network drops. Line A has no timeout, so the bot waits there forever. The price runs on to step ${NHIP}, and the bot never reports an error.`,
  `Fix only line B and the third bug shows up. The buy order at step ${TU_CHOI1} is rejected, but the bot remembers it as filled, so at step ${LECH} it sells something it doesn’t have. The account goes short and ends the day at ${signed(KQ.lai, 1)} points.`,
];
export const NHAN = {
  ten: 'Animation: three bugs Python doesn’t report', gia: 'VN30 futures price, points', tb: 'the bot’s average', mua: 'bot buys', ban: 'bot sells', treo: 'bot hangs here', nhip: 'step',
  lan: { nho: 'What the bot thinks', that: 'The real account' }, giu: (v) => (v === 0 ? 'nothing' : v > 0 ? `long ${v}` : `short ${-v}`), tuChoi: 'buy order rejected',
};
