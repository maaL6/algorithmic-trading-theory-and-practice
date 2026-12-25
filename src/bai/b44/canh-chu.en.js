import { num, pct } from '../../core/format.js';
import { DAY, DINH, DUOI, GO, MDD, SUT_GIA } from './canh.js';
import { GIA, HINH18, maxDrawdown } from './mo-phong.js';

const m = maxDrawdown(HINH18), sau = m.from + 4; // the second peak in Figure 18
export const CHU = [
  `You paid ${num(GIA[0])}, but once the price reached ${num(DINH)}, all ${num(DINH)} was yours. Falling to ${num(DAY)} loses ${num(DINH - DAY)} out of ${num(DINH)}, which is ${pct(SUT_GIA, 2)}. A drawdown is always divided by the peak.`,
  `The dotted line is the highest level so far. The bounce in month 4 never clears it, so it’s all one drawdown, ${pct(MDD, 2)} at its deepest. The later drop from ${num(HINH18[sau])} to ${num(HINH18[sau + 1])} is only ${pct(DUOI[sau + 1], 1)}.`,
  `To get back to the peak, you only have the white part left to work with. Lose ${pct(MDD, 2)} and you need a ${pct(GO[0].lai, 2)} gain. Lose ${pct(GO[1].mat)} and you need ${pct(GO[1].lai)}. Lose ${pct(GO[2].mat)} and you need ${pct(GO[2].lai)}.`,
];
export const NHAN = {
  ten: 'Animation: measuring a drawdown from peak to low', gia: 'Price, thousand VND', phep: (a, b) => `${a} lost out of ${b}`,
  von: 'Capital over eight months, million VND', duoi: 'Below the peak', thang: 'month', go: 'Capital left, and what must be regained', mat: (x) => `lose ${x}`, lai: (x) => `gain ${x}`,
};
