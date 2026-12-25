import { num } from '../../core/format.js';
import { A, B, NAM, PHI_TUAN, TUAN } from './canh.js';
import { PHI } from './mo-phong.js';

export const CHU = [
  `One week with 100 million VND. Shares take time to arrive, so stocks allow only ${TUAN.cs.length} round trips. Futures go in and out the same day. A makes ${TUAN.ps.length} trips, and its cheap fees add up to ${num(PHI_TUAN.ps, 2)} million, against ${num(PHI_TUAN.cs, 2)}.`,
  `A trades futures all year. Each round trip makes ${num(A.lai, 2)} million VND and costs ${num(PHI.ps, 2)} million, so the more it trades, the further fees pull ahead. After ${num(A.vong)} round trips, A is down ${num(-NAM.a.con)} million.`,
  `B pays the same fee, but each round trip makes ${num(B.lai, 2)} million, so profit stays above the fees. It keeps ${num(NAM.b.con)} million after just ${num(B.vong)} trips. Trading more only multiplies the result of one trip.`,
];
export const NHAN = {
  ten: 'Animation: cheap fees that add up over a year', cho: { cs: 'Stocks', ps: 'Futures' }, phiCua: { cs: 'Stock fees, million VND', ps: 'Futures fees, million VND' },
  namA: 'A in futures, million VND', namB: 'B in futures, million VND', truc: 'round trips', trieu: (x) => x, lai: (x) => `profit ${x}`, phi: (x) => `fees ${x}`,
};
