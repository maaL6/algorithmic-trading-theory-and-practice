import { num, pct } from '../../core/format.js';
import { NGUONG_MUA, NHIN } from './canh.js';

const [a, b] = NHIN;
const phien = (n) => (n === 1 ? 'just one session' : `${n} sessions`);
export const CHU = [
  'Good news doesn’t reach everyone at once. Those who hear it early buy first, and the others buy later, so the buying goes on for a while and lifts the price step by step. Once everyone has bought, nobody is left to push it higher.',
  `The algorithm only sees prices. It compares today’s price with the one ${a.N} sessions ago. If it’s more than ${pct(NGUONG_MUA)} higher, it buys. If it’s lower, it sells. On FPT it bought at ${num(a.mua)}, sold at ${num(a.ban)} and made ${pct(a.ret, 1)} after fees.`,
  `Look back ${b.N} sessions instead, and it buys ${phien(b.t0 - a.t0)} later, but the price is already ${num(b.mua)}. It also sells later and gets only ${num(b.ban)}. The uptrend is the same, and this time it loses ${pct(-b.ret, 1)}.`,
];
export const NHAN = {
  ten: 'Animation: a price trend and the late buyer', tin: 'News spreads, and price climbs in steps', som: 'hear it early', muon: 'hear it late', het: 'nobody left to buy',
  nhin: (n) => `Compared with ${n} sessions ago`, truc: 'FPT price, thousand VND', mua: (x) => `buy ${x}`, ban: (x) => `sell ${x}`, lai: (x) => `gain ${x}`, lo: (x) => `loss ${x}`,
};
