import { num } from '../../core/format.js';
import { NAMS } from './canh.js';

const [a, b] = NAMS.map((n) => Object.fromEntries(n.luat.map((l) => [l.id, num(l.con)])));
export const CHU = [
  'Three rules look at the same price. If it was above the SMA yesterday, price momentum buys today and mean reversion sells, so those two are always on opposite sides. Grid also trades against the move, but a third of the money at a time.',
  `In a sideways year, the price keeps coming back. Momentum follows each move just as it turns, and 100 million VND shrinks to ${a['quan-tinh']}. Mean reversion and grid bet on the return and end with ${a['hoi-quy']} and ${a.luoi} million.`,
  `In a trending year, a move keeps going. The same three rules now do the opposite: momentum reaches ${b['quan-tinh']} million, mean reversion is down to ${b['hoi-quy']} and grid to ${b.luoi}. What matters is whether a rule meets its kind of market.`,
];
export const NHAN = {
  ten: 'Animation: three rules on the same price', gia: (n) => `Price, ${n} days`, luat: { 'quan-tinh': 'Price momentum', 'hoi-quy': 'Mean reversion', luoi: 'Grid' }, chuGiai: 'white long, gray short',
  nam: { ngang: 'A sideways year', xuhuong: 'A trending year' }, phien: (x) => `day ${x}`, trieu: (x) => `${x} million`,
};
