import { num } from '../../core/format.js';
import { BAN, CAN, MAT } from './canh.js';
import { E_BOT, XAC_NHAN } from './mo-phong.js';

export const CHU = [
  `Fake news: price falls for 3 minutes, then recovers fully. A bot that sells right away fills after a ${num(BAN, 1)}% drop, has to buy back later, and loses ${num(-MAT.ban.gia, 1)} million VND. Waiting costs nothing.`,
  `Real news: price never comes back. Selling right away still costs only ${num(-MAT.ban.that, 1)} million. Wait for a second source, and price is already down ${num(XAC_NHAN, 1)}%, so you lose ${num(-MAT.cho.that, 1)} million.`,
  `So how reliable must the news be before selling at once pays? If the bot fills at −${num(E_BOT[0], 1)}%, ${CAN[0]} out of 100 stories must be real. A slow bot that fills at −${num(E_BOT[2], 1)}% needs ${CAN[1]}.`,
];
export const NHAN = {
  ten: 'Animation: sell on the news or wait for confirmation', gia: 'If the news is fake, price change in %', that: 'If the news is real, price change in %', ban: 'bot sells', nguonHai: 'second source', banNgay: 'Sell at once', cho: 'Wait for a second source',
  trieu: (x) => `${x} million`, can: (n) => `${n} real stories needed`, nhanh: 'before a fast bot should sell at once', cham: 'before a slow bot should sell at once', motO: 'Each square is one story, 100 in all',
};
