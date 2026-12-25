import { num } from '../../core/format.js';
import { CHON, DINH, NEN, THEM } from './canh.js';
import { GIEO, TOI_DA } from './mo-phong.js';

const s2 = (x) => num(x, 2), c = THEM.find((b) => b.j === CHON);
export const CHU = [
  `The algorithm already has two real rules and a training Sharpe of ${s2(NEN.hl)}. The machine tries ${THEM.length} meaningless rules one by one and keeps the best. With that many tries, one of them is bound to fit by luck: ${s2(c.hl)}.`,
  `Now run the same ${THEM.length} rules on the next year. They mean nothing, so adding any of them lowers the score. The rule the machine picked drags the Sharpe from ${s2(NEN.ns)} down to ${s2(c.ns)}. It only fit the noise in the training set.`,
  `On average over ${num(GIEO.SO_VAN)} rounds, going up to ${TOI_DA} rules lifts the training Sharpe to ${s2(GIEO.hl[TOI_DA - 1])}. The next year does best with ${DINH + 1} rules, at ${s2(GIEO.ns[DINH])}, then falls to ${s2(GIEO.ns[TOI_DA - 1])}. That gap is overfitting.`,
];
export const NHAN = {
  ten: 'Animation: why adding rules leads to overfitting', dau: ['Scored on the training set', 'Run on the next year', 'More rules, a wider gap'], chon: (x) => `The machine picks “${x}”`, truoc: (x) => `before adding ${x}`,
  truc: ['Sharpe after adding each rule', 'Next-year Sharpe for each rule', 'Sharpe by number of rules'], training: 'training set', namSau: 'next year',
};
