import { num, pct } from '../../core/format.js';
import { K, nam, RONG, VON } from './canh.js';
import { nhoNhat, SACH, TOI_DA } from './mo-phong.js';

export const chu = () => [
  `Today A is long ${SACH.A} contracts, B is short ${-SACH.B}, and C has no position. In one account, ${SACH.A} long contracts cancel ${SACH.A} short ones, leaving a net position of ${-RONG.sach} short. That’s why a shared account needs less capital.`,
  `On another day all three are long ${TOI_DA}, and there is nothing to cancel. The net position reaches ${RONG.cung}, more than the capital for ${VON} worked out from today’s positions, so the extra part has to be skipped.`,
  `Both trios get capital for ${K}, and white dots are signals they had to skip. Different algorithms often cancel out and miss only ${pct(nam('khac').lo, 1)}. Similar ones pile up on one side, miss ${pct(nam('giong').lo, 1)}, and need capital for ${num(nhoNhat('giong'))}.`,
];
export const NHAN = {
  ten: 'Animation: longs and shorts cancel out in one account', viThe: (c, v) => `${c} ${v > 0 ? `long ${v}` : v < 0 ? `short ${-v}` : 'no position'}`, net: 'Shared account', hd: (x) => `${x} short`, von: (x) => `capital ${x}`, thieu: (n, x) => `${n} long, ${x} too many`,
  nhom: { khac: 'Different', giong: 'Similar' }, lo: (x) => `${x} missed`,
};
