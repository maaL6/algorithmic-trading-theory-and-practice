import { num, pct } from '../../core/format.js';
import { BAO, CHIA, nam11, NHOM_NAM } from './canh.js';
import { DAI, GHI_SO, SO_NAM } from './mo-phong.js';

export const chu = () => {
  const { ngay, giay } = nam11().tt, so = DAI.length - CHIA;
  return [
    `The algorithm’s return over ${DAI.length} years, in percent. The first ${CHIA} years average ${pct(BAO.trong)}. The last ${so}, set aside for testing, average ${pct(BAO.ngoai)}. Anyone would want to put money in right away.`,
    `Group the years by market regime and it looks different. All ${NHOM_NAM[2].length} sideways years lost money, and by chance none of the last ${so} years (boxed) was sideways. The out-of-sample test never touched this weakness.`,
    `Simulate ${num(SO_NAM)} versions of year 11. Put money in at once, and ${num(ngay.lo)} of them lose. Paper trade ${GHI_SO} sessions first and stay out if that loses, and only ${num(giay.lo)} do. The price is ${num(giay.lo_co_hoi)} winning years missed.`,
  ];
};
export const NHAN = {
  ten: 'Animation: a good result from a lucky market regime', dau: ['Return by year, %', 'Grouped by market regime'], trong: (x) => `in-sample ${x}`, ngoaiMau: (x) => `out-of-sample ${x}`,
  ngay: 'Money in at once', giay: (n) => `Paper trade ${n} sessions first`, moiO: 'Each square is one version of year 11', namLo: (n) => `${n} losing years`, ngoai: (n) => `${n} years out`,
};
