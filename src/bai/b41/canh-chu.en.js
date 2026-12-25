import { num, pct } from '../../core/format.js';
import { CHIEM, DAY_GIA, motNgay, nhieu } from './canh.js';
import { LENH, SO_NGAY } from './mo-phong.js';

export const chu = () => {
  const n = nhieu();
  return [
    `A normal day with a flat price. Put all ${LENH},000 shares into the first slot, and your order is ${pct(CHIEM.dau)} of the trading there. It pushes your own buying price up by ${num(DAY_GIA.dau[0])} VND.`,
    `Split by volume instead, buying more where trading is busy. You’re only ${pct(CHIEM.kl)} of every slot, so you push the price up by just ${num(DAY_GIA.kl[0])} VND and still get all ${LENH},000 shares.`,
    `On the first day prices drifted up, so buying early beat VWAP by ${pct(-motNgay.dau, 2)}. Averaged over ${num(SO_NGAY)} days it costs ${pct(n.dau.tb, 2)} more than VWAP. Splitting by volume costs the least, ${pct(n.kl.tb, 2)}.`,
  ];
};
export const NHAN = {
  ten: 'Animation: buy all at once or split by volume', day: 'Price pushed up, VND', don: (x) => `all at the start ${x}`, chuGiai: 'gray: others, white: you', motNgay: 'The first day', nghinNgay: 'Average of 1,000 days', dat: 'more than VWAP',
  cach: { dau: 'All at the start', deu: 'Even split', kl: 'By volume', cuoi: 'All at the end' },
};
