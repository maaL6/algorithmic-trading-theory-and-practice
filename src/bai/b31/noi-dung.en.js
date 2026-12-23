import { nguyen, theo, trong } from '../kiem.js';

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['giu', 'nua', 'khong', 'lo']),
  kiemVan: theo({ van: (x) => nguyen(x, 1, 999), n: (x) => nguyen(x, 0, 1000), buoc: (x) => nguyen(x, 0, 2), quyet: (x) => x === null || trong(x, ['rot', 'giay', 'bo']), loiThe: (x) => nguyen(x, 0, 2), daXong: (x) => nguyen(x, 0, 999) }),
  tom: {
    y: 'Try enough parameter sets and any algorithm will show you a great backtest, even one that only flips a coin. Trust it when the in-sample, out-of-sample, paper trading and small account results agree.',
    choi: 'Try a few hundred parameter sets on a stranger’s algorithm, keep the best one, open the out-of-sample data, and decide whether to put 100 million VND into it.',
  },
  cauHoi: [
    {
      id: 'b31-m-hay-k',
      text: 'Two algorithms haven’t been tested [[trongmau|out-of-sample]] yet. M makes 60% a year and is the best of 500 [[thamso|parameter]] sets. K makes 18% a year with a single set, and the reason for choosing it was written down before the run. You only have time to test one. Which?',
      options: [
        { id: 'k', right: true, text: 'K, because its 18% wasn’t inflated by picking', why: 'K ran one set, chosen in advance, so nothing was gained by picking the best. K may still be a bad algorithm, but its 18% tells you more than M’s 60%.' },
        { id: 'm', text: 'M, because 60% leaves plenty even after a discount', why: 'Flip 500 coins the way this lesson does and the best one makes about 57%. Take out that much luck and M may have nothing left.' },
        { id: 'nhu-nhau', text: 'Either one, since neither has been tested', why: 'The number of tries is real information. Neither has been tested, but M’s number is the best of 500 tries and K’s isn’t.' },
        { id: 'gop', text: 'Try 499 more sets on K to be fair, then compare', why: 'That gives K the same problem M has. You’d end up with two inflated numbers instead of one.' },
      ],
    },
    {
      id: 'b31-hai-muoi-nhom',
      text: 'A fund has 20 teams. Each team writes its own algorithm and opens the 75 sessions of out-of-sample data exactly once. The top team makes 50% a year. The others range from −50% to 35%. The director wants to fund the top team, because nobody looked more than once. What do you say?',
      options: [
        { id: 'van-lua', right: true, text: 'The fund looked 20 times, so the top team may just be lucky', why: 'Take 20 algorithms with no alpha that move about 1% a session and run them on 75 sessions. On average, the best one still shows about 54% a year. Have this team trade new prices before giving it money.' },
        { id: 'dung-luat', text: 'I agree, because every team followed the one-look rule', why: 'Each team did follow the rule. But the director is picking the best of 20 teams, and that pick is what inflates the number.' },
        { id: 'chia-deu', text: 'Split the money across all 20 teams and avoid choosing', why: 'The teams are spread from −50% to 50% around zero, exactly what luck would give you. Splitting the money still costs fees, and no team has shown it has any alpha.' },
        { id: 'mo-lai', text: 'Have the top team run the same 75 sessions once more', why: 'The same algorithm on the same data gives the same number. To learn more, you need sessions nobody has run yet.' },
      ],
    },
    {
      id: 'b31-luat-lai-suat',
      text: 'In early 2023 you write an algorithm and set aside 2022 as your out-of-sample data. You add a rule: stop buying when interest rates are rising fast. On 2022 the results look great. How much can you trust them?',
      options: [
        { id: 'biet-truoc', right: true, text: 'Not much. You knew how 2022 went when you wrote the rule', why: 'The algorithm had never seen 2022, but you had: rates rose and prices fell hard. You wrote the rule knowing the answer, so the real test is months that haven’t happened yet.' },
        { id: 'tin', text: 'A lot. No parameter was ever tuned on the 2022 data', why: 'The parameters never touched 2022, but the idea did. Data that’s out-of-sample for the algorithm may not be out-of-sample for the person who wrote it.' },
        { id: 'cam', text: 'Not at all. An algorithm isn’t allowed to use interest rates', why: 'Interest rates are public, so you can use them. The problem is how you tested. The rule itself could still be a good one.' },
        { id: 'them-nam', text: 'A lot, as long as you add 2021 to the test data', why: 'You already know prices rose sharply in 2021 too. Another year you know about doesn’t make the test any more objective.' },
      ],
    },
  ],
};
