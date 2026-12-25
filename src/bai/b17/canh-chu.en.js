import { num } from '../../core/format.js';
import { motVong, SAT, so, XA } from './canh.js';
import { PHI, PHIEN } from './mo-phong.js';

export const chu = () => {
  const { xa, sat, chieu } = so();
  return [
    `A quiet session. A buyer fills your sell order, then a seller fills your buy order. You earn the whole ${num(2 * XA, 1)}-point spread and keep ${num(motVong(XA), 2)} after a ${num(PHI, 2)}-point fee. The average session makes ${num(xa.tong, 1)} points.`,
    `Closer to the mid price you get far more fills, ${num(sat.khop)} a session instead of ${num(xa.khop)}. But the spread is now only ${num(2 * SAT, 1)} points, less than the ${num(PHI, 2)}-point fee, so every extra fill adds to the loss.`,
    `In a one-sided session, buyers outnumber sellers ${num(PHIEN.chieu.mua / PHIEN.chieu.ban)} to 1, so almost only your sell orders fill. You end up ${num(-chieu.om)} contracts short while price climbs ${num(chieu.gia, 1)} points, and lose ${num(-chieu.tong)} points even with the spread.`,
  ];
};
export const NHAN = {
  ten: 'Animation: two orders around the mid price', cach: (x) => `${x} points from the mid price`, mid: 'mid price', ban: (x) => `you sell ${x}`, mua: (x) => `you buy ${x}`, khachMua: 'buyers', khachBan: 'sellers', phi: 'fee',
  khop: (x) => `${x} fills a session`, diem: (x) => `${x} points`, chieu: 'One-sided session', giu: 'holding', short: (x) => `${x} short`,
};
