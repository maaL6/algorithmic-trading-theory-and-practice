import { mang, nguyen, theo, trong } from '../kiem.js';

const vong = (v) => Array.isArray(v) && v.length === 4 && nguyen(v[0], 0, 6000) && trong(v[1], [1, -1]) && nguyen(v[2], 0, 6000) && nguyen(v[3], -1000, 1000);

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 12,
  kiemPhieu: (g) => trong(g, ['duyet', 'them', 'so', 'nho']),
  kiemVan: theo({
    chang: (x) => nguyen(x, 1, 3), n: (x) => trong(x, [2000, 500, 200, 20, 5]), thu: (x) => mang(x, (n) => trong(n, [2000, 500, 200, 20, 5]), 5),
    o: (x) => mang(x, (i) => nguyen(i, 0, 5), 6), cong: (x) => x === true, bo: (x) => trong(x, [0, 1, 2, 3, 4, 5]),
    lam: (x) => mang(x, (v) => trong(v, ['cho', 'mua', 'ban', 'giu', 'dong']), 7), qua: (x) => nguyen(x, 0, 7),
    ma: (x) => typeof x === 'string' && x.length < 20000, dat: (x) => x === true, truot: (x) => nguyen(x, 1, 3),
    cua: (x) => x !== null && typeof x === 'object' && nguyen(x.so, 0, 6000) && nguyen(x.trung, 0, 6000) && mang(x.vong, vong, 3) && Object.keys(x).length === 3,
  }),
  tom: {
    y: 'The SMA algorithm buys when the price crosses above its moving average and sells when it crosses below. Code that gets the average wrong can still draw a perfectly normal chart, so test it on numbers whose answer you already know.',
    choi: 'Find the bug in an SMA function when all you can see is its output, play the algorithm for 7 ticks, then write three Python functions until all ten tests pass.',
  },
  cauHoi: [
    {
      id: 'b61-hai-muoi-phien',
      text: 'A function for the 20-day average [[khoiluong|volume]] is written as sum(volume[-21:]) / 20. On a chart the result looks reasonable. What is the quickest way to catch the bug?',
      options: [
        { id: 'hang-so', right: true, text: 'Feed it a list of nothing but 100s and see if you get 100', why: 'It returns 21 × 100 ÷ 20 = 105, so you can tell at once that it adds one day too many. A list of identical numbers is the simplest test for any average, because you know the answer in advance.' },
        { id: 'mat', text: 'Put it next to your broker’s chart and compare by eye', why: 'Volume can double or triple from one day to the next, so a 5% error is hard to spot. By eye, the two lines will look much the same.' },
        { id: 'to-len', text: 'Go up to 200 days, which shrinks the error to half a percent', why: 'The bug is still there. It’s only harder to see, which is also why the SMA function in this lesson looked fine at N = 2,000.' },
        { id: 'chay-lau', text: 'Run a few more months of data and see if Python complains', why: 'Python won’t say anything, because adding 21 numbers and dividing by 20 is perfectly legal. A longer run only gives you more wrong numbers.' },
      ],
    },
    {
      id: 'b61-khoi-dong',
      text: 'After a system failure you can’t start the algorithm until 10:30, and you have no prices stored from before that. It uses a 2,000-tick [[sma|SMA]], and about 50 ticks arrive every minute. When is the earliest it can give a [[tinhieu|signal]] that follows the rule?',
      options: [
        { id: 'muoi-mot-muoi', right: true, text: 'Around 11:10', why: 'You need 2,000 ÷ 50 = 40 minutes to collect enough prices for one SMA, plus one more tick so you can compare the previous tick with the current one. To avoid the wait, save your old ticks and load them at startup.' },
        { id: 'ngay', text: 'Right at 10:30, since the first tick already gives it a price', why: 'The average of a single price is that price, so the price would always be “touching” the SMA. The algorithm would open positions based on an average that doesn’t exist yet.' },
        { id: 'phut-dau', text: '10:31. With 50 prices, divide by 50', why: 'That’s a 50-tick SMA, which is a different algorithm. The price crosses it far more often, while everything in your report is about a 2,000-tick SMA.' },
        { id: 'chieu', text: '13:00, because it needs the whole morning’s data', why: 'The rule needs the latest 2,000 prices, not a full morning. Between 11:10 and the lunch break at 11:30, you would be ignoring perfectly good signals.' },
      ],
    },
    {
      id: 'b61-gia-tran',
      text: 'The price is 1,040, and plenty of sellers are waiting at 1,040.1. Your algorithm sends a [[lenhlo|limit order]] to buy 1 [[hopdongtuonglai|contract]] at the ceiling price of 1,112. What price do you most likely pay?',
      options: [
        { id: 'gan', right: true, text: 'About 1,040.1', why: 'The price on a buy order is the most you are willing to pay. Your order is matched with the cheapest seller first, so using the ceiling price is just a way to make sure it fills at once.' },
        { id: 'tran', text: 'Exactly 1,112, because you pay the price you put in', why: 'If that were true, nobody would dare to use the ceiling price. The exchange matches you with the lowest price on offer, and only moves up when nobody is selling lower down.' },
        { id: 'cho', text: 'Nothing yet. The order waits until the price reaches 1,112', why: 'An order that waits for the price to reach a level is a conditional order. A limit order to buy can be filled at any price up to 1,112, and there are sellers waiting at 1,040.1.' },
        { id: 'giua', text: 'About 1,076, halfway between the market and the ceiling', why: 'The exchange doesn’t split the difference. It starts with the cheapest seller and works upward, and that seller is asking 1,040.1.' },
      ],
    },
  ],
};
