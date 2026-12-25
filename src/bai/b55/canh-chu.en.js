import { num, pct } from '../../core/format.js';
import { hetTien, NGUOC, TB, VON, VON_DU, XUOI } from './canh.js';
import { NAM, SACH } from './mo-phong.js';

export const chu = () => [
  `You start with ${num(VON, 2)} billion VND and average ${pct(TB)} a year. If every year made exactly ${SACH.lai}%, capital would stay on the yellow line. Here good and bad years mix, you withdraw every year, and year ${XUOI.can} empties the account.`,
  `The same ${NAM} returns, in reverse order. The big years come first, so there’s more capital by the time the losses arrive. After ${NAM} years, ${num(NGUOC.von[NAM], 1)} billion in today’s money is left, with exactly the same average return.`,
  `Nobody knows which order they’ll get. With ${num(VON, 2)} billion, ${hetTien(VON)} out of 100 people run out within ${NAM} years. With ${num(VON_DU, 1)} billion only ${hetTien(VON_DU)} do, because a bigger cushion survives a few bad years at the start.`,
];
export const NHAN = {
  ten: 'Animation: the order of good and bad years decides who runs out', lai: 'Return each year', lai2: 'Returns, order reversed', tb: (x) => `average ${x}`, von: 'Capital, billion VND', nam: 'year',
  can: (n) => `out in year ${n}`, con: (x) => `${x} billion left`, vonLa: (x) => `${x} billion VND`, het: (n) => `${n} people run out`, moiHinh: (n) => `Gray figures ran out. It was ${n} at the start`,
};
