import { num } from '../../core/format.js';
import { DUNG, LEO, THA } from './canh.js';
import { A, diem, LUOT, N, O_DINH, oCua, TONG } from './mo-phong.js';

const p = (k) => `${num(diem('lai', k), 2)}%`, [i, j] = oCua(LEO.duong[0]), [a, b] = oCua(O_DINH);
export const CHU = [
  `Hill climbing starts at N = ${N[i]}, α = ${num(A[j], 1)}%. Each time, it runs the four neighboring cells and steps to the most profitable one. After ${num(LEO.mo.length)} runs, no neighbor beats ${p(DUNG)}, so it stops.`,
  `Grid search runs all ${num(TONG)} cells and finds the highest peak elsewhere: N = ${N[a]}, α = ${num(A[b], 1)}%, with ${p(O_DINH)}. The climber missed it because it only sees four cells around it. But one night is only enough for ${LUOT} runs.`,
  `Now drop a climber on each of the ${num(TONG)} cells. They end up on ${num(THA.dinh)} different peaks (bigger dots mean more climbers), and only ${num(THA.toi)} reach the highest one. Where you start largely decides where you stop.`,
];
export const NHAN = {
  ten: 'Animation: hill climbing on the parameter map', dau: ['Only four neighbors visible', 'The whole map, opened', 'A climber on every cell'], lai: (x) => `${x}% profit`, lan: (n) => `${n} cells run`, ket: 'no way up',
  toi: (a, b) => `${a}/${b} reach the top`, dinh: (n) => `${n} peaks`, truc: 'Across: N. Down: α, %. Bright: more profit',
};
