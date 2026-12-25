import { num, pct } from '../../core/format.js';
import { GIA, kqXao, LAN, MA } from './canh.js';
import { DEM, LECH, PHIEN, SO_XAO } from './mo-phong.js';

const p = (x) => pct(x, 1);
export const CHU = [
  `These ${GIA.length} stocks are completely random, with a new number drawn every session. Yet after ${PHIEN} sessions, ${DEM.up} are up more than ${pct(LECH)} and ${DEM.down} are down more than ${pct(LECH)}. A big move doesn’t prove there’s a pattern.`,
  `This is ${MA}’s real price, with the rule “if the price rose today, hold the stock tomorrow.” It makes ${p(LAN[0].lai)}. Shuffle the sessions like cards and any pattern is gone, yet the rule still makes ${p(LAN[1].lai)}, then ${p(LAN[2].lai)}.`,
  `Out of ${num(SO_XAO)} shuffles, ${kqXao().hon} match or beat the real price. Statisticians usually want fewer than ${SO_XAO * 0.05}, so this ${p(LAN[0].lai)} profit can’t be told apart from luck yet.`,
];
export const NHAN = {
  ten: 'Animation: shuffling sessions to test a rule', tram: (n, k) => `${n} random stocks, session ${k}`, tang: (n) => `${n} up`, giam: (n) => `${n} down`,
  that: `${MA}, real price`, lan: (n) => `Shuffle ${n}`, luat: (x) => `rule: ${x}`, giu: 'Bright bars: sessions the rule holds the stock',
  daXao: (n) => `${n} shuffles`, hon: (n) => `${n}`, bangHoacHon: 'match or beat it', giaThat: (x) => `real price ${x}`,
};
