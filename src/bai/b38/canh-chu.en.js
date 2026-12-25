import { num } from '../../core/format.js';
import { HAY, KQ, LENH } from './canh.js';
import { HEN, SO_LOC, SO_PHIEN, thuaLien } from './mo-phong.js';

const n = (x) => num(x, 1), con = SO_PHIEN - HEN, lien = thuaLien(LENH.slice(0, HEN));
export const CHU = [
  `Each bar is the profit or loss of one paper trading session. After ${HEN} sessions, the algorithm is ${KQ.dau < 0 ? 'down' : 'up'} ${n(Math.abs(KQ.dau))} million VND and has just lost ${lien} trades in a row. This is when you want to change the rules.`,
  `Try ${SO_LOC} filters on those same ${HEN} sessions. Each one skips a few trades at random. Filter number ${HAY + 1} happens to skip many of the losers, so a loss of ${n(-KQ.dau)} million turns into a gain of ${n(KQ.dauLoc)} million.`,
  `Over ${con} new sessions the filter loses its touch: a gain of ${n(KQ.sauLoc)} million with it, ${n(KQ.sau)} million without. It only improved the sessions it had seen. If you change the rules, start counting again from session 1.`,
];
export const NHAN = {
  ten: 'Animation: adding a filter partway through', dau: [`The first ${HEN} sessions`, `${SO_LOC} filters on sessions already seen`, `The same filter on ${con} new sessions`], chuaChay: 'not run yet', tong: 'Total profit or loss', trieu: (x) => `${x} million`, thua: `${lien} losses in a row`,
  moiDai: 'Each row is a filter, gaps are skipped trades', daThay: (x) => `${x} sessions seen`, moi: (x) => `${x} new sessions`, khong: 'no filter', co: 'with the filter',
};
