import { num } from '../../core/format.js';
import { CAT4, CO, DAU, DUOC, KHONG, PHI, THUA1 } from './canh.js';
import { CHOT_LOI } from './mo-phong.js';

export const CHU = [
  `His first ${DAU} trades. Each one closes at a ${CHOT_LOI}-point profit, or ${num(DUOC, 2)} after ${num(PHI, 2)} points of fees and slippage. Nothing stops the price on the way down, so trade ${THUA1 + 1} drifts until the close and loses ${num(-KHONG.kq[THUA1], 2)}.`,
  `Keep going to trade ${KHONG.n}. The ${KHONG.thang} wins add up to ${num(KHONG.duoc, 1)} points, but just ${KHONG.thua} losses take ${num(-KHONG.mat, 1)}. The 100 million VND is down to ${num(KHONG.con, 1)}, too little margin for another trade.`,
  `Now add a ${CAT4}-point stop-loss on the same prices. No loss is bigger than ${num(-CO.te, 2)} points, but there are ${CO.thua} of them, so only ${num(CO.con, 1)} million is left. A stop-loss prevents the huge loss. The profit has to come from the signal.`,
];
export const NHAN = {
  ten: 'Animation: trading without a stop-loss', gia: (n) => `Price after entry, ${n} trades`, chot: (x) => `take profit at +${x} points`, thang: (n) => `${n} ${n === 1 ? 'win' : 'wins'}, points`, thua: (n) => `${n} ${n === 1 ? 'loss' : 'losses'}, points`,
  khong: 'No stop-loss', co: (x) => `${x}-point stop-loss`, trieu: (x) => `${x} million`,
};
