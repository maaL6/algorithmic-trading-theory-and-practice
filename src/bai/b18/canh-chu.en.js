import { num, pct } from '../../core/format.js';
import { CAN, DUOC, HOA, LENH, LIEN, MAT, P, thang, TRAM } from './canh.js';
import { BOT, DAU } from './mo-phong.js';

export const CHU = [
  `The take-profit is only ${BOT.loi} point away, the stop-loss is ${BOT.lo}. A random price reaches the nearer level first in ${pct(P)} of trades, as in ${LENH.filter(thang).length} of these ${DAU}. Winning all ${DAU} in a row still has a ${pct(LIEN)} chance.`,
  `After the fee, each win earns only ${num(DUOC, 2)} points. It takes ${CAN} wins to collect ${num(CAN * DUOC, 1)} points, and then a single loss of ${num(MAT, 1)} points takes it all back.`,
  `Add up 100 trades: ${TRAM.thang} wins can’t cover ${TRAM.thua} losses. The gap is ${num(TRAM.phi)} points, exactly what the fees cost. With these two levels, the bot has to win ${pct(HOA, 1)} of its trades to break even.`,
];
export const NHAN = {
  ten: 'Animation: a close take-profit and a distant stop-loss', gia: (n) => `Price during ${n} trades, in points`, thang: (n) => `${n} won`, thua: (n) => `${n} lost`, tp: 'take-profit', sl: 'stop-loss',
  congDon: 'Running profit after fees, points', lenhThang: (n) => `${n} ${n === 1 ? 'win' : 'wins'}`, motThua: '1 loss', tram: 'Result of 100 trades, points', lenhThua: (n) => `${n} losses`, thieu: 'short',
};
