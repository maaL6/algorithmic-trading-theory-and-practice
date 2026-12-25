import { num, pct } from '../../core/format.js';
import { N1, N2, TANG, TB } from './canh.js';
import { DAO, LECH, MOC, NGUOC, SO_TT } from './mo-phong.js';

const p = (n) => pct(NGUOC[n] / SO_TT, NGUOC[n] < 10 ? 1 : 0);
export const CHU = [
  `Each block is one past five-day rise, placed by what happened over the next five days. In the first ${N1} cases, ${TANG} kept rising, and the average is +${num(TB[0], 1)}%. Anyone would want to follow the trend.`,
  `Keep going to ${N2} cases and the average slips across zero to −${num(-TB[1], 1)}%. The true drift is only ${num(LECH, 1)}%, while single cases swing by about ${DAO}%, so a few cases can’t show it.`,
  `Repeat this in ${num(SO_TT)} markets. With ${N1} cases, ${p(N1)} of the markets point the wrong way. With ${MOC[2]} cases it’s ${p(MOC[2])}, and with ${N2} it’s only ${p(N2)}.`,
];
export const NHAN = {
  ten: 'Animation: why 20 similar cases are too few', lan: (n) => `${n} similar cases`, tang: (n) => `${n} kept rising`, tb: (x) => `average ${x}`,
  nghin: (a, n) => `${a} markets, ${n} cases each`, sai: 'wrong way', dung: 'right way',
};
