import { num } from '../../core/format.js';
import { DAO, LAI, SO, SUT, TE, TY } from './canh.js';

const n = (x) => num(x, 1);
export const CHU = [
  `Go by total profit and the two runs look the same. After ${SO} days with 100 million VND, the in-sample run is up ${n(LAI[0])} million and the out-of-sample run is up ${n(LAI[1])} million.`,
  `Now look at how they got there. In-sample climbs fairly steadily, with a max drawdown of only ${n(SUT[0])} million. Out-of-sample falls by ${n(SUT[1])} million before it recovers, ${n(TY)} times as much.`,
  `Here is every day on the same scale. The worst in-sample day lost ${n(-TE[0].v)} million. Out-of-sample, day ${TE[1].ngay} lost ${n(-TE[1].v)} million. Daily results swing ${n(DAO[1] / DAO[0])} times as much, so find out why first.`,
];
export const NHAN = {
  ten: 'Animation: same profit, different path', truc: 'Running profit, million VND', ngay: (d) => `day ${d}`, chuaXem: 'path not shown yet', hai: (a, b) => `${a} and ${b}`, trong: 'in-sample', ngoai: 'out-of-sample', tungNgay: 'Profit and loss, day by day', trieu: (x) => `${x} million`,
};
