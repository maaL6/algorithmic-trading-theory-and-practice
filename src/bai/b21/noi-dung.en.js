import { mang, nguyen, theo, trong } from '../kiem.js';

const cat = (x) => trong(x, [0, 300, 100, 30]);

// Question and option ids must not change: saved progress and the review schedule look them up by id.
export default {
  phut: 10,
  kiemPhieu: (x) => trong(x, ['giu', 'them', 'cat', 'tat']),
  kiemVan: theo({ t: (x) => nguyen(x, 0, 16), dong: (x) => nguyen(x, 0, 16), thu: (x) => mang(x, cat, 4), chieu: (x) => nguyen(x, 0, 10), chot: cat }),
  tom: {
    y: 'A grid places sell orders above the price and buy orders below it, so it earns as the price swings around one level. When the price keeps going one way, losing positions pile up and the loss grows fast, so you need a stop-loss set in advance.',
    choi: 'Watch a grid that is short while the price climbs and decide when to close it, then test stop-losses on 600 simulated months and choose one.',
  },
  thuatNgu: {
    buocluoi: ['Grid step', 'The distance between two neighboring orders. It can be a fixed number, such as 10 points (an arithmetic grid), or a fixed percentage, such as 0.5% (a geometric grid).'],
  },
  cauHoi: [
    {
      id: 'b21-sau-bac',
      text: 'Another grid has a [[buocluoi|grid step]] of 5 points, sells 1 VN30 [[hopdongtuonglai|futures contract]] at each level, and starts with no position. The price rises 6 levels in a row and stops at level 6. Before costs, how much are you down at the current price?',
      options: [
        { id: '30', text: '3 million VND', why: 'That’s 30 points, the full distance the price moved, on a single contract. You’re short six contracts, each sold at a different price.' },
        { id: '75', right: true, text: '7.5 million VND', why: 'The six contracts are losing 25, 20, 15, 10, 5 and 0 points, which adds up to 75. Each point is worth 100,000 VND.' },
        { id: '150', text: '15 million VND', why: 'This assumes all six contracts are losing 25 points. Only the one at level 1 is losing that much. The others sold at higher prices, so they’re losing less.' },
        { id: '0', text: 'Nothing yet, because no position has been closed', why: 'An open position still loses money at the current price. With futures, that loss is even settled in cash every day.' },
      ],
    },
    {
      id: 'b21-buoc-nho',
      text: 'In a sideways month, a grid with a 10-point step closes 30 [[vonggiaodich|round trips]] at a profit. Someone suggests shrinking the step to 0.4 points so it can close hundreds of them. Each round trip costs 0.43 points. What happens?',
      options: [
        { id: 'nhieu', text: 'It makes far more, because round trips multiply faster than the profit on each one shrinks', why: 'You do get a lot more round trips. But each one earns 0.4 points and costs 0.43, so the more you do, the more you lose.' },
        { id: 'nhu-cu', text: 'It makes about the same, because the price still covers the same distance', why: 'The price does cover the same distance, but you pay costs per round trip, and there are now far more of them.' },
        { id: 'lo-phi', right: true, text: 'It loses steadily, because every round trip costs more than it earns', why: '0.40 − 0.43 = −0.03 points per round trip. The grid step has to be many times the cost before there’s any profit left.' },
        { id: 'an-toan', text: 'It makes less but is safer, because each level can only lose 0.4 points', why: 'Each level loses less, but the grid piles up many more contracts over the same distance. And here even a winning round trip loses money after costs.' },
      ],
    },
    {
      id: 'b21-co-phieu',
      text: 'The example on p. 61 is a neutral grid on FPT [[cophieu|stock]]: centered on 87,200 VND, with a step of 800 VND, three sell levels above and three buy levels below. You copy it exactly. Your account holds only cash and no FPT shares, and today the price goes straight up. What can the grid do?',
      options: [
        { id: 'ban', text: 'Sell at all three upper levels, then wait to buy back lower', why: 'Selling shares you don’t have is short selling, and you can’t short stocks in Vietnam yet.' },
        { id: 'dung', right: true, text: 'Fill nothing, because only the buy levels below can work', why: 'With no shares to sell, the upper half of the grid does nothing. To run both halves you need to own shares already, or use futures.' },
        { id: 'mua', text: 'Switch to buying as the price rises', why: 'Buying into a rising price is price momentum, a different strategy. A grid only buys when the price falls.' },
        { id: 'vay', text: 'Borrow on margin from your broker so it can sell first', why: 'A margin loan gives you cash to buy more shares. It doesn’t give you shares to sell.' },
      ],
    },
  ],
};
