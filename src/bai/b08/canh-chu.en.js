import { num, pct } from '../../core/format.js';
import { DEU, GAP, PHIEN } from './canh.js';
import { VANG_TU } from './mo-phong.js';

const ty = (x) => num(x / 1e9, 1);
export const CHU = [
  `Gray is what everyone else trades each session, and white is you. Buy in a rush and you are as big as all of them combined. Price jumps, and you pay ${ty(GAP.them)} billion VND extra.`,
  `Spread the same shares evenly over ${PHIEN} sessions (TWAP), and each slice is only ${pct(DEU.ty[0][1] / 100)} of what they trade. Your fill price barely moves.`,
  `From session ${VANG_TU}, the gray columns are cut in half. Your slice hasn’t changed, but it’s now ${pct(DEU.dinh)} of their volume, so your fill price creeps up. You still pay only ${ty(DEU.them)} billion extra.`,
];
export const NHAN = {
  ten: 'Animation: buying in a rush and slicing the order', muaGap: 'Buying in a rush', chiaDeu: 'Even slices', gia: (x) => `arrival price ${x}`, gap: (x) => `in a rush: ${x} billion`,
  them: (x) => `${x} billion extra`, con: (x) => `${x}M left`, du: 'all bought', phien: (p) => (p === 1 ? '' : `session ${p}`),
};
