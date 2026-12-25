import { num, pct } from '../../core/format.js';
import { BANG, CAN, DUOC, LUOT, MAT, THUC, TP } from './canh.js';
import { CAT, PHI, SO_NGAY } from './mo-phong.js';

const thang = LUOT.filter((v) => v.thang).length, lo = BANG.map((b) => -b.moiVong);
export const CHU = [
  `Stop-loss ${CAT} points, take-profit ${TP} points, costs ${PHI} point. A win leaves you ${num(DUOC)} points and a loss takes ${num(-MAT)}, because you pay the costs on losing trades too.`,
  `The take-profit is ${TP} points away and the stop-loss only ${CAT}, so price tends to hit the stop first. Just ${thang} of the first ${LUOT.length} trades win. Over all ${SO_NGAY} days you win ${pct(THUC)}, but you need ${pct(CAN)} to break even.`,
  `Move the take-profit further out and you need fewer wins, but you also get fewer. Without a trend, every setting loses between ${num(Math.min(...lo), 1)} and ${num(Math.max(...lo), 1)} points a trade, roughly the costs.`,
];
export const NHAN = {
  ten: 'Animation: adding costs to the take-profit still loses', motLan: 'One win and one loss (points)', phi: (x) => `cost ${x}`, truPhi: 'bars: what’s left after costs', nhieuLan: (n) => `The first ${n} trades (points)`,
  thang: (n) => `${n} ${n === 1 ? 'win' : 'wins'}`, thua: (n) => `${n} ${n === 1 ? 'loss' : 'losses'}`, tong: (a, b) => `need ${a} wins, get ${b}`, truc: 'Win rate', trucX: 'take-profit, points', can: 'needed to break even', thuc: 'actual',
};
