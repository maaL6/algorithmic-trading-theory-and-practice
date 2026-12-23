// Ids, capital changes and the right answers must match noi-dung.js: both versions share one saved progress.
// Every round is also a review question, so "text" has to make sense without the table next to it.
export default {
  ten: 'A week of capital requests',
  phut: 10,
  moDau: [
    'This week you decide who gets the desk’s money, all 100 million VND of it. Every day someone brings you a beautiful [[kiemthu|backtest]] report and asks for capital to trade it for real.',
    'Most of these reports contain a mistake that makes the profit look better than it is. Approve the wrong one and you lose real money.',
  ],
  von: { dau: 100, dat: 80, donVi: 'million VND' },
  vong: [
    {
      id: 'x04-ba-ho-so', bai: [31], tom: 'Three people ask for capital',
      text: 'Three people want capital for their algorithms. Anh made 61% [[trongmau|in-sample]] with the best of 800 [[thamso|parameter]] sets, and hasn’t run it out-of-sample. Binh made 19% with the best of 4 sets, then ran it out-of-sample once and made 16%. Cuc made 48% with the best of 300 sets, and has run it out-of-sample 25 times. The best of those runs made 45%. Who moves on to the next stage?',
      options: [
        { id: 'binh', right: true, von: 0, text: 'Binh, even with the lowest numbers', why: 'Binh tried only a few sets, so there was little room for luck, and the out-of-sample data has been used only once. A drop from 19% to 16% is normal. That 16% is the only number in the three reports nobody picked for its looks.' },
        { id: 'cuc', von: -12, text: 'Cuc, who made 45% out-of-sample too', why: 'If you run it 25 times and show the best run, the out-of-sample data has become one more thing you tuned on. An algorithm with no edge still pays its costs: one round trip a session at about 100,000 VND comes to 12 million over 120 sessions.' },
        { id: 'an', von: -12, text: 'Anh, because 61% leaves plenty of room for things to go wrong', why: 'The best of 800 sets nearly always looks good, even if all 800 are coin flips. Half a year later the account has paid 12 million in fees and slippage, and the 61% never showed up.' },
        { id: 'thu-them', von: -5, text: 'Spend 5 million on computing so Binh can try 800 more sets', why: 'The more sets you try, the better the winner looks by luck alone. You just paid 5 million to turn the most believable report into one like Anh’s.' },
      ],
    },
    {
      id: 'x04-nhat-ky-dep', bai: [32], tom: 'A trade log that looks too good',
      text: 'An algorithm trades [[vn30|VN30]] futures minute by minute and reports a profit of 1.3 points per [[vonggiaodich|round trip]], after 1.04 points of costs. In the trade log, every buy is at the lowest price of the minute with the signal, and every sale is at the highest price of the minute in which it got out. The author wants to run 3 contracts. What do you do?',
      options: [
        { id: 'chay-lai', right: true, von: 0, text: 'Have it rerun with fills at the next minute’s open', why: 'You only know a minute’s lowest price once the minute is over, so these buys use information nobody had yet. Filled one minute later, the five round trips in the log make 0.54 points on average. Take off 1.04 points of costs and each one loses 0.5.' },
        { id: 'duyet-3', von: -9, text: 'Approve it. It still makes money after all the costs', why: 'It only makes money because it knows the lows and highs in advance. In real life it loses about 0.5 points per round trip, and 60 round trips with 3 contracts cost you 9 million VND.' },
        { id: 'tru-them', von: -9, text: 'Take off another 0.5 points per round trip, then approve it', why: 'The report still shows 0.8 points, so you still approve it, and you still lose 9 million over 60 round trips. The cheating is worth 1.8 points per round trip, far more than your safety margin.' },
        { id: 'duyet-1', von: -3, text: 'Approve 1 contract and see how it does in real life', why: 'You lose 3 million over 60 round trips to learn something the trade log already told you. Rerunning the backtest costs nothing.' },
      ],
    },
    {
      id: 'x04-hai-bang-phi', bai: [32], tom: 'Two fees quoted in two ways',
      text: 'One contract is worth 140 million VND, and the [[kyquy|margin]] is 17% of that. Broker X charges 0.03% of the contract value per round trip. Broker Y charges 0.15% of the margin. You make 500 round trips a year, and the service is the same. Where do you open your account?',
      options: [
        { id: 'y', right: true, von: 0, text: 'With Y, because it comes out cheaper in VND', why: 'X takes 0.03% of 140 million, or 42,000 VND per round trip. Y takes 0.15% of 23.8 million, or 35,700 VND. The two percentages are shares of different amounts, so you can’t compare them directly.' },
        { id: 'x', von: -3, text: 'With X, because 0.03% is five times smaller than 0.15%', why: 'One is a share of the contract value and the other a share of the margin, so turn both into VND before you compare. X costs 6,300 VND more per round trip, or 3.15 million over 500.' },
        { id: 'x-bot', von: -2, text: 'With X, once they agree to cut the fee to 0.028%', why: 'That still comes to 39,200 VND per round trip, 3,500 more than Y. Over 500 round trips you overpay by 1.75 million.' },
      ],
    },
    {
      id: 'x04-khop-hut', bai: [33], tom: 'Fewer fills than the report promised',
      text: 'An algorithm uses [[lenhlo|limit orders]] to buy a thinly traded stock, 10 million VND at a time. In the backtest, 66% of its orders fill, and each fill makes 0.3%. A small real account placed 100 orders. Only 51 filled, and each fill lost 0.1%. Every order that missed was one where the price touched the limit and bounced back up. What do you do?',
      options: [
        { id: 'sua-luat', right: true, von: 0, text: 'Fix the fill rule in the backtest and rerun it from scratch', why: 'The backtest writes “bought” the moment the price touches your limit (that is the rule on p. 111), but in real life a whole queue of orders is waiting ahead of yours. The orders you miss are exactly the ones that bounce, and the 0.3% came from them.' },
        { id: 'nhan-ty-le', von: -10, text: 'Scale the expected profit by 51/66, then approve it', why: 'That treats the missed orders as if they were like all the others. They were the most profitable ones, and without them the rest lose 0.1% each. After 1,000 fills you are down 10 million.' },
        { id: 'qua-it', von: -10, text: 'Approve it, because 100 orders are too few to tell', why: 'If the true fill rate were 66%, you’d normally see 57 to 75 fills in 100 orders, and 51 is well outside that. You approve it, and 1,000 fills of 10 million VND each, losing 0.1% on average, cost you 10 million.' },
        { id: 'them-400', von: -2, text: 'Place another 400 real orders to be sure', why: 'You already have enough evidence, and you know the cause. Of another 400 orders, about 204 would fill and lose 10,000 VND each. That is 2 million to hear the same answer again.' },
      ],
    },
    {
      id: 'x04-lenh-vang', bai: [27, 32], tom: 'One trade carries the whole report',
      text: 'A stock algorithm reports a profit of 35 million VND from 210 trades of about 5 million each. A single trade made 44.2 million: it bought at 2,460 VND and sold three sessions later at 24,550. In the sessions around it, the price was always close to 24,500. What do you do?',
      options: [
        { id: 'sua-du-lieu', right: true, von: 0, text: 'Fix the bad price, scan all the data, and rerun it', why: 'That 2,460 is almost certainly 24,600 with a digit missing, because a stock can’t move tenfold in one session. Without this trade, the other 209 lost 9.2 million. And where there is one bad price, there may be more.' },
        { id: 'duyet', von: -9, text: 'Approve it, because it knows how to catch the bottom', why: 'That bottom never existed. The other 209 trades lost 9.2 million between them, and that is the part you’d get in real trading.' },
        { id: 'bo-lenh', von: -4, text: 'Delete that trade from the report and keep the rest', why: 'The bad price is still in the data. Every average that includes that session is off, so the signals after it are wrong too. You spend another 4 million because the backtest has to be done again.' },
        { id: 'mua-goi', von: -6, text: 'Buy a 6 million VND data package so nobody has to check', why: 'Paid data can be wrong too, and you won’t know unless you check. One line of code that looks for moves beyond the daily price limit would have caught this without the 6 million.' },
      ],
    },
    {
      id: 'x04-mot-giay', bai: [30, 32], tom: 'A chance that lasts one second',
      text: 'An [[chenhlechgia|arbitrage]] algorithm hunts for price gaps that usually last 1 second. Prices reach you 2 seconds late, and sending an order takes another 0.3 seconds. The backtest fills every order instantly at the price it just saw, and reports 30% a year. What do you do?',
      options: [
        { id: 'them-tre', right: true, von: 0, text: 'Hold off and rerun it with a 2.3-second delay', why: 'By the time you see the gap, it has been gone for about a second. The backtest has to fill at the price 2.3 seconds later. The result will probably be bad, and you’ll have found out for free.' },
        { id: 'may-nhanh', von: -12, text: 'Approve 1 contract, plus 8 million for a machine that sends orders twice as fast', why: 'The new machine saves 0.15 seconds. You still wait 2 seconds for the price. You lose the 8 million, and getting in late and back out 100 times at about 40,000 VND in fees costs another 4 million.' },
        { id: 'tru-truot', von: -8, text: 'Take off another 0.1 points for slippage, then approve 2 contracts', why: 'Slippage means you got the trade at a slightly worse price. Here the gap is gone before your order arrives. Getting in late and back out 100 times with 2 contracts, at 40,000 VND in fees per contract, costs 8 million.' },
        { id: 'thu-1', von: -4, text: 'Approve 1 contract and stop if it doesn’t work', why: 'You already know that 2.3 seconds is longer than 1. You don’t need real money to check that. Getting in late and back out 100 times costs 4 million in fees.' },
      ],
    },
    {
      id: 'x04-qua-het', bai: [31, 33], tom: 'The report that passed every check',
      text: 'By the end of the week, one algorithm is left. It made 16% out-of-sample, on data that was used only once. Fees and estimated [[truotgia|slippage]] are already deducted, the fill rule is strict, and the data is clean. You have enough capital for 3 contracts. What comes next?',
      options: [
        { id: 'tren-giay', right: true, von: -1, text: 'Paper trade that exact code for a few weeks', why: 'So far every number comes from the past, and the slippage is only an estimate. Paper trading runs on prices nobody has seen yet (p. 104), so you find out how far off the backtest is before any real money goes in. It costs a few weeks and about 1 million in computing.' },
        { id: 'rot-het', von: -13, text: 'Run all 3 contracts, since it passed out-of-sample', why: 'Real slippage could be twice the 0.7 points you estimated. If so, 60 round trips with 3 contracts cost you about 13 million more, and you only find out after you’ve paid.' },
        { id: 'chinh-20', von: -14, text: 'Tune it until it makes 20% out-of-sample, then go live', why: 'Once you tune on the out-of-sample data, it isn’t out-of-sample anymore, and you have nothing clean left to check the 20%. If your change only learned noise, 45 round trips with 3 contracts at 1.04 points in costs lose 14 million.' },
        { id: 'mo-lai', von: -3, text: 'Run the out-of-sample test once more to be sure', why: 'The same code on the same data gives you the same 16%. You spend 3 million on computing and wages and learn nothing new. What you haven’t measured yet is the price you’d really get.' },
      ],
    },
  ],
  khiThang: 'You kept your capital because you read the trade logs, turned fees into VND, and asked how many tries were behind each number. The last algorithm still has to get through [[trengiay|paper trading]] before it sees any money.',
  khiThua: 'Before you put capital behind any report, do three things: read the trade log, turn the fees into VND, and ask how many tries the return was picked from.',
};
