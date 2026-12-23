import { nguyen, so, theo, trong } from '../kiem.js';

const buoc = (a, b) => (x) => so(x, a, b) && Number.isInteger(x * 2);

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 10,
  // Criteria set before session 1: stop threshold, minimum profit, and what to do during a losing streak.
  kiemPhieu: (g) => g !== null && typeof g === 'object' && Object.keys(g).length === 3 && buoc(3, 12)(g.nguong) && buoc(0, 8)(g.lai) && trong(g.hua, ['giu', 'loc', 'tat']),
  kiemVan: theo({ n: (x) => nguyen(x, 0, 20), quyet: (x) => trong(x, ['giu', 'loc', 'lai', 'dung']), xong: (x) => typeof x === 'boolean' }),
  tom: {
    y: 'Write your criteria down as numbers before paper trading starts, then leave the rules alone until it ends. If you change them midway, the sessions you have seen are no longer future data and you have to start again.',
    choi: 'Set a stop threshold and a minimum profit, run the algorithm through 40 sessions of paper trading, and decide whether to change the rules when it hits a losing streak.',
  },
  cauHoi: [
    {
      id: 'b38-don-bay-4',
      text: '[[trongmau|Out-of-sample]] and without [[donbay|leverage]], an algorithm had a [[mdd|maximum drawdown]] of 5%. You plan to trade it for real at 4 times leverage, and the most you can take is a 25% drawdown on your account. Allow for a drawdown 1.5 times the old one, like the 150% mark on p. 163 of the book. Does the plan hold up?',
      options: [
        { id: 'on', text: 'Yes. 5% × 4 = 20%, which is still under 25%', why: 'This treats the past as the worst that can happen. The next drawdown can easily be deeper than the ones you have seen, and that is what the extra 1.5 is for.' },
        { id: 'ha', right: true, text: 'No. Bring the leverage down to about 3.3 times', why: '5% × 1.5 × 4 = 30%, more than you can take. 25 ÷ 7.5 gives 3.33 times.' },
        { id: 'giay', text: 'Yes. Two months of paper trading never had a 5% drawdown', why: 'Two months is short, and it is normal not to hit a bad period in that time. It also tells you nothing about how much your account can take.' },
        { id: 'bo', text: 'No. An algorithm with a 5% drawdown isn’t worth using', why: 'A 5% drawdown doesn’t make it a bad algorithm. What needs to change is the leverage, so that the multiplied drawdown stays within what you can take.' },
      ],
    },
    {
      id: 'b38-sua-phi',
      text: 'In week three of paper trading you find a bug in the code that calculates fees: every trade has been charged 0 VND. The entry rules don’t use fees at all. What do you do?',
      options: [
        { id: 'khong', text: 'Leave it alone. Locked means everything is locked', why: 'What you locked is the rules and the parameters. Fees are part of how you measure the result, and with the bug left in, the whole report looks better than the truth.' },
        { id: 'cuoi-ky', text: 'Make a note and take off a rough amount at the end', why: 'Fees can be worked out exactly for every trade, so there is no reason to guess. Taxes and fees should be counted in full during this stage.' },
        { id: 'sua', right: true, text: 'Fix it and recalculate the fees on every recorded trade', why: 'The rules haven’t changed, so the trades are the same ones. Only the measurement gets corrected. You would have to start again from session 1 only if the rules used fees to decide on entries.' },
        { id: 'lai-tu-dau', text: 'Fix it, throw away the three weeks, and start counting again from zero', why: 'That is more caution than you need. The signals and entry times didn’t change, so those three weeks are still data nobody knew in advance.' },
      ],
    },
    {
      id: 'b38-thieu-mot-chut',
      text: 'After 40 sessions the algorithm has made 1.2% a month, under the 1.5% you wrote down. The market went sideways for those two months, and in past sideways periods the algorithm also made only about 1.1%. What goes in the report?',
      options: [
        { id: 'ha-muc', text: 'Pass, with the bar lowered to 1% because the market was bad', why: 'It sounds reasonable, but you only thought of it after seeing the result. If any bar can be lowered like that, your criteria will never reject anything.' },
        { id: 'bo', text: 'Fail. Drop the algorithm and go back to step 1', why: 'It is behaving the way it did in similar periods in the past, so nothing suggests it is broken. Dropping it now is too hasty.' },
        { id: 'tang', text: 'Pass, once leverage is raised enough to reach 1.5%', why: 'More leverage makes the profit look better and the drawdown bigger with it. You would be taking on risk just to hide a number.' },
        { id: 'chua', right: true, text: 'Not passed yet. Keep paper trading with the same rules', why: 'You don’t rewrite the criteria once you know the result. The algorithm is still behaving as it did in the past, though, so it deserves more time.' },
      ],
    },
  ],
};
