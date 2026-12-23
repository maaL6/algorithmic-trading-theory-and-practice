import { mang, nguyen, theo, trong } from '../kiem.js';

// Question and option ids must match noi-dung.js: saved progress and the review schedule look them up by id.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, ['mua', 'khong', 'cho']),
  kiemVan: theo({
    den: (x) => nguyen(x, 22, 61),
    moc: (x) => mang(x, (t) => nguyen(t, 23, 61), 40) && x.every((t, i) => i === 0 || t > x[i - 1]),
    doan: (x) => trong(x, ['nhu-cu', 'hon', 'lo']),
    n: (x) => trong(x, [5, 10, 15, 20]),
    nguong: (x) => trong(x, [0.03, 0.05, 0.08]),
    theo: (x) => typeof x === 'number' && x >= -0.2 && x <= 0.2,
    thay: (x) => typeof x === 'boolean',
  }),
  tom: {
    y: 'Price momentum means buying a stock that is already rising and selling it when it’s higher still. It relies on investors overreacting and hearing the news at different times. But a rise can stop without warning, and if the momentum is too weak, the gains don’t cover taxes and fees.',
    choi: 'Trade FPT by hand through the spring of 2022, hand the job to a rule and change one parameter, then build your own market to see how strong momentum has to be before the rule makes money.',
  },
  cauHoi: [
    {
      id: 'b14-dinh-chinh',
      text: 'A stock you hold is up 30% this week on a rumor that the company will be bought. At noon today the company denies it. Your [[quantinh|price momentum]] rule, which looks back 10 days, still says hold. How should you read that signal?',
      options: [
        { id: 'mua-them', text: 'The price hasn’t dropped, so the momentum is still there. Buy more', why: 'The rule only sees the prices of the past ten days, not the news from noon. The rumor created the demand, and once it’s denied, that demand is gone too.' },
        { id: 'luat-hong', text: 'The rule doesn’t work, so give up on momentum', why: 'The book warns that this strategy will sometimes lose in exactly this way, when bad news cuts an uptrend short. One loss says nothing about a hundred trades.' },
        { id: 'ca-thua', right: true, text: 'Losses like this come with the strategy. Follow your stop-loss', why: 'Price momentum bets that the buyers are still there, and the denial has just sent them away. A stop-loss set in advance can get you out. But if the price drops by the full daily limit and nobody is buying, it can’t fill, so your orders also have to be small enough to survive that.' },
        { id: 'ban-khong', text: 'Borrow shares and short sell to profit from the fall', why: 'You can’t short sell stocks in Vietnam at the moment. It would also be a different rule, one you’ve never backtested.' },
      ],
    },
    {
      id: 'b14-lai-mong',
      text: 'A backtest on stocks shows your price momentum rule making 100 [[vonggiaodich|round trips]] a year, with an average gain of 0.3% per round trip before costs. Taxes and fees are 0.35% per round trip. Which conclusion is right?',
      options: [
        { id: 'lai-54', text: 'It makes about 30% a year, because 100 × 0.3%', why: 'That’s before any costs. Taxes and fees on 100 round trips come to 35%, which is more than the whole gain.' },
        { id: 'lo-9', right: true, text: 'It loses about 5% a year, even though the momentum is real', why: 'Each round trip is left with 0.3 − 0.35 = −0.05%, and 100 of them come to −5%. The momentum is real, but when the gain is smaller than the costs, every extra trade loses money.' },
        { id: 'chay-nhieu', text: 'It nearly breaks even, so more trades would make it profitable', why: 'Each round trip loses 0.05% on average, so more trades just mean more losses.' },
        { id: 'chua-biet', text: 'You can’t tell yet, because the win rate is missing', why: 'The average gain already includes both the winners and the losers, so it’s all you need.' },
      ],
    },
    {
      id: 'b14-dong-nguoi',
      text: 'Ten thousand people in a group all run the same rule: buy when the price goes above its 20-day high, sell when the momentum fades. You’re the last one in. What is most likely to happen to you?',
      options: [
        { id: 'chac-hon', text: 'A safer profit, because so many buyers push the price up', why: 'The crowd pushes the price up for the people who bought before it did. You’re buying at a price that has already been pushed up.' },
        { id: 'nhu-nhau', text: 'The same result as everyone else, because the rule is the same', why: 'The rule is the same, but the fills aren’t. Ten thousand orders can’t all fill at one price.' },
        { id: 'khong-khop', text: 'Your orders never get filled', why: 'They do get filled, just at a higher price. When the whole group sells, you’ll get filled too, at a lower price.' },
        { id: 'dat-re', right: true, text: 'You buy at a higher price and sell just when everyone else does', why: 'Price momentum only pays when someone comes along after you and keeps buying. If you’re the last one in, nobody buys after you, and when it’s time to sell, ten thousand people are selling at once.' },
      ],
    },
  ],
};
