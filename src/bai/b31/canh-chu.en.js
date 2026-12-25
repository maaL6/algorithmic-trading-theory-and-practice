import { pct, signedPct } from '../../core/format.js';
import { KHOE, KY, LO, N, NHAT, TOP } from './canh.js';
import { NHIEU_VAN } from './mo-phong.js';

const p = (x) => signedPct(x);
export const CHU = [
  `Each line is one parameter set, and inside it is only a coin toss. The first set makes ${pct(KY[0].trong)} a year. After ${N} sets in round 1, the best one shows ${p(NHAT.trong)}. Averaged over many rounds, it’s ${pct(NHIEU_VAN.trong300)}.`,
  `On out-of-sample data the coins are tossed afresh. The best set stops climbing and comes in at ${p(NHAT.kin)}, and ${LO} of the top ${TOP.length} sets lose money.`,
  `Your assistant looks at all ${TOP.length} and picks the best out-of-sample result, ${p(KHOE.kin)}. A year later it has made only ${p(KHOE.sau)}. Each line climbs only in the stretches that were used to pick it.`,
];
export const NHAN = {
  ten: 'Animation: picking the best of 300 random sets', thu: (n) => `${n} ${n === '1' ? 'set' : 'sets'} tried`, nhat: 'The best set', khoe: 'Your assistant’s pick', nam: 'return per year', doan: ['in-sample', 'out-of-sample', 'a year later'], lo: [(a, b) => `${a} of ${b}`, 'lose money'],
};
