import { banGhi, nguyen, so, theo, trong } from '../kiem.js';

const duong = (k) => trong(k, ['gia', 'thang', 'dai']);

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['10', '22', '25', '0']),
  kiemVan: (p) => !Array.isArray(p) && Object.keys(p).length > 0 && theo({
    mo: (x) => nguyen(x, 1, 4), lan: (x) => banGhi(x, duong, (n) => nguyen(n, 0, 999)), xong: (x) => banGhi(x, duong, (v) => trong(v, ['tim', 'chi'])),
    doan: (x) => trong(x, [50, 200, 500]), nguong: (x) => so(x, 1, 3),
  })(p),
  tom: {
    y: 'Maximum drawdown is the deepest fall in your capital, from a peak to the low that follows. The figure from your backtest helps you decide when to stop an algorithm that is trading real money.',
    choi: 'Find the biggest drawdown on three charts, then move a stop threshold and see what it does to 1,000 healthy algorithms and 1,000 broken ones.',
  },
  cauHoi: [
    {
      id: 'b44-rut-tien',
      text: 'Your account holds 500 million VND. At the end of the month you take out 150 million to fix up your house. None of the algorithm’s [[lenh|trades]] lost money. Your code works out the [[mdd|maximum drawdown]] straight from the account balance, so it reports 30% and hits the [[nguongdung|stop threshold]]. What do you change?',
      options: [
        { id: 'tach', right: true, text: 'Remove deposits and withdrawals before calculating drawdown', why: 'Maximum drawdown is there to show how much the algorithm lost. Taking out 150 million was your decision, not the algorithm’s. Count only profits and losses, as if you had never made the withdrawal, and that day’s drawdown is 0%.' },
        { id: 'tat', text: 'Nothing. The threshold was hit, so the algorithm has to stop', why: 'Sticking to a threshold is good, but this number was measured wrong. The 30% was meant for losses, and the algorithm hasn’t lost anything.' },
        { id: 'noi', text: 'Raise the threshold to 45% in months with a withdrawal', why: 'Then if the algorithm really loses 40% in one of those months, nothing will warn you.' },
        { id: 'nap', text: 'Put the 150 million back to restore the balance, then carry on', why: 'The balance is back where it was, but the 30% stays in the history for good. Adding money while the algorithm really is losing would be worse, because the deposit would hide the drawdown.' },
      ],
    },
    {
      id: 'b44-chia-von',
      text: 'As of 1 April 2023, the authors’ Genesis algorithm had an MDD of 12.48%, and Moon had 51.88%. You have 1 billion VND to split between them. If each one goes through that same drawdown again, you want both to lose the same amount of money. How do you split it?',
      options: [
        { id: 'tam-hai', right: true, text: '800 million to Genesis, 200 million to Moon', why: 'Genesis would lose 800 × 12.48% ≈ 100 million VND, and Moon 200 × 51.88% ≈ 104 million. Moon’s drawdown is more than four times as deep, so it gets about a quarter of the money. These are only the drawdowns seen so far. The next one can go deeper.' },
        { id: 'deu', text: '500 million each', why: 'Equal money isn’t equal risk. Moon could lose 259 million VND this way, and Genesis only 62 million.' },
        { id: 'nguoc', text: '200 million to Genesis, 800 million to Moon', why: 'A deeper drawdown doesn’t mean a higher return. With this split, Moon alone could lose 415 million VND.' },
        { id: 'don', text: 'All 1 billion to Genesis, since it’s the safest', why: 'Genesis may have a small drawdown just because it hasn’t been running long, and you don’t know what it earns. It also isn’t what you set out to do, because Moon gets nothing.' },
      ],
    },
    {
      id: 'b44-dai-ngan',
      text: 'You [[kiemthu|backtested]] on one year of data and got an MDD of 8%. After four years of real trading the MDD is 11%, and profits are what you expected. Which conclusion holds up best?',
      options: [
        { id: 'chua', right: true, text: 'Nothing unusual. Four years give a deeper drawdown more chances than one', why: 'MDD is the worst fall in the whole period, so over a longer period it can only stay the same or grow. And 11% is about 1.4 times the backtest figure, still below the 1.5 times at which the authors stop an algorithm.' },
        { id: 'hong', text: 'The algorithm is broken, because the drawdown is deeper than in the backtest', why: 'One year of backtesting is a short sample. If the worst fall of one year were the limit for four, almost every algorithm would count as broken.' },
        { id: 'tot', text: 'It’s doing better than expected, since that’s only 2.75% a year', why: 'You can’t spread a drawdown over the years. The 11% went in one fall, and you had to sit through all of it.' },
        { id: 'sai-may', text: 'The backtest has a bug, because the two numbers should be equal', why: 'Two different periods have different worst falls, even when every line of the code is right.' },
      ],
    },
  ],
};
