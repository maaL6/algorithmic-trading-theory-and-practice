import { banGhi, nguyen, theo, trong } from '../kiem.js';

const ten = (x) => trong(x, ['A', 'B', 'C', 'D']);
const co = (x) => typeof x === 'boolean';

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 9,
  kiemPhieu: ten,
  kiemVan: (p) => !Array.isArray(p) && Object.keys(p).length > 0 && theo({
    mo: (x) => nguyen(x, 1, 3), thuoc: (x) => banGhi(x, ten, (v) => trong(v, ['index', 'rf'])), cham: co,
    d: co, c: co, xu: (x) => trong(x, [10, 100, 340]), chot: ten,
  })(p),
  tom: {
    y: 'A return on its own doesn’t tell you whether an algorithm is any good. Compare it with the right benchmark, check how much risk it took (the Sharpe ratio), and count the trades to see whether it could just be luck.',
    choi: 'Put four funding proposals through three questions, then decide which one gets 1 billion VND.',
  },
  cauHoi: [
    {
      id: 'b43-nam-xau',
      text: 'A [[trunglap|market-neutral]] algorithm lost 1% in a year when the VN-Index fell 30%. The seller brags: “We beat the market by 29 points.” A bank deposit paid 5% that year. How do you judge it?',
      options: [
        { id: 'thua-6', right: true, text: 'It missed its benchmark by 6 points, because it should be compared with the deposit', why: 'It was built not to depend on the market, so it gets no credit for the market falling 30%. The right benchmark is what you could have earned without taking risk: −1% − 5% = −6 points.' },
        { id: 'hon-29', text: 'It beat its benchmark by 29 points, and holding on to your capital in a bad year takes skill', why: 'Suppose the same algorithm had made 9% in a year when the market rose 34%. Would the seller admit to being 25 points behind? Choose the benchmark by how the algorithm makes money, and keep it in good years and bad.' },
        { id: 'ngang', text: 'It matched its benchmark, since a 1% loss is close to zero', why: 'Measuring from zero means your benchmark is cash in a drawer. Money in the bank earned 5% that same year.' },
        { id: 'bo', text: 'Reject it, because a market-neutral algorithm should never lose money', why: 'Market-neutral means it doesn’t follow the market. It can still have losing years. Falling 6 points short is a warning, but look at the volatility and the number of trades before you reject it.' },
      ],
    },
    {
      id: 'b43-toi-uu-xong',
      text: 'After [[toiuu|optimization]], an algorithm returns 24% a year instead of 15%, but its volatility has gone from 6% to 14%. The risk-free rate is 3%, and you need to make 24% a year. Which parameter set do you run?',
      options: [
        { id: 'cu-vay', right: true, text: 'The old set, with 1.75x leverage', why: 'The old set has a Sharpe ratio of (15 − 3) ÷ 6 = 2.0. The new one has (24 − 3) ÷ 14 = 1.5. At 1.75x leverage the old set also returns 24%, with a volatility of only 10.5% instead of 14%. This assumes you can borrow at 3%.' },
        { id: 'moi', text: 'The new set, because it earns 9 points more without borrowing', why: 'You still pay for those extra points, only you pay in risk and not in interest. Volatility more than doubled, while the return above the risk-free rate didn’t even double.' },
        { id: 'moi-nguong', text: 'The new set, because a Sharpe of 1.5 is still above 1', why: 'Clearing a threshold doesn’t make it better than what you already have. The old set is at 2.0.' },
        { id: 'trung-binh', text: 'Something halfway between the two sets, to balance them', why: 'Halfway between two parameter sets is a third set that nobody has backtested. There’s no guarantee that its return and volatility will land between the two you know.' },
      ],
    },
    {
      id: 'b43-sharpe-ngay',
      text: 'A backtesting library prints “Sharpe = 0.10”. In the code you see that it takes the average daily return above the [[laiphiruiro|risk-free rate]] and divides it by the daily standard deviation. A year has 250 trading days. The book rates a Sharpe below 1 as not good, 1 and up as average, 2 and up as good, and 3 or more as excellent. Where does this one belong?',
      options: [
        { id: 'can', right: true, text: 'Average, because it works out to about 1.6 a year', why: 'Returns add up day by day, but volatility only grows with the square root of the number of days. To get a yearly figure you multiply by √250: 0.10 × 15.8 ≈ 1.6. The thresholds 1, 2 and 3 are meant for a yearly Sharpe ratio.' },
        { id: 'te', text: 'Not good, because 0.10 is a long way below 1', why: 'That compares a daily number with a table made for yearly ones. It’s an easy mistake, because many libraries don’t say which one they print.' },
        { id: 'nhan-250', text: 'Excellent, because times 250 days it comes to 25', why: 'Only the return is multiplied by 250. Volatility grows over time too, and once you divide by it, √250 is what’s left. A yearly Sharpe of 25 is almost certainly a calculation error.' },
        { id: 'khong-so', text: 'You can’t tell until you rerun the backtest on yearly data', why: 'With 250 numbers a year you know far more than with one. All you need is a change of units, not another run.' },
      ],
    },
  ],
};
