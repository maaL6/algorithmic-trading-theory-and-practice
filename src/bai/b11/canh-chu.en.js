import { pct } from '../../core/format.js';
import { CACH, DO, SANG } from './canh.js';
import { KIEM, MAY, TUAN } from './mo-phong.js';

const [a, b] = SANG;
export const CHU = [
  `You have ${TUAN} weeks, and each backtest takes ${KIEM}. Test all ${CACH[0]} ideas and there’s no time to study any of them. Study each one for ${b.tuan} weeks first, and you can test only ${CACH[1]}.`,
  `Out of ${DO} ideas nobody studied, ${a.tot} is good. The backtest also lets ${pct(MAY)} of the bad ones through by luck, so ${a.dat} pass and only ${a.tot} is really good. From the backtest alone, you can’t tell which.`,
  `Study first, and ${DO} ideas include ${b.tot} good ones. With the same backtest, ${pct(b.that)} of those that pass are really good. Over the year, testing ${b.n} gives you a ${pct(b.coHoi)} chance of finding at least one. Testing ${a.n} gives you ${pct(a.coHoi)}.`,
];
export const NHAN = {
  ten: 'Animation: study first or test everything', lich: (n) => `Your ${n} weeks`, tuan: (x) => `week ${x}`, xong: (n) => `${n} ${n === 1 ? 'idea' : 'ideas'} tested`, tim: (n) => (n ? `${n} weeks of study` : 'no study'), timHieu: 'study', backtest: 'backtest',
  doVao: (n, w) => (w ? `${n} ideas, studied for ${w} weeks` : `${n} ideas, not studied`), dat: (n) => `${n} pass`, phan: (x) => `${x} good`, that: (a, b) => `${a} really good (white), ${b} lucky (gray)`,
};
