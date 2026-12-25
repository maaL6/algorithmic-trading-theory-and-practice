import { num } from '../../core/format.js';
import { CO1, DAI1, GOM, HAI, LENH, P0, P1 } from './canh.js';

const [that, nham] = HAI;
export const CHU = [
  `One hour has ${num(LENH.length)} orders, stacked in ${P0}-second rows. Take away every other size and keep only the ${GOM.length} orders for ${CO1} shares, and the dots are still scattered everywhere.`,
  `Now stretch each row to exactly ${P1} seconds. The hidden buyer sends an order every ${P1} seconds, so those dots land in the same place and form a column: ${DAI1.dem} orders in the yellow band, against about ${num(DAI1.cho)} by chance.`,
  `Wait one more hour to check. The buyer’s column still gets ${that.gio[1].dem} orders. Nobody is hiding in the second stock. Its most suspicious interval had ${nham.gio[0].dem} orders in the band, and an hour later ${nham.gio[1].dem ? `only ${nham.gio[1].dem} are left` : 'there are none'}.`,
];
export const NHAN = {
  ten: 'Animation: a repeating order stands out from the crowd', lenh: (n) => `${n} orders of all sizes`, cung: (n, co) => `${n} orders for ${co} shares`, hang: (p) => `${p}-second rows`, trongDai: (n) => `${n} in one column`,
  ma: { that: 'First stock', nham: 'Second stock' }, nhip: (co, p) => `${co} every ${p} seconds`, gioNay: (n) => `this hour: ${n}`, gioSau: (n) => `next hour: ${n}`, dangCho: 'next hour',
};
