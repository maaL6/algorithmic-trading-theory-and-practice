import { banGhi, mang, theo, trong } from '../kiem.js';

const HS = ['btc', 'hai-san', 'cao', 'thap'], HOI = ['phi', 'gio', 'ban', 'tien'];
const hs = (x) => trong(x, HS), tre = (x) => trong(x, [1, 60, 300, 600, 3600, 21600, 86400]);

// Question and option ids must match noi-dung.js: saved progress and the review schedule look them up by id.
export default {
  phut: 9,
  kiemPhieu: hs,
  kiemVan: theo({ hoi: (x) => banGhi(x, hs, (v) => mang(v, (h) => trong(h, HOI), 2)), ky: (x) => banGhi(x, hs, (v) => typeof v === 'boolean'), tre: (x) => mang(x, tre, 7), luat: tre }),
  tom: {
    y: 'Arbitrage means buying where something is cheap and selling where it’s expensive, both at the same time. The chance is only real if the gap is bigger than your costs, you can actually sell on the expensive side, and both orders fill almost together.',
    choi: 'Look at four arbitrage deals, ask two questions about each and decide whether to take it, then find out how long the second order can lag behind the first.',
  },
  thuatNgu: {
    chanlenh: ['Leg', 'One half of a paired trade. The long leg is the part you bought and the short leg is the part you sold. The two move in opposite directions, so they offset each other.'],
  },
  cauHoi: [
    {
      id: 'b20-vang',
      text: 'Shop A sells gold at 80.0 million VND a tael (37.5 grams). Shop B buys it at 80.3 million. Getting from A to B takes two hours, and today the gold price moves by about 0.5 million in a typical hour. If you buy at A and sell at B, what are you really doing?',
      options: [
        { id: 'cuoc', right: true, text: 'Betting on the gold price over the next two hours', why: 'Over two hours the price typically drifts by about 0.7 million. It isn’t 1 million, because the two hours often cancel out in part. That is still more than twice the 0.3 million gap. With that much time between buying and selling, you can’t lock the gap in.' },
        { id: 'chac', text: 'Arbitrage, because B pays more than A charges', why: 'That’s only half of it. You also have to buy and sell at almost the same moment to collect the gap you see.' },
        { id: 'nhieu', text: 'Arbitrage, as long as you carry enough gold', why: 'Ten times the gold means ten times the gain and ten times the loss. The chance that any one trip loses stays the same.' },
        { id: 'phi', text: 'Wasting your time, because the taxi eats up the gap', why: 'A few hundred thousand VND for a taxi does cut into the profit, but carry ten taels and it hardly matters. You can’t spread out the risk of a price change over two hours that way.' },
      ],
    },
    {
      id: 'b20-nhanh-nhat',
      text: 'Your bot is the fastest in the market and gets to every opportunity first. The typical gap is 0.45%, and the two legs together cost 0.52%. What would make the bot profitable?',
      options: [
        { id: 'phi', right: true, text: 'Negotiating the costs down below 0.45%', why: 'Each round loses 0.07% right now. To make money you need a wider gap or lower costs. The market sets the gap, but you can negotiate the costs.' },
        { id: 'nhanh', text: 'Renting a server next to the exchange to get even faster', why: 'Speed gets you to an opportunity before other people. The bot is already first, and the opportunities it wins still lose money.' },
        { id: 'nhieu', text: 'Running more rounds a day to make up for the thin profit', why: 'The profit isn’t thin, it’s negative. Every extra round is another loss.' },
        { id: 'don-bay', text: 'Using 5 times leverage to make the gap bigger', why: 'Leverage multiplies the gap and the costs by the same 5. A loss of 0.07% a round becomes 0.35% of your capital.' },
      ],
    },
    {
      id: 'b20-quy-dong',
      text: 'Shares of a fund trade at 8,500 VND, while the assets behind each share are worth 10,000 VND. The gap has been there all year, and the papers keep writing about it. Which question do you ask first?',
      options: [
        { id: 'rao', right: true, text: 'Can holders exchange their units for the fund’s assets?', why: 'When a gap is large, well known and still there, something is usually blocking it. If the fund doesn’t allow the exchange, you can buy the cheap side but never sell the expensive one.' },
        { id: 'von', text: 'How much more can we borrow so we can buy a lot of it?', why: 'You only ask this if you’re already sure of a profit. If you borrow while waiting for a gap that may never close, the interest slowly eats your money.' },
        { id: 'bot', text: 'How many milliseconds does the bot need to place an order?', why: 'The opportunity has been sitting there for a year. Whatever is keeping other people out, it isn’t speed.' },
        { id: 'day', text: 'Is 8,500 VND the bottom, or can the price go lower?', why: 'That’s a question for someone betting on direction. Arbitrage doesn’t care whether the price rises or falls, as long as you can do both legs.' },
      ],
    },
  ],
};
