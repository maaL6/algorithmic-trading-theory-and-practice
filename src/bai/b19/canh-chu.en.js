import { num, pct } from '../../core/format.js';
import { DOT, SO_DOT, VAO } from './canh.js';

const [som, baocao, congbo] = DOT;
export const CHU = [
  `Ocean starts rising long before the fund buys, because others can work out the list too. With 25 days to go there’s ${num(VAO[0].con, 1)}% still to come. After the broker reports it’s ${num(VAO[1].con, 1)}%, and after the official list ${num(VAO[2].con, 1)}%.`,
  `Buy early and ${som.sai} picks in ${SO_DOT} are wrong. But the price hasn’t moved yet, so a wrong pick only costs you the fees, while a right one makes ${pct(som.dung, 1)}. The average gain is ${pct(som.tb, 1)} per rebalance.`,
  `Wait for the reports and only ${baocao.sai} pick is wrong, but right picks earn less and a wrong one loses ${num(-baocao.lo * 100, 1)}%. Wait for the list and you’re never wrong, but you make just ${pct(congbo.tb, 1)}. Being sure means paying a higher price.`,
];
export const NHAN = {
  ten: 'Animation: buying ahead of the fund, early or late', gia: 'Ocean’s gain since the start, %', quy: 'fund buys', phien: 'Days to go until the fund buys',
  tb: (x) => `average ${x}`, dung: (x) => `right stock ${x}`, sai: (x) => `wrong stock ${x}`,
  cach: { som: 'Buy early', baocao: 'Wait for the reports', congbo: 'Wait for the list' },
};
