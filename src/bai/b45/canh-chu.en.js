import { money, num } from '../../core/format.js';
import { DESKS, EX, losers } from '../../sim/kelly.js';
import { CAO, CAP, dienHinh, KELLY, THANG, THUA } from './canh.js';

const tien = (L) => money(dienHinh(L) * 100e6);
export const chu = (g) => [
  `At ${CAO}x leverage, one win turns 100 million VND into ${num(THANG * 100)} million, and the loss that follows leaves ${num(THANG * THUA * 100, 2)}. The gap is tiny, but after ${num(CAP)} such pairs only ${num(dienHinh(CAO) * 100, 1)} million is left.`,
  `Each dot is one desk after ${num(EX.trades)} trades, and the white line is the typical desk. As leverage goes from 1x to ${num(KELLY, 2)}x, the typical desk climbs from ${tien(1)} to ${tien(KELLY)}. That is the peak.`,
  `Past the peak you make less and still risk more: losing desks go from ${losers(KELLY)} to ${losers(CAO)} out of ${DESKS}. ${Math.abs(g - KELLY) < 0.35 ? 'Your choice sits right at the peak.' : g > KELLY ? 'Your choice was already past the peak.' : 'Your choice was short of the peak.'}`,
];
export const NHAN = {
  ten: 'Animation: why going past the peak loses money', trieu: (x) => `${x} million`, cap: (n) => (n === '1' ? 'one win, one loss' : `after ${n} pairs of one win and one loss`),
  truc: (d) => ['1M', '10M', '100M', '1B', '10B', '100B'][d + 2], ban: 'your pick', lev: (x) => `${x}x leverage`, lo: (n) => `${n} desks losing`,
};
