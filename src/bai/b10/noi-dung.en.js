import { mang, nguyen, so, theo, trong } from '../kiem.js';

const CHO = ['cs', 'ps', 'bo'];
const xep = (x) => x && ['a', 'b', 'c'].every((k) => trong(x[k], CHO));
// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['ca-ba', 'ab', 'b', 'a-cs']),
  kiemVan: theo({ xep, lan: (x) => mang(x, xep, 27), ban: (x) => mang(x, (i) => nguyen(i, 5, 9), 2), hut: (x) => x === null || nguyen(x, 0, 9), quay: (x) => nguyen(x, 0, 10),
    v: (x) => nguyen(x, 50, 1000), l: (x) => so(x, 0.04, 0.3), cuu: (x) => typeof x === 'boolean' }),
  tom: {
    y: 'Stocks and derivatives differ in three ways: how long you wait before you can sell, what data you need, and what you pay in taxes and fees. A round trip in derivatives is cheaper, but the total grows with every trade.',
    choi: 'Place three algorithms in two markets, find out how many round trips fit in a week, then try to rescue an algorithm that loses money.',
  },
  cauHoi: [
    {
      id: 'b10-trong-ngay',
      text: 'Your algorithm buys at 9:30 and has to be out by 14:30 the same day. You want to run it on a stock you don’t own yet. Can you?',
      options: [
        { id: 'khong', right: true, text: 'No. Shares bought today can’t be sold today', why: 'If you buy on Monday, the shares are ready to sell on Wednesday afternoon. Run this idea on futures contracts, or have the shares in your account beforehand.' },
        { id: 'nhanh', text: 'Yes, as long as the system is fast enough', why: 'No amount of speed gets around the settlement rule. The sell order is rejected because the shares aren’t in the account, not because it came in late.' },
        { id: 'phi', text: 'Yes, it just costs more than derivatives', why: 'It does cost more, but you never get as far as the fees. A same-day sell order won’t go through in the first place.' },
        { id: 'chieu', text: 'Yes, if you sell late in the afternoon instead', why: 'By late afternoon the shares still haven’t arrived. The earliest you can sell is the afternoon of the second session after you buy.' },
      ],
    },
    {
      id: 'b10-ai-tra-nhieu',
      text: 'Two people have 100 million VND each. X trades stocks, 40 round trips a year at 0.35% in taxes and fees. Y trades futures, 200 round trips a year at 0.12% of the margin. Who pays more in taxes and fees?',
      options: [
        { id: 'y', right: true, text: 'Y, about 24 million VND against X’s 14 million', why: '200 × 0.12% = 24% of 100 million, while 40 × 0.35% = 14%. Y pays about a third as much per round trip but makes five times as many.' },
        { id: 'x', text: 'X, because each round trip costs almost three times as much', why: 'That is the cost of one round trip. Over a year you have to multiply by the number of trips, and Y makes five times as many.' },
        { id: 'nhau', text: 'About the same, because more trips cancel out lower fees', why: 'For a tie, Y could make only about 117 round trips, because 14% ÷ 0.12% ≈ 117. Y makes 200.' },
        { id: 'chua', text: 'You can’t tell without knowing who made money', why: 'Taxes and fees are charged on every round trip, win or lose. The number of trips is all you need.' },
      ],
    },
    {
      id: 'b10-du-lieu',
      text: 'All you have is three years of price and volume for the [[vn30f1m|VN30F1M]] contract, but the idea you like is buying companies that are cheap relative to their profits. What next?',
      options: [
        { id: 'chon-lai', right: true, text: 'Get financial statements, or pick an idea that only needs prices', why: 'To know whether a company is cheap, you need its profits. Without that data you can’t test the idea, so either find the data or choose an idea that fits what you have.' },
        { id: 'suy-ra', text: 'Call it cheap when VN30F1M is below its average', why: 'That is the price of a whole basket of 30 stocks. It says nothing about any company’s profits. You have switched to a different idea and kept the old name.' },
        { id: 'them-vong', text: 'Run it on VN30F1M anyway, and trade often to get enough data', why: 'Trading more doesn’t replace the data you are missing. VN30F1M doesn’t let you buy a single company either.' },
        { id: 'xin', text: 'Borrow a list of cheap stocks that someone posted', why: 'You don’t know how they worked it out or on what date, so you can’t backtest it.' },
      ],
    },
  ],
};
