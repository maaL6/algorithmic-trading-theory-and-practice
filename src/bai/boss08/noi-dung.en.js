// Ids, capital changes and the right answers must match noi-dung.js: both versions share one saved progress.
// Every round is also a review question, so "text" has to make sense without the table next to it.
export default {
  ten: 'A year with the fund’s money',
  phut: 11,
  moDau: [
    'A small fund lets you manage its money for a year. It also sets aside a reserve of 100 million VND. Whenever you pick something worse than the best choice available, the difference comes out of that reserve.',
    'You have seven decisions to make this year, and almost every one comes with an attractive number that catches your eye first.',
  ],
  von: { dau: 100, dat: 80, donVi: 'million VND' },
  vong: [
    {
      id: 'x08-hai-thuoc', bai: [43], tom: 'Two proposals, two benchmarks',
      text: 'The fund has 100 million VND for one of two proposals. X buys stocks and holds them. It made 26% last year, while the [[vnindex|VN-Index]] rose 34%. Y is [[trunglap|market-neutral]] and made 8%, in a year when a bank deposit paid 4%. The fund always shorts [[hopdongtuonglai|futures]] to take out whatever the market gave, so it keeps only what the algorithm added. Ignore the cost of doing that. If both do as well this year as last year, who gets the money?',
      options: [
        { id: 'y', right: true, von: 0, text: 'Y, even though it only made 8%', why: 'Take out the market and X is left with 26 − 34 = −8%, while Y still has its 8%. On 100 million VND, Y makes 8 million and X loses 8 million.' },
        { id: 'x', von: -16, text: 'X, because 26% is more than three times 8%', why: 'Almost anyone who held stocks made money that year, and X still finished 8 points behind the VN-Index. Take out the market and it loses 8 million, which is 16 million worse than Y.' },
        { id: 'chia', von: -8, text: 'Both, with 50 million each to balance things out', why: 'The half in X loses 4 million and the half in Y makes 4 million, so you break even. Giving it all to Y would have made 8 million.' },
        { id: 'gui', von: -4, text: 'Neither. Put it in the bank at 4%', why: 'It’s safe, but the deposit rate is exactly what you measure a market-neutral algorithm against, and Y beats it by 4 points. You miss out on 4 million.' },
      ],
    },
    {
      id: 'x08-cung-dao-dong', bai: [43], tom: 'The same volatility limit',
      text: 'The fund gives you another 100 million VND, on the condition that [[dolechchuan|volatility]] stays within 16% a year. Algorithm P makes 28% with a volatility of 25%. Algorithm Q makes 13% with a volatility of 8%. You can borrow or deposit money at 3%. A plan that goes over 16% gets sent back, and redoing it takes a quarter. Which plan do you submit?',
      options: [
        { id: 'q-hai', right: true, von: 0, text: 'Q, with enough borrowed money to double its size', why: 'Q’s Sharpe ratio is (13 − 3) ÷ 8 = 1.25, and P’s is (28 − 3) ÷ 25 = 1. At double size, Q’s volatility is exactly 16% and its return is 13 × 2 − 3 = 23%.' },
        { id: 'p-bot', von: -4, text: 'P with 64% of the money, and the rest in the bank', why: 'Volatility comes to 64% × 25 = 16%, right at the limit. The return is 3 + 64% × (28 − 3) = 19%. That is 4 million less than Q at double size, because P has the lower Sharpe ratio.' },
        { id: 'q-mot', von: -10, text: 'Q without borrowing anything, to be safe', why: 'Volatility is only 8%, half of what the fund allows. A 13% return is decent, but the same algorithm makes 23% when you use the whole limit.' },
        { id: 'p-het', von: -5, text: 'P with all the money, since 28% is the highest return', why: 'A volatility of 25% breaks the limit, so the plan gets sent back. For a quarter the money sits in the bank at 3% instead of earning 23%. A quarter of that 20% gap is 5 million.' },
      ],
    },
    {
      id: 'x08-hai-tram-ho-so', bai: [43], tom: 'Picking one out of 200 applicants',
      text: 'Two hundred people send the fund their track records. Z tops the list with 5 wins in 6 trades. W has 1,100 wins in 2,000 trades. For both of them, a win makes 1 million VND and a loss costs 1 million. The fund has capital for exactly 100 more trades. Who gets them?',
      options: [
        { id: 'w', right: true, von: 0, text: 'W, who wins only 55% of the time', why: 'If a million people each flipped a coin 2,000 times, only about 4 of them would get 1,100 or more heads. With 200 applicants, it’s next to impossible for luck to produce a record like W’s. At a 55% win rate, 100 trades have an expected profit of 10 million.' },
        { id: 'z', von: -10, text: 'Z, who wins 83% of the time', why: 'If 100 people each flip a coin 6 times, about 11 of them get 5 or more heads. Among 200 applicants, some 22 could match Z without knowing anything. If Z is just flipping coins, the expected profit is zero.' },
        { id: 'nua', von: -5, text: '50 trades each, to see who is better', why: 'The 50 trades you give Z are expected to break even, so you miss the 5 million they would have made with W. And 50 trades are too few to tell skill from luck.' },
        { id: 'cho', von: -9, text: 'Nobody yet. Wait until Z has 2,000 trades too', why: 'The 2,000 trades W has made already tell you enough. Waiting for Z gives up nearly all of this year’s expected 10 million, in exchange for about 1 million in bank interest.' },
      ],
    },
    {
      id: 'x08-tim-sut', bai: [44], tom: 'Sizing by the maximum drawdown',
      text: 'Over eight months, an algorithm’s month-end balance was 200, 260, 221, 234, 208, 300, 252 and 290 million VND, with no deposits or withdrawals. The fund sets one condition: if the past [[mdd|maximum drawdown]] happens again, you may lose up to 20 million, and anything beyond that comes out of the reserve. Every 100 million you put in is expected to earn 10 million. How much do you put in?',
      options: [
        { id: 'tram', right: true, von: 0, text: '100 million', why: 'The deepest fall is from 260 to 208, which is 20%. The balance climbed to 234 along the way but never got back above 260, so it all counts as one drawdown. 20 ÷ 20% = 100 million.' },
        { id: 'tram-hai-lam', von: -5, text: '125 million', why: 'This uses the fall from 300 to 252, which is 16%. It cost 48 million, almost as much as the 52 million of the other one, but drawdown is measured in percent, so it isn’t the deepest. If the 20% comes back, you lose 25 million, which is 5 million too much.' },
        { id: 'tram-sau', von: -12, text: '160 million, because the account is up 45%', why: 'The 45% only compares the last month with the first. It doesn’t show how far the account fell in between. Another 20% drawdown on 160 million costs you 32 million, which is 12 million too much.' },
        { id: 'sau', von: -4, text: '60 million', why: 'This measures a drop from 300 to 200, or one third. But the 200 came before the 300, so the account never fell like that. You put in 40 million too little and miss out on 4 million of profit.' },
      ],
    },
    {
      id: 'x08-hen-ve-dinh', bai: [44], tom: 'When will the account be back at its peak?',
      text: 'A client’s account has dropped from 160 million VND to 120 million, a loss of 25%. You have to tell the client how long it will take to get back to 160 million. Every quarter you are late costs you 6 million in compensation. Every quarter you promise beyond what you need cuts your fee by 2 million. The algorithm makes a steady 8% a quarter, and the profit stays in the account. How many quarters do you promise?',
      options: [
        { id: 'bon', right: true, von: 0, text: '4 quarters', why: 'Getting from 120 back to 160 takes a gain of 33.3%, because you have less money left to grow. At a compounded 8% a quarter, three quarters give you 26% and four give you 36%, so you need all four.' },
        { id: 'ba', von: -6, text: '3 quarters, since a 25% loss needs a 25% gain', why: 'A 25% gain on 120 million only gets you to 150. After losing 25% you need 33.3% to get back, so you are a quarter late.' },
        { id: 'hai', von: -12, text: '2 quarters, since it usually bounces back hard after a fall', why: 'Two quarters at 8% only take 120 to 140 million. Nothing in the numbers says the algorithm runs faster just because it has lost money. You are two quarters late.' },
        { id: 'bay', von: -6, text: '7 quarters, to be really sure', why: 'You won’t be late, but you promised three quarters too many, and that costs you 6 million in fees. You could work out the 33.3% from the start, so you didn’t need that much padding.' },
      ],
    },
    {
      id: 'x08-tran-sut', bai: [44, 45], tom: 'Kelly says 3x, the fund allows a 30% drawdown',
      text: 'Without borrowing, an algorithm makes 6 million VND a year, and its maximum drawdown in the [[kiemthu|backtest]] was 10%. [[donbay|Leverage]] multiplies both numbers. The [[kelly|Kelly criterion]] says 3x. The fund has a rule: if the account falls more than 30%, it takes its money back and you are charged 30 million. In the fund’s experience, one year in every three the real drawdown is 1.5 times the one in the backtest. How much leverage do you use?',
      options: [
        { id: 'hai', right: true, von: 0, text: '2x', why: 'In a bad year the drawdown is 10% × 1.5 × 2 = 30%, which reaches the limit without going over it. You get to keep trading every year, with an expected profit of 12 million a year.' },
        { id: 'ba', von: -10, text: '3x, just as Kelly says', why: 'In a bad year the account falls 45% and the fund takes its money back. The expected profit is two thirds of 18 million minus one third of 30 million, which leaves 2 million. Kelly looks for the fastest growth, and it has no idea the fund has a drawdown limit.' },
        { id: 'mot', von: -6, text: '1x, with nothing borrowed', why: 'You never get anywhere near 30%, but your expected profit is only 6 million. You could go up to 2x and still not cross the limit in a bad year.' },
        { id: 'hai-ruoi', von: -12, text: '2.5x, halfway between 2x and 3x', why: 'In a bad year the account falls 37.5%. That is still over 30%, so the fund still takes its money back. You pay the same penalty as at 3x and make less in the good years, which brings your expected profit to exactly 0.' },
      ],
    },
    {
      id: 'x08-nam-tram-lenh', bai: [45], tom: 'Choosing leverage for 500 trades',
      text: 'This time the fund gives you 20 million VND and accepts any risk. The account can fall as far as it likes, as long as the money grows as fast as possible over 500 trades. The algorithm wins 52% of its trades, with 2% gained on a win and 2% lost on a loss. Assume those numbers are certain. How much [[donbay|leverage]] do you use?',
      options: [
        { id: 'hai', right: true, von: 0, text: '2x', why: 'Kelly’s formula gives 52% ÷ 2% − 48% ÷ 2% = 2. After 500 trades, the typical (median) result is a profit of about 10 million, the highest at any leverage.' },
        { id: 'mot', von: -3, text: '1x, with nothing borrowed', why: 'The typical result is still a profit of about 7 million, 3 million short of the best. Your money grows more slowly, but the ride is smoother. Of all the wrong answers, this one costs the least.' },
        { id: 'bon', von: -10, text: '4x, because when you have an edge you should push it', why: 'At twice the Kelly level, your money barely grows at all. Typically you go through 500 wild trades and end up right back at 20 million.' },
        { id: 'nam', von: -18, text: '5x, to make the most on every winning trade', why: 'The losing trades cost the most too, so over a typical run of wins and losses your capital slowly shrinks. The typical result is a loss of about 8 million, even though the algorithm has a real edge.' },
      ],
    },
  ],
  khiThang: 'You kept enough of the fund’s reserve. In seven rounds, the most eye-catching return almost never pointed to the right choice. The benchmark, the drawdown and the number of trades did.',
};
