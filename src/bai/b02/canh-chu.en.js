import { num, pct } from '../../core/format.js';
import { A, B, dem, GIONG_A, NGHIN, SO } from './canh.js';

const a = pct(A.thang / A.n), b = pct(B.thang / B.n);
export const CHU = [
  `Let ${SO} coins do the trading. After ${A.n} trades, ${dem(GIONG_A)} of them have also won ${a} or more, just like A. Out of 1,000 coins, about ${NGHIN.a} would do that well.`,
  `Keep flipping the same coins, up to ${num(B.n)} trades. The whole bunch closes in on 50%, including the ones that started at ${a}. That is the law of large numbers.`,
  `Zoom in on the end. At trade ${num(B.n)}, no coin is at ${b} like B. Only about ${NGHIN.b} coins in 1,000 would get that far, so B’s result is hard to put down to luck.`,
];
export const NHAN = {
  ten: 'Animation: 60 coins trading, and the law of large numbers', truc: 'Win rate', sau: (n) => `after ${n} trades`, soLenh: 'Number of trades', a: (x) => `A ${x}`, b: (x) => `B ${x}`, bang: (n, m) => `${n} of ${m} coins`,
};
