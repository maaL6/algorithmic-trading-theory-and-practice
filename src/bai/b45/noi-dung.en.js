import { so } from '../kiem.js';

const donBay = (x) => so(x, 0.5, 5);

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 10,
  kiemPhieu: donBay,
  kiemVan: (p) => Array.isArray(p.levels) && p.levels.length > 0 && p.levels.every(donBay),
  tom: {
    y: 'More leverage doesn’t always mean more profit. The Kelly criterion gives the level that grows your capital fastest in the long run. Beyond that point you earn less and less, until even a good algorithm loses money.',
    choi: 'Move the leverage to find the level that grows 100 million VND the most over 3,000 trades, and see how 200 other desks do at the same level.',
  },
  cauHoi: [
    {
      id: 'b45-cuoc-40',
      text: 'In a betting game you win 60% of the time. A win pays as much as you bet, and a loss takes your bet. The [[kelly|Kelly criterion]] says to bet 20% of your money each time. A friend bets 40% instead: “If I have an edge, I’ll get there faster by betting double.” What is your friend’s typical result after 300 bets?',
      options: [
        { id: 'mat-nua', right: true, text: 'About half the money is gone', why: 'In log terms, each 40% bet changes your friend’s money by 0.6 × ln 1.4 + 0.4 × ln 0.6 = −0.24% on average. After 300 bets, the median player has about 48% left. The game still favors the player. The bets are simply too big.' },
        { id: 'gap-doi', text: 'Twice the profit of someone who bets 20%', why: 'Bigger bets win more, but the damage from each loss grows even faster. Past the Kelly point, every extra bit you bet earns you less.' },
        { id: 'it-hon', text: 'A profit, just a little smaller than with 20%', why: 'Past its peak, the Kelly curve falls off quickly. At double Kelly your growth is already back to around zero, and in this game it is slightly negative.' },
        { id: 'chay', text: 'Wiped out within the first few dozen bets', why: 'Each loss takes 40% of what’s left, so the money never quite reaches zero. It does swing wildly: about 3 in 10 players drop below 5% of their starting money at some point in the first 50 bets. But that isn’t the typical result.' },
      ],
    },
    {
      id: 'b45-ty-le-that',
      text: 'Your [[kiemthu|backtest]] showed a 50% win rate, so you run the algorithm at 2.17x leverage. After a very large number of real trades, you know for sure that the win rate is only 49%. Winners still make 2% and losers still lose 1.84%. What do you do with the leverage?',
      options: [
        { id: 'mot-mot', right: true, text: 'Cut it to about 1.1x', why: '49% ÷ 1.84% − 51% ÷ 2% = 1.13. One percentage point off the win rate takes away almost half of the best leverage. That’s why a backtest that looks too good is so dangerous.' },
        { id: 'giu', text: 'Keep 2.17x, since one percentage point is nothing', why: 'This algorithm’s edge was thin to begin with: a win and a loss together make only 0.12%. Losing one point of win rate costs nearly half of that edge, so 2.17x is now almost double the best level.' },
        { id: 'tang', text: 'Raise it to make up for the missing wins', why: 'When your edge shrinks, your bets should shrink too. Raising the leverage now takes you even further past the peak.' },
        { id: 'chut-xiu', text: 'Trim it a little, to about 2.13x', why: 'You get 2.13 by scaling the leverage down by 49/50, just like the win rate. But Kelly is the difference between two large, nearly equal numbers, here 26.6 and 25.5, so a small change in the win rate moves the result a lot.' },
      ],
    },
    {
      id: 'b45-ky-vong-am',
      text: 'An algorithm wins 45% of its trades. Winners make 2% and losers lose 2%. Which level of leverage makes it profitable in the long run?',
      options: [
        { id: 'khong', right: true, text: 'None of them, so don’t run it', why: '45% ÷ 2% − 55% ÷ 2% = −5. A negative Kelly tells you not to put any money in. Leverage only magnifies an edge you already have. It can’t create one.' },
        { id: 'nho', text: 'A low one, around 0.5x', why: 'Low leverage only makes you lose more slowly. The expected value of every trade is still negative.' },
        { id: 'lon', text: '5x, so one winner covers several losers', why: 'At 5x, winners and losers both become five times as big, so the net loss gets bigger too.' },
        { id: 'nhieu-lenh', text: '1x, as long as it makes enough trades', why: 'The more trades you make, the closer your result gets to the expected value, as you saw in lesson 2. Here that value is negative.' },
      ],
    },
  ],
};
