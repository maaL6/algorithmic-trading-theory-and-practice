import { num } from '../../core/format.js';
import { BINH, CAN, DEM, DUONG_DEM, DUONG_SAT, SAT } from './canh.js';
import { DEM_XAU, NGUOC } from './mo-phong.js';

const [it, nhieu] = BINH;
export const CHU = [
  `A deposit of ${num(SAT)} million VND just covers the margin for one contract. After one win and one loss you’re down to ${num(DUONG_SAT.at(-1)[1], 1)} million, below the ${num(CAN, 2)} million you need, so the next order is rejected.`,
  `With ${num(DEM)} million you have a cushion. Even if you lose the first ${num(DUONG_DEM.length - 1)} trades in a row, which costs ${num(DEM_XAU / 1000, 1)} million, you still have enough margin to finish the week.`,
  `But don’t deposit too much. A failing system resends its order until the margin runs out. If the price moves ${num(NGUOC)} points against you, ${num(it.tien)} million loses ${num(it.mat, 1)} million, while ${num(nhieu.tien)} million opens ${num(nhieu.so)} contracts and loses ${num(nhieu.mat, 1)} million.`,
];
export const NHAN = {
  ten: 'Animation: how much to deposit for the trial week', soDu: 'Balance after each trade, million VND', can: (x) => `1-contract margin: ${x}`, nap: (x) => `deposit ${x} million`, bat: (x) => `${x} million`, tuChoi: 'rejected', conDu: (x) => `${x} left`,
  haiLenh: '1 win, then 1 loss', thuaHet: (n) => `${n} losses in a row`, hopDong: '1 contract', thua: (n) => `✕ ${n} rejected`, mat: (x) => `loses ${x} million`,
};
