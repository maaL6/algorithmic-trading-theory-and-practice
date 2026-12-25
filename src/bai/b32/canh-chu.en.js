import { num, pct, signedPct } from '../../core/format.js';
import { AN_GIAN, TANG } from './canh.js';
import { LAI_AO, PHIEN } from './mo-phong.js';

export const CHU = [
  `Your assistant’s second report already deducts fees and slippage, and it still shows a ${pct(TANG[0].nam)} profit after ${num(PHIEN)} sessions. With a curve this pretty, ask where the profit comes from.`,
  `The signal only exists once the minute is over, yet the code buys at that same minute’s low. On the way out, it sells at the high. That’s ${num(AN_GIAN, 2)} points of fake profit per round trip, or ${pct(LAI_AO.nhin)} of the margin in a year.`,
  `Remove that one mistake and a ${pct(TANG[0].nam)} profit becomes a ${pct(-TANG[1].nam)} loss. Remove the other three and the loss is ${pct(-TANG[4].nam)}. Each one is off by only a little, but it’s off on every round trip, so it adds up.`,
];
export const NHAN = {
  ten: 'Animation: taking the mistakes out of a pretty backtest', taiKhoan: 'Account, starting at 100', daTru: ['taxes and fees deducted', 'slippage deducted'],
  motVong: 'One round trip in the report', phutVao: 'signal minute', phutRa: 'exit minute', muaDay: 'buys here', banDinh: 'sells here', diem: (x) => `${x} points`,
  moiVong: 'Fake profit per round trip', anGian: `${num(AN_GIAN, 2)} points`, caNam: 'Per year, on margin', laiAo: signedPct(LAI_AO.nhin),
  loi: { nhin: 'Buying lows, selling highs', khop: 'Keeping the best parameters', thanh: 'Ignoring the order book', toc: 'Assuming instant orders' },
};
