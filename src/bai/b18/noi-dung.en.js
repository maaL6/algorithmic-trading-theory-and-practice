import { mang, nguyen, theo, trong } from '../kiem.js';

const cap = (x) => Array.isArray(x) && x.length === 2 && nguyen(x[0], 1, 10) && nguyen(x[1], 1, 20);

// Question and option ids must match noi-dung.js: saved progress and the review schedule look them up by id.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['xu', 'hiem', 'ba', 'chac']),
  kiemVan: theo({ tha: (x) => x === true, hd: (x) => trong(x, [0, 1, 3]), xem: (x) => nguyen(x, 0, 999), cap: (x) => mang(x, cap, 60), co: (x) => mang(x, (t) => trong(t, [1, 2, 4, 8]), 4) }),
  tom: {
    y: 'Scalping means getting in and out very quickly, many times a day, for a small profit each time. The profits are so thin that fees can easily eat them, and one large loss can wipe out a long run of wins.',
    choi: 'Run 1,000 bots that trade at random to see how much a perfect statement is worth, set their take-profit and stop-loss yourself, then find the level where a bot with real skill makes money.',
  },
  cauHoi: [
    {
      id: 'b18-hoa-von',
      text: 'Your bot has a [[chotloi|take-profit]] of 2 points and a [[catlo|stop-loss]] of 4 points, and a round trip costs 0.4 points in fees. What share of its trades does it have to win to avoid losing money?',
      options: [
        { id: 'b73', right: true, text: 'About 73%', why: 'After fees a win brings in 1.6 points and a loss costs 4.4. Break-even is at 4.4 ÷ (1.6 + 4.4) = 73.3%.' },
        { id: 'b50', text: '50%. If it wins more often than it loses, it makes money', why: 'That only works when wins and losses are the same size and there are no fees. Here one loss wipes out almost three wins.' },
        { id: 'b67', text: 'About 67%', why: 'That’s 4 ÷ (2 + 4), the break-even win rate before fees. It’s also the win rate you’d get by entering trades at random.' },
        { id: 'b33', text: 'About 33%, because 2 points is a third of 6 points', why: 'You have the ratio upside down. The farther away the stop-loss is, the more often the bot has to win to make up for it.' },
      ],
    },
    {
      id: 'b18-hai-bot',
      text: 'Bot X wins 90% of its trades, making 1 point on each win and losing 9 on each loss. Bot Y wins 45%, making 4 points on each win and losing 3 on each loss. Both pay 0.4 points in fees per trade. Which one gets your money?',
      options: [
        { id: 'khong', right: true, text: 'Neither one', why: 'Bot X: 0.9 × 1 − 0.1 × 9 − 0.4 = −0.4 points per trade. Bot Y: 0.45 × 4 − 0.55 × 3 − 0.4 = −0.25 points. Over many trades, both lose money.' },
        { id: 'x', text: 'Bot X, because winning 90% is very rare', why: 'With a take-profit of 1 and a stop-loss of 9, entering at random also wins 90% of the time. That figure comes from where the levels are, and says nothing about skill.' },
        { id: 'y', text: 'Bot Y, because its wins are bigger than its losses', why: 'Bot Y is better than bot X, and before fees it makes 0.15 points per trade. Take off the 0.4-point fee and it still loses.' },
        { id: 'ca-hai', text: 'Split the money between them so they balance out', why: 'Two bots that both lose on average still lose when you combine them. Splitting the money makes the equity curve smoother, but it doesn’t make it go up.' },
      ],
    },
    {
      id: 'b18-co-phieu',
      text: 'A friend wants to scalp a [[cophieu|stock]]: buy 100 million VND of it, sell as soon as it’s up 0.3%, and do that ten times a day. The book puts taxes and fees at 0.35% for a round trip. What’s the biggest problem with this plan?',
      options: [
        { id: 'phi', right: true, text: 'The profit target is smaller than the costs', why: 'Even the winning trades lose: 300,000 VND in profit minus 350,000 VND in taxes and fees. On top of that, the shares take time to arrive, so ten times a day isn’t possible anyway.' },
        { id: 'api', text: 'He doesn’t have a fast enough automatic order system', why: 'A fast system only gets the orders out in time. If every winning trade loses 50,000 VND, being faster just means losing faster.' },
        { id: 'von', text: '100 million VND is too little for a 0.3% gain to add up to anything', why: 'Profit and costs are both percentages. With ten times the money, he’d lose ten times as much.' },
        { id: 'song', text: 'Stocks rarely move 0.3% in a single day', why: 'Stocks on HOSE can move up to 7% in a day, so 0.3% is nothing unusual. And even when the price does get there, it doesn’t cover the costs.' },
      ],
    },
  ],
};
