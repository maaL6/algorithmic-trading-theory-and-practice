import { num } from '../../core/format.js';
import { BIEN, HON } from './canh.js';
import { chanBan, chanMua, HD, tienCoc, tong } from './mo-phong.js';

const c = tienCoc(BIEN);
export const CHU = [
  `The market falls ${num(BIEN * 100)}%, then rises ${num(BIEN * 100)}%. The two legs always move in opposite directions, so the total stays put at +${num(tong(BIEN, HON, 1, HD))} million VND.`,
  `Now the market holds still, and only the basket changes, from ${num(HON * 100)} percentage points ahead of the market to ${num(HON * 100)} behind. The total goes from +${num(tong(BIEN, HON, 1, HD))} to −${num(-tong(BIEN, -HON, 1, HD))} million.`,
  `When the market rises, the basket gains ${num(chanMua(BIEN, HON))} million, but that money is still in the shares. The futures account loses ${num(-chanBan(BIEN, HD))} million of margin, and you have to add ${num(c.nop)} million in cash.`,
];
export const NHAN = {
  ten: 'Animation: the two legs offset each other', thiTruong: (x) => `Market ${x}%`, ro: (x) => `Basket vs. market ${x} pts`, long: 'Long leg', short: 'Short leg', tong: 'Total',
  coPhieu: 'Gain in shares', taiKhoan: 'Futures margin', can: (x) => `${x} million needed`, con: (x) => `${x} million left`, thieu: (x) => `${x} short`,
};
