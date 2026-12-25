import { num, pct } from '../../core/format.js';
import { CAT, GIU, LAN1 } from './canh.js';
import { HONG, MUA, THAT } from './mo-phong.js';

const l = LAN1.lenh[0];
export const CHU = [
  `Think of the price as tied to the value by a spring: the further it strays, the harder it’s pulled back. While the value stays at ${num(THAT)}, the algorithm buys at ${num(l.mua)}, sells at ${num(l.ban)} and makes ${pct(LAN1.ret, 1)} after fees.`,
  `At another company, the true value drops to ${num(HONG)}, and the spring now pulls the price toward that new level. The algorithm doesn’t know. It still compares with ${num(THAT)}, so the more the price falls, the cheaper it looks.`,
  `That’s why a stop-loss doesn’t help. After each cut the price is still below ${num(MUA)}, so the algorithm buys again. All ${num(CAT.lenh.length)} trades lose, ${pct(-CAT.ret, 1)} in total. Buying once and holding loses ${pct(-GIU.ret, 1)}.`,
];
export const NHAN = {
  ten: 'Animation: price pulled back to value', dau: ['The value stays the same', 'The true value has dropped', 'Cut at 10%, then buy again'], truc: 'Price, thousand VND',
  nghi: (x) => `still compares to ${x}`, that: (x) => `true value ${x}`, mua: (x) => `buy ${x}`, lai: (x) => `gain ${x}`, lo: (x) => `loss ${x}`, soLo: (n) => `losing trades: ${n}`,
};
