import { num, pct } from '../../core/format.js';
import { KQ, nghin, VON } from './canh.js';
import { SAP, SO_TK, TIN } from './mo-phong.js';

const v = (c) => num(100 * KQ[c].truoc, 1), cuoi = (c) => num(VON[c].at(-1)[1], 1), mat = (c) => pct(-SAP * KQ[c].beta);
export const chu = () => {
  const n = nghin(), cach = (k) => num(Math.abs(n.het[k] - n.hep[k]) * 100, 1);
  return [
    `Three calm weeks, ${TIN.length} signals, ${TIN.filter((s) => s > 0).length} of them long. Accept them all and beta climbs from 1 to ${num(KQ.het.beta, 1)}. Stay within 0.8 to 1.2 and you take only ${KQ.hep.nhan}. Yet the capital is about the same: ${v('het')} and ${v('hep')} million VND.`,
    `Then the market falls ${pct(-SAP)} a day for three days. At a beta of ${num(KQ.het.beta, 1)} you lose ${mat('het')} a day. At ${num(KQ.hep.beta, 1)} you lose only ${mat('hep')}. You’re left with ${cuoi('het')} million VND against ${cuoi('hep')} million.`,
    `Now ${num(SO_TK)} accounts, looking at the one in the middle. In calm markets, accepting everything earns only ${cach('em')} percentage points more. In a crash, it does ${cach('co')} points worse. A beta limit costs a little profit and saves a lot of loss.`,
  ];
};
export const NHAN = {
  ten: 'Animation: beta piles up with every signal', cach: { het: 'Accept all', hep: 'Keep 0.8 to 1.2' }, beta: (x) => `beta ${x}`, trieu: (x) => `${x} million`, von: 'Capital, million VND', em: 'calm', sap: 'three-day crash', coSap: 'with a crash', voi: (x) => `beta ${x}`, giua: 'Return of the middle account',
};
