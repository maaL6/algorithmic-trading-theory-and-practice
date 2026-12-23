// Ids, capital changes and the right answers must match noi-dung.js: both versions share one saved progress.
// Every round is also a review question, so "text" has to make sense without the table next to it.
export default {
  ten: 'Moving week at the exchange',
  phut: 10,
  moDau: [
    '23 December 2026 is the last day stocks trade on HNX. From 28 December they trade on HOSE. Your desk has 100 million VND, two algorithms, and a lot of data to deal with before the week is over.',
    'Every loss in this fight comes from the way you buy, clean, store or fetch data.',
  ],
  von: { dau: 100, dat: 80, donVi: 'million VND' },
  vong: [
    {
      id: 'x03-goi-du-lieu', bai: [26], tom: 'Choosing data for a stock algorithm',
      text: 'Your new algorithm looks for stocks that [[khoingoai|foreign investors]] have [[muarong|net bought]] for 5 sessions in a row and that trade below book value (assets minus debts, divided by the number of shares). It buys them and sells three months later. There are four data packages. P1 has ten years of second-by-second prices, for 9 million VND. P2 has end-of-day prices and financial statements, for 1 million. P3 is P2 plus the trades of foreign investors, for 2 million. P4 has everything, for 14 million. Which one do you buy?',
      options: [
        { id: 'g3', right: true, von: -2, text: 'P3, for 2 million', why: 'The buying rule has two conditions: net buying by foreign investors, and the price compared with book value. P3 has the data for both. And if you hold for three months, end-of-day prices are all you need.' },
        { id: 'g1', von: -9, text: 'P1, because more detailed prices make a better backtest', why: 'You get ten years of second-by-second prices, but you don’t know what foreign investors bought or what the book value was. You can’t check either condition, so the 9 million is wasted.' },
        { id: 'g2', von: -5, text: 'P2, and drop the foreign investor condition for now', why: 'Take away a condition and you have a different algorithm, one nobody has backtested. On top of 1 million for the data, you lose about 4 million trying out a rule you never meant to use.' },
        { id: 'g4', von: -14, text: 'P4. With everything in it, nothing can be missing', why: 'Nothing is missing, true. But you pay 12 million more than for P3 to get second-by-second prices the algorithm never uses, and you still have to clean and store them.' },
      ],
    },
    {
      id: 'x03-loc-bay-phan-tram', bai: [27, 26], tom: 'A filter that deletes every move above 7%',
      text: 'You are cleaning the price history of a stock that used to be listed on HNX. An old filter deletes every day on which the price moves more than 7%, because HOSE allows ±7% at most. It has just deleted three days: −9.4%, +8.1% and −99.9%. But until 28 December 2026, this stock followed the HNX [[biendo|daily price limit]] of ±10%. What do you do?',
      options: [
        { id: 'theo-san', right: true, von: 0, text: 'Filter by the limit of the exchange it was on that day', why: 'The −9.4% and +8.1% days are within ±10%, so those prices are real and have to stay. No exchange allows −99.9%. Most likely the price that day was recorded in thousands of VND instead of VND.' },
        { id: 'giu', von: -9, text: 'Keep the filter. Three days out of several years hardly matter', why: 'One of the deleted days is the worst drop of all, so the backtest makes this stock look less risky than it is. You feel safe putting in all 100 million. Then it falls more than 4.5% two sessions in a row, and you lose about 9 million.' },
        { id: 'tat', von: -12, text: 'Turn the filter off and restore all three days, as in the raw data', why: 'On the −99.9% day the price is a thousandth of what it was. In the backtest, the algorithm buys at that price and makes a thousand times its money. You believe the result, trade real money for two weeks, and stop only after losing 12 million.' },
      ],
    },
    {
      id: 'x03-hai-ban-sao', bai: [27, 28], tom: 'Two sources with the same missing minutes',
      text: 'You are [[vithemua|long]] 4 VN30 contracts and watching three price sources. Since 10:05, sources A and B have both been stuck at 1,248.2, and both have no price at 10:07 and 10:09. Source C has been falling steadily and is at 1,243.7 by 10:09. Your system has a rule: if two sources agree, trust them. Which source do you trust?',
      options: [
        { id: 'c', right: true, von: -2, text: 'C for now, because A and B look like one source', why: 'Two independent sources are unlikely to miss exactly the same two minutes. B probably gets its data from A, so the fact that they agree proves nothing. Acting on C means closing at around 1,243, about 5 points down on 4 contracts, which costs 2 million.' },
        { id: 'a-b', von: -14, text: 'A and B, because two sources that agree beat one', why: 'Agreement only counts when the sources are independent. The system trusts a price that isn’t moving, so the stop-loss never triggers. By the time A comes back, the price is down 35 points, and you lose 35 × 4 × 100,000 = 14 million.' },
        { id: 'tb', von: -6, text: 'The average of all three', why: 'The average is 1,246.7, a price none of the sources reported, because two of the three numbers have been stuck for minutes. The stop-loss triggers late, when you are already 15 points down. That is 6 million.' },
        { id: 'cho', von: -14, text: 'None of them. Wait until A and B have prices again', why: 'If you held nothing, waiting would make sense. With 4 contracts open, waiting is a decision too. By the time A comes back the price is down 35 points, and you lose 14 million, just as if you had trusted A and B.' },
      ],
    },
    {
      id: 'x03-khoi-dong-lai', bai: [29, 28], tom: 'The system restarts and thinks it holds nothing',
      text: 'Your system froze at 10:12 and came back at 10:14. According to its memory, it holds 0 contracts. You ask your broker’s [[api|API]], and the account is [[vithemua|long]] 3 contracts. At that very moment, another signal to buy 3 contracts appears. What do you do first?',
      options: [
        { id: 'tai-khoan', right: true, von: 0, text: 'Update the position from the account, then look at the signal', why: 'The account tells you what you really hold. What the system had in memory was lost when it froze. Once updated, it sees that it already has its 3 contracts and doesn’t buy more.' },
        { id: 'mua', von: -12, text: 'Follow the signal and buy 3 contracts, then check the position later', why: 'You now hold 6 contracts while the system thinks it has 3. The price drops 20 points, and the stop-loss closes 3 of them. Nobody is watching the other 3. All 6 are down 20 points, or 20 × 6 × 100,000 = 12 million.' },
        { id: 'ban', von: -3, text: 'Sell the 3 contracts so the account matches the system', why: 'The system is wrong, and you are changing the account to agree with it. You close a position that was going according to plan, then have to follow the signal and buy back 10 points higher: 10 × 3 × 100,000 = 3 million.' },
        { id: 'gui-het', von: -8, text: 'Send all of this morning’s orders again to rebuild the data', why: 'Every order you send is a real one, so this is no way to recover data. Some of the old orders fill a second time and leave you with 4 extra contracts. The price goes 20 points against you: 20 × 4 × 100,000 = 8 million.' },
      ],
    },
    {
      id: 'x03-bi-tu-choi', bai: [29], tom: 'The broker says you are calling too often',
      text: 'At 9:50, your broker’s [[api|API]] starts rejecting every call from your system with the same message: rate limit exceeded, try again in 60 seconds. Your code is written to call again immediately after any error. You hold 2 contracts, and the price hasn’t reached your [[catlo|stop-loss]]. What do you do?',
      options: [
        { id: 'cho', right: true, von: -1, text: 'Stop calling for the full 60 seconds, then call less often', why: 'The message tells you exactly when you can call again. The wait costs 1 million, because the price goes 5 points against your 2 contracts. In an emergency you could still close them from the app on your phone. From now on, get your prices by streaming and save the calls for orders.' },
        { id: 'goi-lai', von: -10, text: 'Let the code keep trying. Some of the calls may get through', why: 'Calls coming in that fast look like an attack, so your API key is blocked for the day. The stop-loss can’t work, and you don’t even know it. The price goes 50 points against you, and 2 contracts lose 10 million.' },
        { id: 'khoa-hai', von: -13, text: 'Create a second API key to get more calls', why: 'If the limit is per account, a second key changes nothing. If it is per key, the broker sees you getting around it and locks the whole account. Now you can’t even trade by hand. The price goes 65 points against you, and 2 contracts lose 13 million.' },
      ],
    },
    {
      id: 'x03-o-dia-day', bai: [28], tom: 'The disk fills up during the session',
      text: 'At 11:00 the disk is full and your system can’t write anything more. The disk holds two years of minute-by-minute prices bought from a data provider (40 GB), the system’s own log of signals and orders (3 GB), and financial statements (1 GB). You have to delete one of them before the lunch break. Which one?',
      options: [
        { id: 'gia', right: true, von: 0, text: 'The two years of minute-by-minute prices', why: 'You can download them from the provider again, and the system doesn’t need them this afternoon. Delete what you can get back, and keep what only you have.' },
        { id: 'nhat-ky', von: -8, text: 'The old log, because all those orders are finished', why: 'At the end of the month the account is 8 million short of what you calculated. Was it slippage, orders sent twice, or bad signals? Without the log nobody can tell, and the bug is still in the code.' },
        { id: 'bao-cao', von: -4, text: 'The financial statements, because they only change once a quarter', why: 'That frees up 1 GB, so the disk is full again in a few days, and buying them back costs 1 million. This afternoon the stock algorithm has to stop too, because it can’t compare prices with book value, while a falling stock costs you another 3 million.' },
      ],
    },
    {
      id: 'x03-tieu-ba-trieu', bai: [30, 28], tom: 'A faster source, or a second one',
      text: 'Your algorithm opens 2 trades a day and holds each one for about 3 hours. Your price source has a [[dotre|latency]] of 0.8 seconds. Last month it dropped out 3 times, once just when you needed the stop-loss, and that cost you an extra 6 million VND. You could switch to a source with a latency of 0.05 seconds for 8 million, or add a second source with a latency of 2 seconds for 1 million. What do you choose?',
      options: [
        { id: 'thu-hai', right: true, von: -1, text: 'Add the second source, even though it is slower', why: 'When you hold a trade for 3 hours, getting the price a second or two later makes almost no difference. What costs you money is having no price at all, and for 1 million VND a second source takes care of that.' },
        { id: 'nhanh', von: -14, text: 'Switch to the source with 0.05 seconds of latency', why: 'You pay 8 million to see the price 0.75 seconds sooner on trades you hold for 3 hours. And you still have only one source, so the next time it drops out you lose another 6 million.' },
        { id: 'khong', von: -6, text: 'Buy nothing. Last month was just bad luck', why: 'Three dropouts in one month are hard to put down to luck, and it will probably happen again this month. You save 1 million and lose another 6.' },
        { id: 'ca-hai', von: -9, text: 'Buy both, to be safe', why: 'Having a backup is right. But 8 million for speed earns you nothing on trades you hold for 3 hours. Speed is worth paying for in strategies like scalping, market making or arbitrage.' },
      ],
    },
  ],
  khiThang: 'Your desk made it through moving week. Two habits are worth keeping. Before you trust a number, ask whether it comes from an independent source. Before you delete something, ask where you would get it back. The data is clean now, so in the next chapter it’s the algorithm’s turn to be tested.',
};
