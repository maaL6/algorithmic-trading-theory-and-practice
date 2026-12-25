import { num, signed } from '../../core/format.js';
import { TONG } from './canh.js';
import { NGUONG, rong } from './mo-phong.js';

export const CHU = [
  `Put all nine stocks on the scale, net buying on the right and net selling on the left. The right side is ${num(TONG[0])} billion VND heavier, exactly the number in the news, so the algorithm would buy.`,
  `But H isn’t in the VN30, so it doesn’t move the futures at all. Lift off H’s ${num(rong('h'))} billion and the scale tips to the selling side, at ${signed(TONG[1])} billion. That’s within ${NGUONG} billion, so the algorithm stays out.`,
  `G just left the index and K isn’t in it either, so lift them off too. What’s left are the stocks VN30 futures really follow: ${signed(TONG[2])} billion. The order has flipped from buy to sell.`,
];
export const NHAN = { ten: 'Animation: which stocks you add up decides the order', tong: 'Total so far', ty: (x) => `${x} billion`, lenh: { ban: 'sell', ngoai: 'stay out', mua: 'buy' } };
