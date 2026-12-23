// Ids, capital changes and the right answers must match noi-dung.js: both versions share one saved progress.
// Every round is also a review question, so "text" has to make sense without the table next to it.
export default {
  ten: 'The year-end inbox',
  phut: 10,
  moDau: [
    'It’s the last week of the year, and seven things in your desk’s inbox need an answer. One person has something to sell, another wants to run an algorithm, a third asks whether yours still works. They all sound reasonable.',
    'The desk has put 150 million VND aside to cover this week’s bad decisions. If you pass up a profit you should have made, that comes out of it too.',
  ],
  von: { dau: 150, dat: 110, donVi: 'million VND' },
  vong: [
    {
      id: 'x10-dao-chieu', bai: [49, 50], tom: 'Running a steady loser backward',
      text: 'An algorithm that trades VN30 [[hopdongtuonglai|futures]] loses money very steadily. Over 600 [[vonggiaodich|round trips]] it lost 1 point each time on average, and 0.95 of that was fees, tax and [[truotgia|slippage]]. A colleague wants to run it backward next quarter: sell when it says buy, buy when it says sell, one contract at a time, for 200 round trips. What do you say? (One point is 100,000 VND.)',
      options: [
        { id: 'khong', right: true, von: 0, text: 'No. Without the costs it roughly breaks even', why: 'Before costs it loses only 0.05 points per round trip, so it knows next to nothing about where prices are going. Run it backward and you gain those 0.05 points, but you still pay the full 0.95 in costs. You end up losing 0.9 points each time.' },
        { id: 'dao', von: -18, text: 'Yes. If it loses this steadily, the reverse should win', why: 'That would work if it were losing because it picks the wrong direction. This one loses because of costs, and you pay those whichever way you trade. 200 × 0.9 points is 18 million VND.' },
        { id: 'nua', von: -9, text: 'Try 100 round trips and carry on if they make money', why: 'The 600 round trips you already have answer the question. Another 100 would cost you about 9 million VND on average and tell you the same thing again.' },
        { id: 'tang', von: -27, text: 'Yes, and make it 300 round trips for a proper sample', why: 'Without an edge, each extra round trip only means paying the costs one more time. 300 of them lose about 27 million VND.' },
      ],
    },
    {
      id: 'x10-nam-tin', bai: [49, 52], tom: 'Five correct messages in a row from a stranger',
      text: 'Five mornings in a row, before the market opened, an unknown number texted you whether prices would go up or down that day. All five were right. This morning they ask for 15 million VND to keep the messages coming next quarter. What do you do?',
      options: [
        { id: 'bao-nhieu', right: true, von: 0, text: 'Don’t pay. You don’t know how many people they texted', why: 'Suppose they texted 3,200 people, half of them “up” and half “down,” and the next day wrote only to the half that got the right call. After five mornings, 100 people have seen nothing but correct calls, and you could be one of them.' },
        { id: 'tra', von: -15, text: 'Pay. A message sent before the open can’t be faked', why: 'The timing only rules out posting a call after the price has already moved. It doesn’t rule out sending opposite messages to two halves of a list.' },
        { id: 'them-hai', von: -4, text: 'Wait for two more messages and pay if both are right', why: 'Pure guessing gets two more right one time in four, so on average you still lose nearly 4 million. And anyone still on the list by then will find it even easier to believe.' },
        { id: 'theo', von: -6, text: 'Don’t pay, but trade one contract on every message they still send', why: 'The first five were right because of how they chose who to text. The next one is a coin flip. Over a quarter of 60 sessions, at 0.95 points of costs each, you lose about 6 million.' },
      ],
    },
    {
      id: 'x10-cai-dat', bai: [53], tom: 'Off-the-shelf software shows a 1.1-point profit',
      text: 'A colleague tests a rule for VN30 futures in third-party software. It makes 120 [[vonggiaodich|round trips]] with an average profit of 1.1 points. But the settings say zero fees, zero [[truotgia|slippage]], and fills at the price of the same [[nen|candle]] that gave the signal. On your live desk a round trip costs 0.95 points, and getting in one candle later costs another 0.3. Your colleague wants to trade 120 round trips next quarter, 10 contracts each time. What do you say? (One point is 100,000 VND.)',
      options: [
        { id: 'cai-lai', right: true, von: 0, text: 'Set the costs and fills to match the live desk, then test again', why: '1.1 − 0.95 − 0.3 = −0.15 points per round trip. The software did its math correctly, using default settings that nobody had changed.' },
        { id: 'chay', von: -18, text: 'Go ahead. This software has thousands of users', why: 'If thousands of people share the same default setting, the fee in it is still zero. Live, 120 × 10 × 0.15 points comes to a loss of 18 million VND.' },
        { id: 'tru-phi', von: -18, text: 'Go ahead. Take off 0.95 points of costs and 0.15 is still left', why: 'You remembered the costs but forgot the fill price. The signal only appears once the candle has closed, so nobody can buy at that price. Take off another 0.3 points and the profit becomes a loss.' },
        { id: 'nua', von: -9, text: 'Allow it at half the size, 5 contracts, to be safe', why: 'Half the size means half the loss, which is still 9 million VND. Half a day spent fixing the settings would have told you that the rule doesn’t make money.' },
      ],
    },
    {
      id: 'x10-suat-cuoi', bai: [54], tom: 'Three clients, room for one',
      text: 'Next quarter your desk has time to build an algorithm for just one client, and it charges 10% of whatever the client gains. Client A has to buy 40 billion VND of stock during the quarter. Placing the orders by hand usually means paying 0.9% too much, while an algorithm that [[chelenh|slices the orders]] would pay only 0.5% too much. Client B has clear rules and makes 60 trades a quarter, and an algorithm would add 1 million VND to each one. Client C made 70% this year on 9 trades but can’t write down the rules behind them. Who do you take?',
      options: [
        { id: 'a', right: true, von: 0, text: 'Client A, even though they have no idea where prices are going', why: 'The algorithm saves Client A 0.4% of 40 billion, which is 160 million VND, so the desk earns 16 million. Anyone who has to trade large amounts gains from an algorithm without having to predict prices.' },
        { id: 'b', von: -10, text: 'Client B, because clear rules are the easiest to code', why: 'B is a good client too: they gain 60 million and the desk earns 6 million. But you can only take one, and A brings in 16 million.' },
        { id: 'c', von: -16, text: 'Client C, because they made as much as 70% this year', why: 'Nine trades are too few to tell skill from luck, and without rules there is nothing to code. The quarter ends and the desk has earned nothing.' },
        { id: 'chia', von: -13, text: 'Take both B and C and give each of them half your time', why: 'Half your time on B earns about 3 million, and the other half, on C, earns nothing. An even split sounds fair, but you turned away the client who needed an algorithm most.' },
      ],
    },
    {
      id: 'x10-quy-song', bai: [55], tom: 'How much cash to set aside for living costs',
      text: 'Your old friend Minh has just quit his job to live off his own trading desk. Last year it made an average of 40 million VND a month, but three months in a row came in at −40, +10 and −30 million. Minh takes out 30 million a month to live on and doesn’t want to touch his trading capital. If he runs short, you’ll arrange an emergency loan for him and pay what it costs, 10% of the amount. How much cash does he need to set aside to get through three months like those?',
      options: [
        { id: 'du', right: true, von: 0, text: '150 million', why: 'Over those three months the desk lost 60 million in total. Add 90 million of living costs and you get 150 million. The money has to sit outside his trading capital, and it should have been there before he quit.' },
        { id: 'khong', von: -15, text: 'None. An average of 40 is more than the 30 he spends', why: 'Rent is due in a losing month too, however good the yearly average looks. Over those three months Minh is short the full 150 million, and the emergency loan costs 15 million.' },
        { id: 'song', von: -6, text: '90 million, enough to live on for three months', why: 'That only takes care of his living costs. The desk lost 60 million over the same three months, so Minh is still short 60 million and you pay 6 million.' },
        { id: 'lo', von: -9, text: '60 million, the total loss of those three months', why: '−40 + 10 − 30 is indeed −60. But Minh still has to eat and pay rent for three months, so he is short another 90 million and you pay 9 million.' },
      ],
    },
    {
      id: 'x10-chia-nho', bai: [56], tom: 'The bot is about to send a 100-contract order',
      text: 'Your bot may lose at most 4 million VND per trade, so it divides 4 million by the distance to the [[catlo|stop-loss]] to get the number of contracts. With the stop-loss 10 points away, it trades 4 contracts. The code has run fine for four months and has never gone above 5. This morning the price is barely moving, the distance comes out at only 0.4 points, and an order for 100 contracts is waiting to go out. When a stop-loss is hit, the fill is usually 1 point worse than the level you set. What do you add to the code? (One point is 100,000 VND.)',
      options: [
        { id: 'chan', right: true, von: 0, text: 'Above 5 contracts, hold the order and alert whoever is on duty', why: 'The formula works for ordinary inputs and gives absurd sizes for unusual ones. If you check the number that comes out, no odd input can turn into an oversized order.' },
        { id: 'toi-thieu', von: -8, text: 'Treat any distance under 1 point as 1 point', why: 'That’s better, but you still get 40 contracts. One stop-loss then costs 2 points per contract, or 8 million in all, twice the 4 million you allow.' },
        { id: 'try', von: -14, text: 'Wrap the division in a try block so a zero can’t crash the bot', why: '0.4 isn’t zero, so there is no error to catch. The 100-contract order still goes out, and one stop-loss costs 1.4 points per contract, or 14 million in all.' },
        { id: 'nhat-ky', von: -14, text: 'Write large orders to the log and go over them in the evening', why: 'A log tells you what happened. By the evening the order has been filled and has hit its stop-loss, and you are down about 14 million.' },
      ],
    },
    {
      id: 'x10-so-pha', bai: [51], tom: 'A quarter with manual trades mixed in',
      text: 'In its [[kiemthu|backtest]], an algorithm makes about 90 trades and roughly 20 million VND a quarter. Last quarter it made only 8 million. The 60 trades that were left alone made 14 million. The other 30 were changed by hand, because the person on duty was worried, and they lost 6 million. Your boss asks whether the algorithm still works. What do you do?',
      options: [
        { id: 'chay-lai', right: true, von: 0, text: 'Work out what those 30 trades would have made under the algorithm’s rules, then answer', why: 'Under the rules, those 30 trades would have made 6 million. Add the 14 million and you get 20 million, just as the backtest said. The algorithm is fine, and the shortfall comes from the manual changes. From now on, anyone who wants to trade by hand uses a separate account.' },
        { id: 'tat', von: -20, text: 'Stop it. 8 million is less than half of what you expected', why: 'That 8 million mixes the algorithm’s trades with somebody’s manual ones. If you stop the algorithm because of it, next quarter you give up about 20 million from something that still works.' },
        { id: 'de-yen', von: -12, text: 'Change nothing. With someone watching, the quarter still made money', why: 'The 30 manual trades lost 6 million. Left alone, they would have made 6 million. Every quarter like that costs you 12 million, and you still can’t tell whether the algorithm works.' },
        { id: 'sua-them', von: -24, text: 'Have 60 trades changed by hand next quarter. The algorithm is getting weaker', why: 'Each trade changed by hand did 0.4 million VND worse than it would have if left alone. Change twice as many and you lose twice as much, 24 million.' },
      ],
    },
  ],
  khiThang: 'You have answered all seven, and the desk goes into the new year with enough money. Each one came with a nice number or a plausible reason, and each time you had to ask one more question. Are the costs in there? Who else got this message? Did the algorithm make this result, or did a person?',
  khiThua: 'The bad choices here all sound perfectly sensible. When you see a nice number, ask one more question. Are the costs in there? Who else got this message? Did the algorithm make this result, or did a person?',
};
