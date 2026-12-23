import { mang, nguyen, so, theo, trong } from '../kiem.js';

const gia = (x) => so(x, 1081.3, 1082.7) && Math.abs(x * 10 - Math.round(x * 10)) < 1e-6;

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['ghi-sai', 'bi-che', 'dong-ho', 'thao-tung']),
  kiemVan: (p) => !Array.isArray(p) && Object.keys(p).length > 0 && theo({
    mo: (x) => nguyen(x, 1, 3), dong: (x) => typeof x === 'string' && /^d\d$/.test(x), g: gia, c: gia, che: (x) => x === true,
    w: (x) => trong(x, [2, 1, 0.5, 0.25]), hep: (x) => x === true, n: (x) => mang(x, (v) => trong(v, [30, 100, 1000]), 3),
  })(p),
  tom: {
    y: 'Price data in Vietnam usually rolls about 2 seconds of matches into one line, so many prices never show up at all. Your own fills make up for that, and they let you measure your real slippage.',
    choi: 'Find your order among ten real matches, place two orders the backtest can’t see, then work out how many orders it takes to measure slippage.',
  },
  thuatNgu: {
    goptick: ['Tick aggregation', 'Many matches in a short stretch of time are added together and sent as a single line. The volume is all there, but the prices in between are lost.'],
  },
  cauHoi: [
    {
      id: 'b48-khop-bay-muoi',
      text: 'Your algorithm uses [[lenhlo|limit orders]]. In real trading, 70% of them get filled. A [[kiemthu|backtest]] on data aggregated every 2 seconds says only 45% would be. What is the best way to read this?',
      options: [
        { id: 'thieu', right: true, text: 'The backtest misses prices that were only touched for a moment', why: 'If the price reaches your level and comes back in under 2 seconds, aggregated data may not show it. The backtest never worked out whether those extra fills made or lost money, so you have to redo that part with your real fill prices.' },
        { id: 'gioi', text: 'The algorithm does better in real trading than in the backtest', why: 'It’s the same set of rules, so it can’t have improved on its own. What differs is the data you feed it.' },
        { id: 'nhan-lai', text: 'Real profit will be over 1.5 times what the backtest says', why: '70 ÷ 45 compares how many orders were filled, and says nothing about money. The extra fills could be winners or losers, and the backtest hasn’t counted any of them.' },
        { id: 'hong', text: 'Something is broken, since only about 45% of orders should be filled', why: 'Your broker’s record of fills is more reliable than a backtest. When the two disagree, question the assumptions in the backtest first.' },
      ],
    },
    {
      id: 'b48-mau-lech',
      text: 'You run a single [[quantinh|price momentum]] algorithm that always uses [[lenhthitruong|market orders]], and you have 5,000 fills on record. Now you’re about to write a second algorithm that only places limit orders. How much does the old data help?',
      options: [
        { id: 'truot', right: true, text: 'It tells you the slippage on market orders, but not how often a limit order fills', why: 'Your records are accurate for the orders you placed, and silent about a type of order you have never used. To find out, try a few small limit orders.' },
        { id: 'du', text: 'It’s all you need, because 5,000 fills is a very large sample', why: 'A large sample makes a number steadier, but all 5,000 were market orders. Another 5,000 of them would still tell you nothing about limit orders.' },
        { id: 'chinh-xac', text: 'It’s all you need, because your own data is perfectly accurate', why: 'Every price and time in it is accurate, true. But you need to know whether an order waiting at a given price gets filled, and none of these orders ever waited.' },
        { id: 'khong', text: 'It doesn’t help at all, so you have to start collecting again', why: 'It does help. Sometimes the new algorithm will have to get out with a market order. You already know what that costs in slippage, and at what time of day it’s worst.' },
      ],
    },
    {
      id: 'b48-dung-chin-muoi',
      text: 'It’s 10:15, and the price in your data has been stuck at 1,700 for 90 seconds. In that time your broker has kept reporting fills on your orders, at 1,698, then 1,696, then 1,693. What should your system do?',
      options: [
        { id: 'ngung', right: true, text: 'Treat the data as broken, open nothing new, and manage your position', why: 'A fill at 1,693 means people are trading at 1,693. The market is moving and your price data isn’t. Any new order would be based on a number that is 90 seconds old.' },
        { id: 'an-tam', text: 'Nothing. If the price isn’t moving, there’s nothing to react to', why: 'On screen, a price that stands still and a feed that has frozen look exactly the same. Your fills tell you this is the second case.' },
        { id: 'mua', text: 'Buy more now, since you’re getting filled well below the price on screen', why: 'The 1,700 on your screen is old. Anything looks cheap next to it, while the real price is falling.' },
        { id: 'cho', text: 'Wait until the data starts flowing again before deciding anything', why: 'While you wait, the system keeps opening trades at an old price. The position you hold needs watching right now too, and your own fill prices are there to do it with.' },
      ],
    },
  ],
};
