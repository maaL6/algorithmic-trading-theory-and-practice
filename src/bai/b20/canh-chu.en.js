import { num } from '../../core/format.js';
import { BTC, CHAM, DU, HAI, SO_LUOT, soLo } from './canh.js';
import { rong } from './mo-phong.js';

export const CHU = [
  `You buy a stock in New York and sell the same stock in London at the same moment. The gap is ${num(HAI.ho * 100, 1)}%, and ${num(DU * 100, 1)}% is left after costs. At the end of the day, shares and cash move back, so you can go again tomorrow.`,
  `Bitcoin costs ${num(BTC.ho * 100)}% more in South Korea. You buy in the US, send the coins over and sell them, up ${num(rong(BTC) * 100, 1)}% on paper. But the cash can’t leave the country, so your desk is out of money after one trade.`,
  `Back to the ${num(HAI.ho * 100, 1)}% gap, but now the sell order goes out late. Price keeps moving while you wait. At ${CHAM[0] / 60} minutes late, ${soLo(CHAM[0])} of ${SO_LUOT} trades lose money. At 1 hour, it’s ${soLo(CHAM[1])}.`,
];
export const NHAN = {
  ten: 'Animation: two places, two prices, and whether the cash comes back', chenh: (x) => `${x}% gap`, hai: ['New York', 'London'], btc: ['US', 'South Korea'], hang: { hai: 'stock', btc: 'BTC' }, tien: 'cash', mua: 'buy', ban: 'sell',
  sauPhi: 'After costs', trenGiay: 'On paper', tienDau: 'The desk’s cash', ve: 'is back', ket: 'is stuck', sau: (x) => `Sell order ${x} late`, giay: (x) => `${x} s`, phut: (x) => `${x} min`, truc: 'profit per trade', lo: (x) => `${x} lose money`, tren: (x) => `out of ${x} trades`,
};
