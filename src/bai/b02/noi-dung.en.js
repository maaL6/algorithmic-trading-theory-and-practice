import { nguyen } from '../kiem.js';

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 8,
  kiemPhieu: (g) => ['A', 'B', 'nhau'].includes(g),
  kiemVan: (p) => nguyen(p.round, 1, 1e6) && nguyen(p.n, 0, 10_000) && (p.call === null || p.call === 1 || p.call === 2)
    && Array.isArray(p.log) && p.log.every((x) => x && nguyen(x.n, 1, 10_000) && typeof x.right === 'boolean'),
  tom: {
    y: 'A handful of wins or losses tells you nothing. By the law of large numbers, you need many trades, all made by the same rules, before the average shows whether a strategy is any good. Computers are better than people at sticking to the rules.',
    choi: 'Guess which algorithm’s results owe more to luck, then roll two dice to find the loaded one, and decide for yourself how many rolls are enough.',
  },
  cauHoi: [
    {
      id: 'b02-chuoi-thua',
      text: 'In a [[kiemthu|backtest]] of 1,000 trades, your algorithm had a [[tylethang|win rate]] of 54%, with wins and losses of the same size. Today it lost 6 trades in a row. What do you do?',
      options: [
        { id: 'giu', right: true, text: 'Let it keep following its rules, and keep records', why: 'With a 54% win rate, you can expect about 5 losing streaks of 6 or more in every 1,000 trades. Six losses in a row don’t show that the algorithm is broken.' },
        { id: 'gap-doi', text: 'Double the order size, because a win is due', why: 'The next trade doesn’t know about the last one. The average moves toward its expected value because many new trades come in. Nothing pays you back for the six you lost.' },
        { id: 'tat', text: 'Stop it. The 54% figure has been disproved', why: 'Six trades are far too few to disprove a number measured over 1,000. If you stop at every losing streak, you’ll never have enough trades to judge anything.' },
        { id: 'bo-qua', text: 'Skip a few signals and come back once it wins again', why: 'From that moment on you’re running a different strategy, and nobody has backtested that one.' },
      ],
    },
    {
      id: 'b02-ky-vong-am',
      text: 'An algorithm has a [[tylethang|win rate]] of 60%. A winning trade makes 1 million VND and a losing one costs 2 million. You let it run for 5,000 trades instead of 50. What is the most likely result?',
      options: [
        { id: 'lo', right: true, text: 'Almost certainly a loss of about 1 billion VND', why: 'Each trade has an expected value of 0.6 × 1 − 0.4 × 2 = −0.2 million. Over 5,000 trades that is −1 billion. More trades pull the result closer to its expected value, so when that value is negative, trading more only makes the loss more certain.' },
        { id: 'lai', text: 'A profit, because it wins over 50% of the time and trades enough', why: 'The book says nearly the same thing (p. 6), but it only holds when wins and losses are the same size. Here one loss wipes out two wins.' },
        { id: 'hoa', text: 'Close to break-even, because gains and losses cancel out', why: 'With many trades the average moves toward the expected value, and here that value is below zero.' },
        { id: 'khong-biet', text: 'There’s no telling, because every single trade is random', why: 'You can’t predict any single trade. You can predict the total of 5,000 trades fairly closely, and that is exactly what the law of large numbers says.' },
      ],
    },
    {
      id: 'b02-bo-lenh',
      text: 'Your strategy lost money over the past two months. You were placing orders by hand, and your notes show that out of 120 [[tinhieu|signals]] you skipped 40 because you were busy or had doubts. Which conclusion holds up?',
      options: [
        { id: 'chua', right: true, text: 'You can’t say anything about the strategy yet', why: 'The loss comes from the strategy plus your habit of skipping trades. To judge the strategy alone, you’d have to backtest all 120 signals, and 120 is still short of 300. A computer placing the orders would have spared you this.' },
        { id: 'do', text: 'The strategy is bad and needs replacing', why: 'The 40 trades you skipped may well have been the winners. You never actually measured the original strategy.' },
        { id: 'tot', text: 'The strategy is fine, and the skipped trades caused the loss', why: 'Those 40 trades might have lost even more. Until you work out what they would have done, you have no grounds to call the strategy fine.' },
        { id: 'du', text: 'The 80 trades you did make are enough to judge it', why: 'You picked those 80 yourself, so they aren’t a random sample. They also fall short of the 300 trades the book asks for.' },
      ],
    },
  ],
};
