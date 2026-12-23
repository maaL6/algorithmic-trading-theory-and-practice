import { mang, nguyen, theo, trong } from '../kiem.js';

const BANG_CHUNG = ['ve', 'sut', 'dao', 'kieu', 'ket', 'lydo'];

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 11,
  kiemPhieu: (g) => trong(g, ['nho', 'vua', 'lon']),
  kiemVan: theo({
    boi: (x) => trong(x, [1, 1.5, 3]),
    ho: (x) => mang(x, theo({
      xin: (c) => mang(c, (b) => trong(b, BANG_CHUNG), 3) && new Set(c).size === c.length,
      dau: (c) => trong(c, ['qua', 'chan']),
    }), 4) && x.every((h) => Array.isArray(h.xin)),
    k: (x) => nguyen(x, 1, 20),
    nam: (x) => trong(x, [1, 3]),
  }),
  tom: {
    y: 'Two runs can earn the same profit and still carry very different risk, so you compare the whole trading profile. And every extra look at the out-of-sample data makes its verdict less trustworthy.',
    choi: 'Review four algorithms. For each one, look at up to three pieces of evidence, then send it to paper trading or block it.',
  },
  thuatNgu: {
    hosogiaodich: ['Trading profile', 'Everything an algorithm’s run leaves behind: its equity curve, its drawdowns, and its record of winning and losing trades.'],
  },
  cauHoi: [
    {
      id: 'b36-muoi-y-tuong',
      text: 'You test 10 ideas on the same year of out-of-sample data. One reaches a [[sharpe|Sharpe ratio]] above 1 and the other nine fail. Your boss asks whether to put 1 billion VND into the winner. What do you say?',
      options: [
        { id: 'rot', text: 'Yes. It passed on data that was never used for tuning', why: 'True, nobody tuned on that data. But it has been opened ten times, and you are reporting the best result while leaving out the other nine.' },
        { id: 'chua', right: true, text: 'Not yet. One pass in ten tries could easily be luck', why: 'A worthless algorithm still has about a 16% chance of a Sharpe ratio above 1 over one year. With ten of them, the chance that at least one passes is 1 − 0.841^10, or about 82%. It needs another test on fresh data.' },
        { id: 'bo-het', text: 'No. Nine failures prove that all ten ideas are bad', why: 'That goes too far the other way. One of the ten may well be good. The evidence you have just can’t tell it apart from a lucky one.' },
        { id: 'chay-lai', text: 'Let me rerun it on that same year a few times to be sure', why: 'The same rules on the same data give exactly the same number. However often you rerun it, you learn nothing new.' },
      ],
    },
    {
      id: 'b36-di-ngang',
      text: 'A price momentum algorithm loses 4% out-of-sample. The market moved sideways the whole time. In-sample, it lost about as much whenever the market went sideways. What’s your next step?',
      options: [
        { id: 'loai', text: 'Reject it. A loss out-of-sample means it failed', why: 'That judges the market and leaves the algorithm unexamined. In a sideways market it behaved exactly as it did in-sample.' },
        { id: 'chinh', text: 'Retune the parameters until this period stops losing', why: 'Then your out-of-sample data has become in-sample data. You have nothing clean left to test on, and no reason to trust the nicer number.' },
        { id: 'them', right: true, text: 'Find data with both trends and sideways stretches, then test again', why: 'Its behavior in each market regime hasn’t changed. Only the mix of regimes has (p. 127). This out-of-sample period isn’t representative enough to settle the question (p. 126).' },
      ],
    },
    {
      id: 'b36-tren-giay',
      text: 'Eight algorithms paper trade for three months. Suppose all eight are worthless and their results are pure luck, before any fees. Roughly how many still show a profit?',
      options: [
        { id: 'khong', text: 'None. Paper trading weeds them all out', why: 'Paper trading stops you from knowing the result in advance. It doesn’t stop luck, and random results land on the winning side about half the time.' },
        { id: 'mot', text: 'One', why: 'One in eight is 12.5%. That’s closer to the odds of a Sharpe ratio above 1 over a whole year. Simply ending in profit is much easier.' },
        { id: 'bon', right: true, text: 'Four', why: 'Each one has about an even chance of ending in profit. So passing paper trading makes overfitting less likely, but not impossible. The book overstates this on p. 129, and the errata page says so.' },
        { id: 'tam', text: 'All eight. They passed out-of-sample, so they must be good', why: 'The question says all eight are worthless. Passing an earlier test doesn’t turn luck into an edge.' },
      ],
    },
  ],
};
