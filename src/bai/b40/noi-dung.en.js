import { mang, nguyen, theo, trong } from '../kiem.js';

const tuan = (x) => nguyen(x, 1, 12);
const KIEU = ['khop', 'thang', 'khong'];
const hop = theo({
  suCo: (x) => trong(x, ['dong', 'cho', 'khoi']), loi: (x) => trong(x, ['sua', 'ke']),
  t: (x) => nguyen(x, 0, 12), nghi: (x) => mang(x, tuan, 12), qua: (x) => mang(x, tuan, 12), soi: (x) => nguyen(x, 0, 12),
  tat: (x) => x === null || nguyen(x, 5, 12), kieu: (x) => trong(x, KIEU), xem: (x) => mang(x, (k) => trong(k, KIEU), 3),
});

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, ['tuan', 'dung', 'khop', 'quy']),
  kiemVan: (p) => !Array.isArray(p) && hop(p) && Object.keys(p).length > 0,
  tom: {
    y: 'Profit is the last thing to change. With limit orders, the fill rate and the number of signals per week move first, while a stop threshold based on MDD catches the failures you never thought of.',
    choi: 'Pick one alert, trade for real for 12 weeks, deal with two incidents, then see how all the alerts do on 2,000 other desks.',
  },
  thuatNgu: {
    chibaosom: ['Leading indicator', 'A number that changes before profit does, such as signals per week or the fill rate. It shows you something is wrong while the account is still making money.'],
  },
  cauHoi: [
    {
      id: 'b40-tin-hieu-can',
      text: 'An algorithm usually gets 20 [[tinhieu|signals]] a week. In the last three weeks it got 7, then 6, then 5. The fill rate is still around 60% and the account is still slightly up. What do you do first?',
      options: [
        { id: 'tim', right: true, text: 'Check the input data and the signal rules right away', why: 'Signals per week is a leading indicator, and it has been far off for three weeks in a row. A data source may be down, a filter may be blocking too much, or the market may no longer offer the same opportunities. It’s cheapest to find out while the account is still up.' },
        { id: 'cho', text: 'Wait for a losing week, then look into it', why: 'Profit is the last thing to change. With five signals and a 60% fill rate you only make three trades a week, so it would take a long time for a loss to become clear.' },
        { id: 'nhan', text: 'Triple the order size to make up for the missing signals', why: 'You would be putting more money into something that has changed for reasons you don’t understand. Every losing trade would be three times as big too.' },
        { id: 'noi', text: 'Loosen the entry rules until there are 20 signals again', why: 'The 20 came from the old rules. Loosen them and you do get more trades, but they are trades you have never backtested.' },
      ],
    },
    {
      id: 'b40-luat-doi',
      text: 'An algorithm makes its money by placing and canceling orders dozens of times a second. Suppose a new regulation allows each account only one order per second. What is a sensible response?',
      options: [
        { id: 've-1', right: true, text: 'Stop, and go back to forming a hypothesis', why: 'It made money by placing and canceling quickly, and it can’t do that anymore. When a change is this big, the book says to consider forming a new algorithm (p. 146).' },
        { id: 'chinh', text: 'Adjust the parameters until recent weeks are profitable', why: 'You can nearly always find parameters that look good on a few recent weeks. They can’t rescue an idea that no longer holds.' },
        { id: 'ba-thang', text: 'Leave it alone for the first three months, then decide', why: 'The first three months call for closer attention, not for sitting and waiting. Here you know from day one why it is broken.' },
        { id: 'tach', text: 'Open ten more accounts to send as many orders as before', why: 'That is a way around the rule, and every extra account is one more thing that can break. None of your backtests includes the legal risk.' },
      ],
    },
    {
      id: 'b40-tang-von',
      text: 'With 5 contracts per order, an algorithm’s [[lenhlo|limit orders]] have a 60% fill rate, just as in the backtest. You go up to 150 contracts and keep every parameter the same. The fill rate drops to 30%. What is the most likely reason?',
      options: [
        { id: 'to', right: true, text: 'Your order is bigger than what is for sale at that price', why: 'With a small account you can keep the same parameters. With a lot of capital, your own orders change the market, so you have to change how you place them or make them smaller, and then measure again.' },
        { id: 'hong', text: 'The idea is broken, so shut the algorithm down for good', why: 'At 5 contracts it still fills just as it did in the backtest. What has changed is the order size, so suspect that first.' },
        { id: 'xui', text: 'A few unlucky weeks. Leave it and it will return to 60%', why: 'When the fill rate halves right after orders get 30 times bigger, it’s hardly a coincidence. If you wait, you pay to see the same thing again.' },
        { id: 'tham-so', text: 'The parameters are out of date and need tuning on past data', why: 'Past data contains none of your 150-contract orders, so tuning on it again tells you nothing about this.' },
      ],
    },
  ],
};
