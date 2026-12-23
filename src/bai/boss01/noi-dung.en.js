// Ids, capital changes and the right answers must match noi-dung.js: both versions share one saved progress.
// Every round is also a review question, so "text" has to make sense without the table next to it.
export default {
  ten: 'Your first algorithm goes live',
  phut: 8,
  moDau: [
    'Your desk has 100 million VND and is about to put its first algorithm on the [[phaisinh|derivatives]] market. Along the way someone will try to sell you an algorithm, the system will get stuck in a loop, and a price feed will fall behind.',
    'You don’t have to guess where the price is going. You only have to keep your capital when something goes wrong.',
  ],
  von: { dau: 100, dat: 80, donVi: 'million VND' },
  vong: [
    {
      id: 'x01-chen-thanh', bai: [6, 2], tom: 'An algorithm for sale, 62% profit',
      text: 'Someone offers to sell you an algorithm for 10 million VND. On past data it made 62% over 40 trades, and it uses the best of the 500 parameter sets the seller tried. What do you do?',
      options: [
        { id: 'khong', right: true, von: 0, text: 'Turn it down. That 62% doesn’t prove anything yet', why: 'Try 500 sets, show off the best one, and it will nearly always look good, even if the algorithm has no edge at all. 40 trades are also a long way from the 300 the book asks for, and nobody has run it on out-of-sample data.' },
        { id: 'mua', von: -10, text: 'Buy it. One good month pays back the 10 million', why: 'You just paid 10 million for the luckiest of 500 parameter sets. Its past looks good because that is exactly how it was chosen.' },
        { id: 'mua-nho', von: -14, text: 'Buy it and trade real money in small size, to be safe', why: 'On top of the 10 million you paid, you lose another 4 million. Trading small makes you lose more slowly. It doesn’t give the algorithm an edge. You also skipped out-of-sample backtesting and paper trading.' },
        { id: 'thu-them', von: -5, text: 'Pay 5 million to have the seller try another 500 sets', why: 'The more sets you try on the same past data, the better the winner looks by luck alone. What you need is data the algorithm has never used.' },
      ],
    },
    {
      id: 'x01-ban-tu-dong', bai: [5, 1], tom: 'Judging a system when you approve the trades',
      text: 'You wrote a system that proposes trades, and you approve each one by hand. In two weeks it proposed 60 trades, you approved 35, and the account lost 3 million VND. You want to know whether the algorithm is any good. What do you do?',
      options: [
        { id: 'ca-60', right: true, von: 0, text: 'Work out the result of all 60 proposals, including the 25 you skipped', why: 'Your account mixes two things, the algorithm’s signals and your choices. Until you separate them, you can’t tell which one is losing money. And 60 trades are only enough to be suspicious, not enough to be sure.' },
        { id: 'chi-35', von: -6, text: 'Study the 35 you approved, since that was the real money', why: 'You picked those 35 yourself, in whatever mood you were in. If you change the algorithm based on them, you may well fix the wrong thing.' },
        { id: 'bo-luon', von: -4, text: 'Nothing more. It lost money, so the algorithm is bad', why: 'You may have thrown away a good algorithm just because you skipped the trades that would have made money. Two weeks of work are gone.' },
      ],
    },
    {
      id: 'x01-vong-lap', bai: [3], tom: 'A loop that buys high and sells low',
      text: 'At 9:14 the log shows the system buying 2 contracts every 3 seconds and selling them again 0.7 points lower. The desk is losing 2.8 million VND a minute. What do you do first?',
      options: [
        { id: 'tat', right: true, von: -3, text: 'Stop the system, then check for positions still open', why: 'A buy-and-sell loop loses money every minute it runs, so stopping it comes first. Do it at once and it costs about one minute, 2.8 million. Then check for open contracts, because they keep gaining and losing money after the system has stopped.' },
        { id: 'tim-loi', von: -14, text: 'Open the code and find the bug, five minutes at most', why: 'While you search for five minutes, the system keeps losing: 5 × 2.8 = 14 million. Knight Capital lost $440 million in 45 minutes by letting its orders run like this.' },
        { id: 'doi-chieu', von: -12, text: 'Flip the signal so that it buys low and sells high', why: 'Each cycle loses because the system buys at the price sellers are asking and sells at the price buyers are offering. Flip the signal and it still pays that gap every time. A rushed fix on a running system can also add new bugs.' },
        { id: 'cho', von: -14, text: 'Wait a few minutes to see if the price comes back', why: 'You aren’t losing because the price went the wrong way, so waiting won’t win anything back. Every minute costs another 2.8 million.' },
      ],
    },
    {
      id: 'x01-dung-hinh', bai: [3, 4], tom: 'Three price feeds that disagree',
      text: 'The system gets prices from three feeds. At 9:41, feed A says 1,252.0 and hasn’t moved for 40 seconds. B and C both say about 1,246 and are changing all the time. The system is using feed A and is about to buy. What rule do you set?',
      options: [
        { id: 'bo-phieu', right: true, von: 0, text: 'Go with the two that agree, drop A and raise an alert', why: 'When only two feeds disagree, you can’t tell which one is wrong. A third one settles it. A price that sits still for 40 seconds while the market is moving is a sign of delayed data.' },
        { id: 'trung-binh', von: -5, text: 'Take the average of all three', why: 'The average is about 1,248, a price that none of the feeds shows. One broken feed pulls the whole number off, and nobody notices.' },
        { id: 'tin-a', von: -9, text: 'Stick with A. It has always been the fastest', why: 'The system believes the price is 1,252 when the market is already at 1,246. It will place an order based on a price that no longer exists.' },
      ],
    },
    {
      id: 'x01-so-lenh', bai: [3, 2], tom: 'Buying 2 contracts when hardly anyone is selling',
      text: 'You need to buy 2 VN30 contracts for a far-off [[kyhan|contract month]] that very few people trade. The last trade was at 1,250.0. In the [[solenh|order book]], only 1 contract is for sale at 1,250.1, and the next seller wants 1,270. A [[lenhthitruong|market order]] fills at any price until it has both contracts. A [[lenhlo|limit order]] never pays more than the price you set. Which way do you go?',
      options: [
        { id: 'chia', right: true, von: 0, text: 'Place a limit order near 1,250 and wait for more sellers', why: 'The contract at 1,250.1 fills right away. The other one takes patience, and maybe nobody ever sells at that price. In return, you don’t pay an extra 20 points, or 2 million VND, just to be quick.' },
        { id: 'thi-truong', von: -2, text: 'Send one market order for both and be done with it', why: 'One contract fills at 1,250.1. The other fills at 1,270, because nobody is selling for less. That one alone costs 20 points more than the last trade: 20 × 100,000 = 2 million VND.' },
        { id: 'gia-gan', von: -2, text: 'Just buy. The last price was 1,250, so you’ll fill near it', why: 'The last price belongs to somebody else’s trade. Yours fills against the people selling now, and they have only 1 contract near that price. The second one fills at 1,270 and costs you 2 million VND.' },
      ],
    },
    {
      id: 'x01-truot-cua', bai: [6], tom: 'A small account far behind the backtest',
      text: 'Your small account test has run for two months. Real [[truotgia|slippage]] is three times what you assumed in the backtest, and the profit is gone. What comes next?',
      options: [
        { id: 've-1', right: true, von: 0, text: 'Go back to step 1 with the slippage you just measured', why: 'If the slippage was wrong, so were the results of every earlier step. The number you measured is the most valuable thing these two months gave you. The next hypothesis has to make money even with that much slippage.' },
        { id: 'va', von: -9, text: 'Tune the parameters until the last two months are profitable, then carry on', why: 'Two months is a tiny sample to tune on, and you would be skipping every test that comes after tuning.' },
        { id: 'len-von', von: -15, text: 'Add capital, since the backtest still looks great', why: 'That backtest uses a slippage figure you now know is wrong. More capital only makes the real loss bigger, and bigger orders suffer even more slippage.' },
      ],
    },
  ],
  khiThang: 'You kept your capital through a stretch where almost anything could break. The decisions worth the most here are turning down an algorithm that looks too good, stopping the system before you look for the bug, and not adding capital after a disappointing small account test.',
};
