// Ids, capital changes and the right answers must match noi-dung.js: both versions share one saved progress.
// Every round is also a review question, so "text" has to make sense without the table next to it.
export default {
  ten: 'Half a year with your own system',
  phut: 10,
  moDau: [
    'The book’s Algotrade Lab is no longer online, so your desk builds a system of its own and puts the [[sma|SMA]] algorithm on it as a trial. The desk has set aside 100 million VND to pay for everything that goes wrong, from day one to the final review.',
    'This is the last fight of the course. One [[diem|point]] on one VN30 [[hopdongtuonglai|contract]] is worth 100,000 VND.',
  ],
  von: { dau: 100, dat: 80, donVi: 'million VND' },
  vong: [
    {
      id: 'x12-tran-tien', bai: [60], tom: 'How much to deposit for a system nobody trusts yet',
      text: 'The system is about to trade real money for the first time, and for now it only needs to hold 1 contract. The [[kyquy|margin]] is 29 million VND a contract. The worst bug you can think of is that it keeps repeating the same buy order until the account has no margin left, and then the price moves 10 points against you before anyone stops it. If the trial week is cut short, running it again costs 2 million. The desk has 500 million to trade with. How much do you deposit?',
      options: [
        { id: 'ba-lam', right: true, von: -1, text: '35 million', why: 'A deposit of 35 million covers 1 contract and leaves a cushion. Even when the bug strikes, the account can only open 1 contract. That costs 10 points, or 1 million, and the trial week can carry on.' },
        { id: 'hai-chin', von: -3, text: '29 million, exactly one contract', why: 'This does cap the number of contracts, but there’s no cushion. Lose 1 million and you’re down to 28, your broker rejects the next order, and running the trial week again costs another 2 million.' },
        { id: 'mot-tram-hai', von: -4, text: '120 million, so you never have to top it up', why: '120 ÷ 29 is enough for 4 contracts. When the order repeats, the system opens all 4 and you lose 4 million. The money in the account is your limit on every bug you don’t know about yet.' },
        { id: 'nam-tram', von: -17, text: 'All 500 million. The code already says 1 contract at a time', why: 'That limit is a line in the very program that has the bug, so you can’t rely on it. 500 ÷ 29 is enough for 17 contracts, and a 10-point move against you costs 17 million.' },
      ],
    },
    {
      id: 'x12-trung-binh', bai: [61], tom: 'An SMA above every price',
      text: 'Day two. Over the last 200 [[tick|ticks]], the lowest price was 1,036.5 and the highest was 1,042.0. The screen says the 200-tick SMA is 1,044.9. Every session the algorithm runs on the wrong rule costs the desk about 1 million VND. What do you do?',
      options: [
        { id: 'dem', right: true, von: 0, text: 'Stop the system and count how many prices the SMA function adds up', why: 'An average can’t be higher than the highest price. One extra price adds about 1,040 ÷ 200 = 5.2 points, enough to lift a normal average of 1,039.7 to 1,044.9. So the function is most likely adding 201 prices and dividing by 200. That happens if it counts back N ticks. The formula in the book (p. 231) stops at N − 1.' },
        { id: 'cho', von: -5, text: 'Give it another week and see whether the SMA comes back to the price', why: 'It won’t. The function adds one price too many on every tick, so the SMA always sits about 5.2 points too high. Five sessions on the wrong rule cost 5 million.' },
        { id: 'hai-nghin', von: -15, text: 'Switch to a 2,000-tick SMA. A longer one is smoother and closer to the price', why: 'The gap shrinks to 0.52 points, so everyone thinks it’s fixed. The bug is still there and ten times harder to see. It takes three weeks before anyone notices, which is 15 sessions and 15 million.' },
        { id: 'tru', von: -10, text: 'Subtract 5.2 points from whatever the function returns', why: 'It looks right today, because the price is near 1,040 and the SMA uses 200 ticks. Once you change the number of ticks, 5.2 is wrong and nobody remembers where it came from. It takes two weeks to find out, which is 10 sessions and 10 million.' },
      ],
    },
    {
      id: 'x12-trang-theo-doi', bai: [62], tom: 'A web page where the team can see the account',
      text: 'You put up a small web page so the team can check the money and the [[vithe|positions]] on their phones. It runs on a rented server and connects to your broker with an [[khoaapi|API key]]. If someone breaks into the server and can place orders, the account loses 0.6 million VND a minute, and it usually takes 20 minutes before anyone notices. Which key does the page use?',
      options: [
        { id: 'chi-doc', right: true, von: 0, text: 'A key of its own that can look at the account but not place orders', why: 'The page only has to show things, so its key only needs permission to look. If someone gets into the server, they see your balance but your money is safe. And you can revoke this key without cutting off the trading system.' },
        { id: 'chung', von: -12, text: 'The trading system’s key, since it’s the same account', why: 'That puts the key that places orders in the easiest place to break into. 20 minutes × 0.6 million is 12 million, and when you revoke the key, the trading system goes down with it.' },
        { id: 'mat-khau', von: -12, text: 'The trading system’s key, with a password on the page', why: 'The password only stops people who open the page. Someone who’s already on the server just reads the file with the key in it. It still takes 20 minutes before anyone notices, and it still costs 12 million.' },
        { id: 'tu-khoa', von: -6, text: 'The trading system’s key, plus an alert for unknown orders', why: 'The alert cuts 20 minutes to about 10, so you lose 6 million. That’s better, but a page that only shows things has no business being able to place orders.' },
      ],
    },
    {
      id: 'x12-ban-du', bai: [63], tom: 'A stop-loss order sent twice',
      text: 'Week three. The desk deposits more money for one day to test a bigger order. The system is long 10 contracts when the price hits the [[catlo|stop-loss]]. According to the log, it sends an order to sell 10 and gets 5 filled. It sees that it’s still holding 5, so it sends an order to sell 5 more, even though 5 from the first order are still waiting. Then both orders fill completely. The price is rising 1 point a minute, and the next check against your broker’s records is 12 minutes away. What do you do right now?',
      options: [
        { id: 'mua-lai', right: true, von: 0, text: 'Stop the system and buy back 5 contracts', why: '10 − 5 − 5 − 5 = −5, so you’re short 5 contracts that nobody meant to sell. Buying back 5 takes you to zero. After that, fix the code so it keeps track of orders that are still waiting, or it will do this again.' },
        { id: 'yen', von: -6, text: 'Nothing. The log says every stop-loss order has been filled', why: 'They have, including the one you didn’t need. You’re short 5 contracts while the price is rising. Over 12 minutes that’s 5 × 12 = 60 points, or 6 million VND.' },
        { id: 'ban-not', von: -12, text: 'Stop the system and sell the 5 contracts you have left', why: 'You don’t have any left. The system sold 15 when it only had 10. Sell 5 more and you’re short 10, which costs 12 million over the next 12 minutes.' },
        { id: 'khoi-dong', von: -3, text: 'Restart the system and let it sort out its position, which takes about 6 minutes', why: 'It has just miscounted, and there’s no guarantee it will count right this time. Even if it does, being short 5 contracts for 6 minutes costs 3 million. Close the extra contracts first and look for the bug afterward.' },
      ],
    },
    {
      id: 'x12-bon-muoi-phan-tram', bai: [64, 50], tom: 'Four hundred trades, 40% winners',
      text: 'The third month is over. The stop-loss is 4 points, the [[chotloi|take-profit]] is 6, and fees plus [[truotgia|slippage]] cost 1 point a trade. Counting paper trades, you have 400 trades and a 40% win rate. The algorithm makes 3 trades a session with 1 contract, and next month has 20 sessions. A colleague thinks winning 40% of the time is pretty good. What do you do next month?',
      options: [
        { id: 'ngung', right: true, von: 0, text: 'Stop trading this rule with real money. It loses 1 point a trade', why: 'A win makes 5 points and a loss costs 5, so a 40% win rate means an average loss of 1 point, exactly what you pay in costs. If the price moved completely at random, it would also reach the 6-point profit before the 4-point loss 40% of the time. So far this rule hasn’t predicted anything.' },
        { id: 'tam-vong', von: -16, text: 'Go up to 8 trades a session so the wins can make up for the losses', why: 'When every trade loses 1 point on average, more trades mean a bigger loss. 8 trades × 20 sessions is 160 points, or 16 million VND.' },
        { id: 'giu', von: -6, text: 'Keep going for another month. 400 trades aren’t enough to be sure', why: 'The book asks for at least 300 (p. 17), and you have 400. Over that many trades, an average loss of 1 point is very unlikely to be just bad luck. Another 60 trades lose about 60 more points, or 6 million VND.' },
        { id: 'chot-xa', von: -6, text: 'Move the take-profit to 9 points to make breaking even easier', why: 'The break-even win rate drops from 50% to 38%. But a random price reaches 9 points of profit first only 31% of the time. You still lose your 1 point of costs a trade on average, and 60 trades make that 6 million.' },
      ],
    },
    {
      id: 'x12-doi-api', bai: [62, 29, 40], tom: 'Your API version is being shut down',
      text: 'Month four. Your broker announces that the [[api|API]] version your system uses will be shut down in six months. SMA is back to paper trading. The system is now running a different algorithm for the desk next door, with 5 contracts and no trouble at all. In your experience, every move to a new version turns up one bug, and it costs 20 points for each contract running on the new version. How do you make the move?',
      options: [
        { id: 'song-song', right: true, von: -2, text: 'Start writing the new version now and run 1 contract on it next to the old one', why: 'With both versions side by side, the bug still turns up, but only on 1 contract, so it costs 20 points, or 2 million. The old version keeps running, which lets you compare every order and go back if you have to.' },
        { id: 'cuoi-tuan', von: -10, text: 'Move all 5 contracts to the new version this weekend and be done with it', why: 'The first bug hits all 5 contracts, and 5 × 20 points is 10 million. You have six months. There’s no reason to do it all at once.' },
        { id: 'tuan-cuoi', von: -15, text: 'Leave it until the last week. You don’t touch a system that’s running well', why: 'You’ll still have to move all 5 contracts then, and the first bug costs you 5 × 20 points, or 10 million. By that time the old version is gone, so you can’t go back. While you’re fixing the bug, each contract loses another 10 points, which adds 5 million.' },
        { id: 'tay', von: -12, text: 'Don’t move at all. Have someone place the orders by hand when the time comes', why: 'People are slower than programs, so slippage goes up by about 1 point a trade. With 5 contracts and 3 trades a session, that’s 1.5 million a session. After just eight sessions you’ve lost 12 million.' },
      ],
    },
    {
      id: 'x12-buoc-tiep', bai: [60, 6, 11, 35], tom: 'The final review',
      text: 'Month six, and the trial is over. Since going back to paper trading, SMA has made 120 trades and lost 118 points. Fees and slippage alone came to 120. For eight weeks straight, the positions in the system have matched the ones at your broker. The server and the data cost 2 million VND a month. A colleague looks at the loss and sighs. What do you suggest doing next?',
      options: [
        { id: 'gia-thuyet', right: true, von: 0, text: 'Keep the system, drop SMA, and take a hypothesis of your own from step 1', why: 'The book itself says SMA is there to test the system, not to make a profit (p. 246). The system passed: eight weeks without a single mismatch. What’s missing is a reason for the price to do what you expect. Then come data, backtesting, paper trading and a small account. This system will be waiting for you at step 9.' },
        { id: 'do-lai', von: -12, text: 'Retune the SMA until those 120 trades show a profit', why: 'Try enough settings and those 120 old trades will show a profit sooner or later. That tells you nothing about the next 120. Before costs, SMA made just 2 points. Trade it for real 120 more times and you pay about another 120 points in costs, or 12 million.' },
        { id: 'bo-het', von: -12, text: 'Scrap the system. If it loses money, it doesn’t work', why: 'The algorithm lost money. The system did its job. Throw it away and you’ll have to build it again when you do have a good algorithm: six months × 2 million is 12 million.' },
        { id: 'nguoi-quen', von: -10, text: 'Plug in a friend’s algorithm that’s making money, with all 5 contracts', why: 'A system that works doesn’t make the algorithm on it right. You haven’t taken this one through any of the first eight steps, and a 20-point move against you is enough to lose 10 million on 5 contracts.' },
      ],
    },
  ],
  khiThang: 'The desk still has its money, a system that’s been properly tested, and no illusions about living off this SMA algorithm. What comes next is step 1 on the Desk page. Choose a hypothesis of your own, turn it into rules, and take it through all nine steps.',
};
