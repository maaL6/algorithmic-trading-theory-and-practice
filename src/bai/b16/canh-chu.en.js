import { num, pct } from '../../core/format.js';
import { CAN, D, DUOC, GIA, LAN, M, MAT, O } from './canh.js';

export const CHU = [
  `After the news, B’s price moves from ${num(D)} toward the offer at ${num(O)}. At ${num(M)} it has already covered ${num(MAT)} VND, which leaves only ${num(DUOC)} VND for anyone who buys now.`,
  `If the deal fails, you lose the whole red part, ${num(MAT)} VND. If it goes through, you gain only the green part, ${num(DUOC)}. It takes ${LAN} wins to cover one loss, so ${LAN} deals out of ${LAN + 1} must succeed, or ${pct(CAN[0])}.`,
  `Whatever share of the road is red, that’s how sure you need to be. Buy at ${num(GIA[1])} and you need ${pct(CAN[1])}. At ${num(GIA[2])} you need ${pct(CAN[2])}. As more people hear the news, the price climbs and a profit gets harder.`,
];
export const NHAN = {
  ten: 'Animation: the break-even point of a merger trade', duong: 'Stock B’s price after the news', sauLan: 'How many wins cover one loss?', can: 'How sure you must be to break even',
  doBe: (x) => `${x}, deal fails`, thanh: (x) => `deal closes, ${x}`, daDi: (p) => `${p} of the way`, con: (x) => `already covered, only ${x} VND left`, motLan: (x) => `lose ${x}`, hoaVon: (n, x) => `${n} gains of ${x} break even`,
  mua: (x) => `buy at ${x}`, matDo: 'red: you can lose', duocXanh: 'green: you can gain',
};
