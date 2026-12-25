import { num } from '../../core/format.js';
import { CHAM, LO_MUON, SO, SUT, THEM } from './canh.js';
import { DOAN, N, NGUONG } from './mo-phong.js';

export const CHU = [
  `Bad news is everywhere, so you stop the algorithm for ${DOAN} trades. Those ${DOAN} trades lose ${num(-SO[0].bo, 1)} million VND, and you miss all of it. After that, it’s easy to trust your gut.`,
  `Four more scares come that year, and you stop every time. Sometimes you dodge a loss, sometimes you miss a gain. Added up, the trades you cut in all ${SO.length} stops made ${num(LO_MUON)} million, and you gave that up.`,
  `After trade ${CHAM}, the account is ${num(SUT, 1)} million below its peak, past the ${NGUONG} million threshold set at the start. This one is measured, so you stop. Run on, and the next ${N - CHAM} trades lose another ${num(-THEM, 1)} million.`,
];
export const NHAN = {
  ten: 'Animation: stopping out of fear and stopping at a threshold', truc: 'Running profit, million VND', deYen: 'let it run', dungNguong: 'stop at threshold', dung: 'stop when scared', cuChay: 'if it keeps running',
  bo: 'Profit on the trades you cut', nguong: `Yellow line: ${NGUONG} million below the peak`, neuChay: 'If it keeps running', trieu: (x) => `${x} million`,
};
