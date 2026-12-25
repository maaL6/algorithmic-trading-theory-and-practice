import { num } from '../../core/format.js';
import { NAM, SO, TONG } from './canh.js';

export const CHU = [
  `The price over ${SO} sessions of the simulated year, picked to show the problem clearly. Whether foreign investors were net buyers is only known at 15:00, so each number belongs at the end of its session.`,
  `The same-day backtest drags that number back to 9:00 and trades on it. It knows what the afternoon will bring, so it makes ${num(TONG.ngay, 1)} million VND here and ${num(NAM.ngay)} million over the year. In real life nobody could place these orders.`,
  `Put the numbers back at 15:00 and the earliest you can trade is the next morning. With the same ${SO} sessions and the same numbers, you now lose ${num(-TONG.mai, 1)} million, and ${num(-NAM.mai)} million over the year.`,
];
export const NHAN = { ten: 'Animation: using an end-of-day number in the morning', dau: ['Foreign flow', 'Used from 9:00', 'Used the next day'], trieu: (x) => `${x} million`, mua: 'buy', ban: 'sell', truc: 'P&L after costs, million' };
