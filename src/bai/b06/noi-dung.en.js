import { banGhi, mang, theo, trong } from '../kiem.js';
import { CUA, IDS } from './mo-phong.js';

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, [...IDS, 'chia']),
  kiemVan: theo({
    cua: (x) => trong(x, [...CUA, 9]),
    qd: (x) => banGhi(x, (k) => CUA.includes(Number(k)), (v) => banGhi(v, (k) => IDS.includes(k), (b) => typeof b === 'boolean')),
    nhay: (x) => x === null || trong(x, CUA), daNhay: (x) => mang(x, (y) => CUA.includes(y), 5),
  }),
  tom: {
    y: 'An algorithm goes through nine steps, from a hypothesis to real trading. Steps 4 to 8 each test something different, and failing any of them sends it back to step 1.',
    choi: 'Take four algorithms through steps 4 to 8, read the results at each step, keep or drop them, and see what a year of real trading does to 100 million VND.',
  },
  cauHoi: [
    {
      id: 'b06-chay-lai-30',
      text: 'Your algorithm has a [[sharpe|Sharpe ratio]] of 2.1 [[trongmau|in-sample]] and 0.3 out-of-sample. You adjust the parameters, run the same out-of-sample data again, and this time you get 1.4. What does the 1.4 tell you?',
      options: [
        { id: 'da-qua', text: 'It has passed step 6, because 1.4 is an out-of-sample result', why: 'Only the first run was out-of-sample. You looked at the result and adjusted to it, so by the second run that data had become in-sample too.' },
        { id: 'het-gia-tri', right: true, text: 'Next to nothing, because you adjusted to that very data', why: 'Out-of-sample data is only worth something while nothing has been tuned to it. To test again you need new data, so run paper trading or wait for more trading days.' },
        { id: 'trung-binh', text: 'Its real Sharpe is the average of 0.3 and 1.4, about 0.85', why: 'The first number is a fair test and the second is not. Averaging them doesn’t give you a fair number. Of the two, trust the 0.3.' },
        { id: 'may', text: 'The 0.3 was bad luck, and 1.4 shows what it can really do', why: 'It may have been bad luck, but nothing you did can tell you that. Adjust it a few more times and any number will go up.' },
      ],
    },
    {
      id: 'b06-chia-nam-nam',
      text: 'You have 5 years of prices, 2021 to 2025, for testing an algorithm. How do you split them?',
      options: [
        { id: 'boc', text: 'Set aside a random 30% of the days and test on the rest', why: 'The days you set aside sit in between days you tested on, so you already know the price just before and just after each one. That makes the final check far too easy.' },
        { id: 'nam-cuoi', text: 'Run all 5 years to get more trades, then look at the last year separately', why: 'The last year was already part of the run you used to pick your parameters. Looking at it on its own afterwards doesn’t test anything.' },
        { id: 'dau-cat', text: 'Set aside the first 30% and test on the last 70%, which is more recent', why: 'That way you tune on the future and check on the past. In real trading it always goes the other way around.' },
        { id: 'dau-thu', right: true, text: 'Test on the first three and a half years, set the rest aside', why: 'The book tests on the first 70% and sets the last 30% aside (p. 17). That keeps time in order, the way real trading does. You know the past, and you don’t know what comes next.' },
      ],
    },
    {
      id: 'b06-hai-lenh-thang',
      text: 'A stock algorithm makes about 2 trades a month, and you want 300 trades before you judge it at step 4. What should you do?',
      options: [
        { id: 'nhieu-ma', right: true, text: 'Run the same rules on many stocks, since one stock would take 12.5 years', why: '300 ÷ 2 = 150 months, or 12 and a half years. More stocks give you more trades without loosening the rules. Stocks do tend to rise and fall together, so these 300 trades are weaker evidence than 300 independent ones.' },
        { id: 'noi', text: 'Loosen the entry conditions until you have 300 trades', why: 'Looser rules are different rules. Their 300 trades tell you nothing about the ones you started with.' },
        { id: 'du-24', text: 'Settle for one year and 24 trades, since a slow algorithm needs fewer', why: 'With 24 trades, two or three lucky ones are enough to flip your conclusion. Trading slowly doesn’t make luck matter less.' },
        { id: 'chep', text: 'Run the same stretch of data again and again until you have 300 trades', why: 'Every run gives you exactly the same trades. Counting one trade ten times still leaves you with one trade.' },
      ],
    },
  ],
};
