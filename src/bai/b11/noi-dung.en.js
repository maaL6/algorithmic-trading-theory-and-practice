import { banGhi, mang, nguyen, theo, trong } from '../kiem.js';

const MUC = [24, 16, 12, 8, 6, 4, 3, 2, 1], bool = (x) => typeof x === 'boolean';
// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, [24, 16, 8, 1]),
  kiemVan: theo({ n: (x) => trong(x, MUC), nam: (x) => mang(x, (y) => y && trong(y.n, MUC) && nguyen(y.s, 1, 999), 60), mo: bool, hieu: bool, doc: bool,
    phieu: (x) => banGhi(x, (k) => trong(k, ['duLieu', 'vao', 'ra', 'aiTra', 'boNeu']), (v) => typeof v === 'string' && v.length <= 240) }),
  tom: {
    y: 'An idea takes minutes to come up with and weeks to test properly. Studying it first and writing it down in numbers you can measure saves work, and makes it more likely that you find a good one.',
    choi: 'Split 48 weeks between studying ideas and testing them, watch one vague sentence turn into several algorithms, then rewrite a rough hypothesis until a computer could follow it.',
  },
  cauHoi: [
    {
      id: 'b11-thieu-ly-do',
      text: 'A hypothesis reads: “If VN30F1M opens at least 1% below the previous close, buy 1 contract. Sell at 8 points of profit, 8 points of loss, or at 14:25.” What should you add before spending two weeks on a backtest?',
      options: [
        { id: 'ly-do', right: true, text: 'Why people who sell at the open would lose out', why: 'The rules are clear enough for a computer. What’s missing is the reason. Who is selling to you cheaply, and are they scared by overnight news? With a reason, you can tell when the idea has stopped working, and you can tell it apart from luck.' },
        { id: 'so-le', text: 'A more precise number than 1%, such as 1.07%', why: 'Picking decimals before you have any data is guessing. Finding the number is a job for optimization, and a number that precise is easy to overfit.' },
        { id: 'chi-bao', text: 'Three more indicators to filter out bad signals', why: 'An indicator is a number calculated from price data. Adding conditions without a reason only adds ways to pass by luck. An idea with fewer parts is easier to test.' },
        { id: 'khong', text: 'Nothing. The rules are clear, so go ahead and test', why: 'It would run, but if it made money you couldn’t tell whether the idea was good or lucky. If you ask why first, you can drop many bad ideas without spending two weeks of backtesting on each one.' },
      ],
    },
    {
      id: 'b11-chiu-lo',
      text: 'You know that any loss over 5% keeps you awake at night. The strategy you want to run is often down 25% before it recovers. The computer places every order. What is most likely to happen?',
      options: [
        { id: 'tat', right: true, text: 'You stop it while it’s losing and miss the recovery', why: 'The computer feels no fear, but you are the one who can stop it. If you stop at the bottom, you take the whole loss and none of the recovery, so your real results end up far worse than the backtest.' },
        { id: 'khong-sao', text: 'Nothing, because the computer trades and you don’t', why: 'The computer only takes emotion out of placing orders. Whether it keeps running is still up to you, and you’ll be deciding on very little sleep.' },
        { id: 'quen', text: 'It’s uncomfortable for a few weeks, then you get used to it', why: 'Some people do, but rarely during their first drawdown. It’s safer to choose a strategy whose losses you can live with.' },
        { id: 'von-them', text: 'You add money to bring the loss back under 5%', why: 'Adding money makes the percentage smaller, but the amount you lost stays the same and could still grow. Few people who lose sleep over 5% would do it.' },
      ],
    },
    {
      id: 'b11-cong-khai',
      text: 'You read about a public strategy that worked for years in the US: buy the stocks that have risen the most and [[bankhong|short]] the ones that have fallen the most. What is a sensible next step?',
      options: [
        { id: 'vi-sao', right: true, text: 'Ask why it makes money, and how much of it works in Vietnam', why: 'A proven strategy is a good place to start. In Vietnam, though, you can’t short stocks yet, you have to wait for the shares you buy, and the fees are different. With half of it gone, what remains is a new hypothesis.' },
        { id: 'chep', text: 'Copy the US parameters exactly, since they worked for years', why: 'Those parameters fit the fees, rules and investors of the US market. The short side can’t even be traded here.' },
        { id: 'bo', text: 'Skip it. Once a strategy is public, the profit is gone', why: 'Profits can shrink when many people know a strategy, but they don’t always disappear. It’s still more likely to work than an idea nobody has ever tried.' },
        { id: 'thu-24', text: 'Collect 23 more strategies and test the whole batch', why: 'If you test a batch without understanding any of it, most of what passes will have passed by luck, as you just saw in the simulation.' },
      ],
    },
  ],
};
