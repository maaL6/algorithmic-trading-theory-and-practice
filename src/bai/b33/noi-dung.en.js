import { mang, nguyen, so, theo, trong } from '../kiem.js';

const bat = (x) => typeof x === 'boolean';
// [fills reported, phantom fills, missed fills, average profit in price steps]
const dong = (x) => mang(x, (v) => so(v, -100, 1000), 4) && x.length === 4 && x.slice(0, 3).every((v) => nguyen(v, 0, 1000));

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 12,
  kiemPhieu: (g) => trong(g, ['ca', 'bay', 'bon', 'it']),
  // lenh: order on screen in part 1. mo: queue opened. dem: all 1,000 counted. chang 2: fixing the function. ma: Python draft. truot: failed runs, counted up to 3.
  // cua: results of the learner’s function on both markets. cho: market on screen.
  kiemVan: theo({
    lenh: (x) => nguyen(x, 0, 3), mo: bat, dem: bat, chang: (x) => trong(x, [1, 2]),
    ma: (x) => typeof x === 'string' && x.length <= 8000, dat: (x) => x === true, truot: (x) => nguyen(x, 1, 3), cho: (x) => trong(x, ['vang', 'dong']),
    cua: (x) => x !== null && typeof x === 'object' && Object.keys(x).sort().join() === 'dong,vang' && dong(x.vang) && dong(x.dong),
  }),
  tom: {
    y: 'A backtesting module has three parts: a simulated broker, the algorithm’s code and a report. The hardest part to get right is deciding when a limit order counts as filled.',
    choi: 'Look again at four orders that your report says were filled, then fix the fill function in Python and run it on two markets.',
  },
  thuatNgu: {
    ctckgialap: ['Simulated broker', 'A piece of code that plays the broker. It takes orders, checks the money, uses market data to decide whether an order is filled, and reports back.'],
    khopkhongthay: ['Unobservable fills', 'Trades that happened between two data updates. They were real, but your data never shows their prices.'],
  },
  cauHoi: [
    {
      id: 'b33-hai-ban',
      text: 'You [[kiemthu|backtest]] in a spreadsheet and trade live with a separate program. The backtest made 18%. After three months of real trading you are down 6%. What do you suspect first?',
      options: [
        { id: 'khac-nhau', right: true, text: 'The two versions don’t do the same thing', why: 'This is the easiest thing to check. Feed the last three months of data to both versions and compare them trade by trade. The book’s advice is to use the same code for backtesting, forward testing and real trading, so this question never comes up (p. 110).' },
        { id: 'thi-truong', text: 'The market has changed and the idea is dead', why: 'You could be right, but you can’t tell yet. While the two versions differ, a bad result may come from the market or from a bug.' },
        { id: 'them-von', text: 'The account is too small, so add more money', why: 'More money makes the loss bigger, and you still don’t know where the gap comes from. Find that out before you think about size.' },
        { id: 'tinh-lai', text: 'The parameters are off, so tune them on those three months', why: 'Tuning to fit three months gives you one more pretty report. The two versions still disagree.' },
      ],
    },
    {
      id: 'b33-lech-huong',
      text: 'Your fill function only fills a [[lenhlo|limit order]] to buy when the price drops below the order price. You backtest a contract that trades very actively. Compared with real life, which way will the number of fills in your report be off?',
      options: [
        { id: 'it-hon', right: true, text: 'A little too low, because the data misses some real fills', why: 'Between two updates the price can touch or cross your order price and come back. A real order would have been filled, but your data doesn’t show it. You know the count errs on the low side, so the report is still usable.' },
        { id: 'nhieu-hon', text: 'Too high, because simulations are always optimistic', why: 'It’s the touch rule that is optimistic. If the price has to go below your order price, the whole queue at that price has already been filled, so phantom fills all but disappear.' },
        { id: 'dung', text: 'Exactly right, because no rule is stricter than this one', why: 'A strict rule keeps phantom fills out, but it can’t see trades the data skipped. The count is still off, just in the other direction.' },
      ],
    },
    {
      id: 'b33-thieu-tien',
      text: 'The virtual account has 10 million VND left. The algorithm sends an order that needs 26 million VND of [[kyquy|margin]]. What should your simulated broker do?',
      options: [
        { id: 'tu-choi', right: true, text: 'Reject the order and log the reason', why: 'A real broker would send it back too. With the reason in the log, you find out that the algorithm keeps asking for more money than it has.' },
        { id: 'so-am', text: 'Fill it and settle the negative balance at the end of the day', why: 'Then the profit on that order comes from money you never had. The report will look better than anything a real account could do.' },
        { id: 'giam-co', text: 'Shrink the order to fit 10 million, then fill it', why: 'A real broker doesn’t edit your orders. If the simulator quietly fixes them, your sizing bug stays hidden until real money is on the line.' },
        { id: 'dung-may', text: 'Stop the whole backtest, because the algorithm has a bug', why: 'Orders get rejected every day. The algorithm has to survive that, so the simulator should say no and carry on.' },
      ],
    },
  ],
};
