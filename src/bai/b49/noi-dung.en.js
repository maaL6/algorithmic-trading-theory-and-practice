import { mang, nguyen, theo, trong } from '../kiem.js';

const co = (x) => x === true;
const hop = theo({
  ve: co, chon: (x) => mang(x, (i) => nguyen(i, 0, 5), 2) && new Set(x).size === x.length, lat: co,
  ma: (x) => trong(x, ['FPT', 'NSC']), luat: (x) => trong(x, ['mot', 'muoi', 'giam']), tien: (x) => typeof x === 'boolean',
  xao: (x) => mang(x, (k) => /^(FPT|NSC)-(mot|muoi|giam)$/.test(k), 6), dai: (x) => trong(x, [60, 250, 1000]),
});

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 9,
  kiemPhieu: (g) => nguyen(g, 0, 100),
  kiemVan: (p) => !Array.isArray(p) && hop(p) && Object.keys(p).length > 0,
  tom: {
    y: 'Purely random prices still produce charts that seem to have a trend, and bad decisions can still make money several times in a row. Before you believe in a pattern, test it over a large number of trades and be able to explain where the profit comes from.',
    choi: 'Look at 100 stocks with random prices, find the two real stocks among six charts, then pick a trading rule and run it again on shuffled prices.',
  },
  thuatNgu: {
    phepxao: ['Shuffle test', 'You shuffle the order of the sessions many times and run the rule again after each shuffle. If it often does just as well on shuffled prices, nothing suggests that the profit came from a pattern. Statisticians call this a permutation test.'],
  },
  cauHoi: [
    {
      id: 'b49-cuoc-thi',
      text: 'Your company holds a contest. Each of its 1,000 employees places five [[lenh|trades]] in one day, and every trade wins or loses the same amount. By the end of the day, 30 people have won all five. Your boss wants to give them real money to trade. What do you say?',
      options: [
        { id: 'xu', right: true, text: 'Coin flips would give about as many, so you can’t pick anyone yet', why: 'The chance of winning five coin flips in a row is 1 in 32, so about 31 out of 1,000 people would manage it. That makes 30 no better than luck. To find out who is really good, you’d need to see a few hundred more trades from each of them.' },
        { id: 'hiem', text: 'Go ahead, since the chance of winning all five is only about 3%', why: 'The 3% applies to one person you chose in advance. When 1,000 people try, about 31 of them will win all five even if nobody has any skill.' },
        { id: 'them', text: 'Have the 30 place five more trades, and fund whoever wins them all', why: 'Even if all 30 were just flipping coins, there’s about a 61% chance that at least one of them would win five in a row again. You’d probably find such a person and still not know whether it was skill or luck.' },
        { id: 'gop', text: 'Split the money across all 30, so that luck cancels out', why: 'Put 30 people with no edge together and you get a group with no edge. Their good and bad luck cancels out, but the taxes and fees add up.' },
      ],
    },
    {
      id: 'b49-xao-410',
      text: 'A rule made 22% over five years of real prices, after taxes and fees. You [[phepxao|shuffle the sessions]] 1,000 times and run the rule again each time. In 410 of those runs, it makes more than 22%. What do you conclude?',
      options: [
        { id: 'chua', right: true, text: 'No sign of a pattern, since shuffled prices often do this well too', why: 'Shuffling wipes out every pattern, and yet about 4 times in 10 the rule did better than before. It may simply be that this stock rose a lot over those five years, so anyone holding it made money.' },
        { id: 'ben', text: 'The rule is very robust, since it makes money even on shuffled prices', why: 'It sounds like a rule that works in any conditions. But there’s nothing left to predict in shuffled prices, so a profit there means the rule isn’t what earned it.' },
        { id: 'xao-them', text: 'It’s too early to say, so shuffle another 10,000 times to be sure', why: 'More shuffles would only make the 41% slightly more precise. It’s so far from 5% that another 10,000 wouldn’t change your conclusion.' },
        { id: 'tham-so', text: 'Tune the parameters until fewer than 50 runs beat it, then use it', why: 'That would be fitting the algorithm to the shuffle test itself. Try enough parameter sets and one of them will pass even on random prices.' },
      ],
    },
    {
      id: 'b49-ly-do',
      text: 'Two algorithms both made 60% in a [[kiemthu|backtest]], and both passed the shuffle test. A buys just before the dates when index funds have to buy, on a published schedule. B buys in the 17th session after every full moon. You have 100 million VND to invest. What do you do?',
      options: [
        { id: 'a', right: true, text: 'Choose A, because you know who is paying you and can tell when that stops', why: 'With A, you can check whether the reason still holds. Do the funds still buy on that schedule? Are too many people buying ahead of them already? Once the reason is gone, you know it’s time to stop. With B, you only find out by losing money.' },
        { id: 'b', text: 'Choose B, because few people would think of it, so it’s still untapped', why: 'It’s true that few people trade this way. But if you try enough numbers like 17, one of them is bound to look good on old data, and there’s no reason for it to happen again.' },
        { id: 'nhu-nhau', text: 'Choose either one, because the same results mean the same risk', why: 'The same results only tell you that the past looked the same. When the algorithm starts losing, you know what to check with A. With B, you have nothing to go on.' },
        { id: 'chia', text: 'Put 50 million into each, so that you don’t have to choose', why: 'Splitting the money does limit the damage if one of them fails. But half of it would still be in B, which you can’t explain and wouldn’t know when to stop.' },
      ],
    },
  ],
};
