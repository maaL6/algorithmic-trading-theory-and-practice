import { num, pct } from '../../core/format.js';
import { BC, LC, LD, NGUOI, NHU, SHARPE } from './canh.js';
import { HO_SO } from './mo-phong.js';

const { B, C, D } = HO_SO;
export const CHU = [
  `By return alone, A and B are the same and C is on top. Spread them out by volatility and the four move apart. A steeper line means a higher Sharpe ratio: ${num(SHARPE.B, 2)} for B, only ${num(SHARPE.C, 2)} for C and ${num(SHARPE.A, 2)} for A.`,
  `Let B borrow to trade bigger. At ${num(LD)}x leverage, B turns into D and returns ${pct(D.lai)}. At ${num(LC, 2)}x, B returns ${pct(C.lai)} just like C, but with ${pct(BC.sd)} volatility instead of ${pct(C.sd)}.`,
  `Let ${num(NGUOI)} people trade by tossing a coin. ${NHU.C} of them win at least ${C.thang} out of ${C.lenh} like C, so C may just be lucky. Only ${NHU.B} win at least ${B.thang} out of ${B.lenh} like B.`,
];
export const NHAN = {
  ten: 'Animation: return, risk and luck in four proposals', lai: 'Return per year', dao: 'Volatility per year', haiHoSo: 'A and B', doc: 'numbers show the Sharpe ratio', vay: (x) => `${x}x leverage`, bLai: (a, b) => `B: return ${a}, volatility ${b}`,
  nguoi: (n) => `${n} people`, nhu: (a, b, k) => `won at least ${a} of ${b} trades, like ${k}`, motO: 'Each square is one person tossing a coin',
};
