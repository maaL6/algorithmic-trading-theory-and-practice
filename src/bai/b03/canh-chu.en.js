import { num } from '../../core/format.js';
import { CAT, GAN, PHUT, tr } from './canh.js';
import { CHENH, HD, MAT_HET, MAT_VONG, PHI, VON } from './mo-phong.js';

const [nam, hai, ba] = CAT;
export const CHU = [
  `The broken algorithm buys ${HD} contracts at the ask and sells them right back at the bid, once a second. Each round trip loses ${num(CHENH, 1)} points of spread and ${num(PHI, 1)} of taxes and fees: ${num(MAT_VONG)} VND.`,
  `Each loss is small, but it never stops. After ${PHUT[0].p} minutes ${num(PHUT[0].con, 1)} million VND is left, after ${PHUT[1].p} minutes ${num(PHUT[1].con, 1)}. By the time there’s no margin left to buy with, 100 million is down to ${num(tr(VON - MAT_HET))}.`,
  `Zoom in on the first ${GAN} seconds to see where it can be cut off. A limit of ${nam.vong} orders a minute locks after ${num(nam.s)} second and loses ${num(nam.mat, 2)} million. At ${hai.vong} orders it’s ${num(hai.mat, 2)}, and a ${num(ba.lo * 100)}% loss limit costs ${num(ba.mat, 2)}.`,
];
export const NHAN = {
  ten: 'Animation: an order loop and the limits that stop it', lap: 'Buy at the ask, sell at the bid', moiVong: 'Lost on each round trip', saGiay: (n) => `after ${n} round trips`, trieu: (x) => `${x} million`,
  von: 'Money left, million VND', vonGan: (s) => `First ${s} seconds, million VND`, con: (x) => `${x} left`, phut: (p) => `${p} min`, giay: (s) => `${s} sec`, lenh: (n, x) => `${n} orders: ${x}`, lo: (p, x) => `${p}% loss: ${x}`,
};
