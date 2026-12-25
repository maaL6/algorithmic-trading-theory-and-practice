import { num } from '../../core/format.js';
import { DOC, LECH, TIN } from './canh.js';
import { LUOT, SO_PHIEN } from './mo-phong.js';

export const CHU = [
  'The buy order fills, and both sides show 1 contract. The sell order doesn’t fill, but the software treats every order it sends as done. It shows 0 while the account still holds 1.',
  `Nobody tells the software, so the gap stays and new ones pile on top. After ${LUOT} round trips, with ${TIN.hutMua} buys and ${TIN.hutBan} sells missed, the account is short ${num(-TIN.cuoi)}. Out of ${SO_PHIEN} sessions, ${LECH} end out of sync.`,
  `Same session, but now the software asks what the account holds before each order and sends only what’s missing. ${DOC.hutMua + DOC.hutBan} orders still miss, but the gaps no longer pile up and the day ends at 0.`,
];
export const NHAN = {
  ten: 'Animation: what the software thinks and what the account holds', nghi: 'Software', that: 'Account', mua: 'Buy 1', ban: 'Sell 1', hut: '✕ not filled', hoi: 'What do I hold?', khop: 'in sync', lech: 'out of sync',
  truc: 'Account after each round trip', luot: (n, m) => `${n} of ${m}`, vach: 'yellow line: should be back at 0',
};
