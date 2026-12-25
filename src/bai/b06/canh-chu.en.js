import { num, signedPct } from '../../core/format.js';
import { CUOI, DUNG, PHIEN, SO } from './canh.js';
import { CON } from './mo-phong.js';

const T = (id) => CON[id].ten, pt = (x, d) => signedPct(x, d);
export const CHU = [
  `On file, all four make money. Step ${DUNG.tho} takes off every tax and fee, and ${T('tho')} drops from ${pt(SO.tho[1])} a year to ${pt(SO.tho[4])}. It goes back to step 1.`,
  `Step ${DUNG.rong} opens the data you set aside, and ${T('rong')} falls to ${pt(SO.rong[6])}. ${T('seu')} gets through paper trading and only loses in step ${DUNG.seu}, when real orders fill. Each step checks something different.`,
  `What if the 100 million VND had gone in on Monday? After ${PHIEN} trading days, ${T('tho')} has ${num(CUOI.tho)} million left, ${T('rong')} ${num(CUOI.rong)} and ${T('seu')} ${num(CUOI.seu)}. Only ${T('rua')} is up, and its file looked the weakest.`,
];
export const NHAN = {
  ten: 'Animation: four algorithms going through nine steps', buoc: (n, ten) => `Step ${n}: ${ten}`, giaoLuon: 'Funded on Monday, million VND', phien: (x) => `day ${x}`,
  do: { 1: (x) => `on file ${x} a year`, 4: (x) => `after fees ${x} a year`, 6: (x) => `out-of-sample ${x} a year`, 7: (x) => `paper trading ${x}`, 8: (x) => `real money ${x}` },
};
