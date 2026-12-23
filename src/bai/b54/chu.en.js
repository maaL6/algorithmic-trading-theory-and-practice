// What the six clients say, the three questions and the four scoring criteria. Same keys and order as chu.js.
export const TIEU_CHI = ['Trade log to back it up', 'Too much to do by hand', 'Can be written as rules', 'Expects too much'];
export const CAU_HOI = { luat: 'Can you write your rules down?', so: 'What does your trade log show after fees?', tay: 'What’s hard about doing it by hand?' };
export const LOI_KHACH = {
  moi: { ten: 'Beginner', y: 'Three months in, up 40%, wants a bot that trades all day',
    dap: { luat: 'If the chart looks good, I get in. It’s hard to put into words, but the bot can learn it on its own, right?', so: '22 trades, up 40%, before fees. The whole market went up a lot in those three months.', tay: 'I have a day job. If a bot runs all day, more trades means more profit, doesn’t it?' } },
  quy: { ten: 'Large fund', y: 'Has to sell 50 million shares, with no idea where the price is heading',
    dap: { luat: 'Yes. Sell at a steady pace, never more than a tenth of the session’s volume. Our committee has already decided what to sell and when.', so: 'Last time we crammed it into 4 sessions and sold more than 1% below the price at which we made the decision.', tay: 'Sliced up, it’s 500 orders a session, one every half minute, for twenty sessions in a row. Nobody can sit through that.' } },
  'ky-su': { ten: 'Software engineer', y: 'Excellent coder with 500 million VND, looking for the best indicator',
    dap: { luat: 'I can code anything. I’d take a popular indicator and let the computer search for the best parameters.', so: 'No trades yet. You need a bot before you can have trades.', tay: 'I’ve never traded by hand, so I couldn’t tell you.' } },
  etf: { ten: 'Index ETF', y: 'Trades a little every session to stay in line with an index of 100 stocks',
    dap: { luat: 'The formula already exists. When the index changes a stock’s weight, we buy or sell that stock to match.', so: 'We don’t brag about profit. People judge us by our tracking error, which is how far we drift from the index, and it’s still small.', tay: 'A hundred small orders every session, worked out in Excel and typed in one by one. Every month somebody gets one wrong.' } },
  'tien-si': { ten: 'Math PhD', y: 'Has a pair-trading formula, fully proven on paper',
    dap: { luat: 'All the equations are there. When the stocks get cheap enough against VN30 futures, buy the stocks and short the futures.', so: 'It hasn’t run on any data yet, and it leaves out fees. But the math is right.', tay: 'Both legs have to go in at the same moment, and you’re placing and canceling the whole time. Nobody is that fast by hand.' } },
  '12-nam': { ten: 'Veteran trader', y: '12 years in, with rules that fill three notebook pages, some winning years and some losing ones',
    dap: { luat: 'Three pages on when to buy, when to sell and how much money goes into each trade. Anyone who reads them could do exactly what I do.', so: '640 trades, with an average profit of 0.5% each after fees. Two of the years lost money.', tay: 'I catch four signals out of ten, because I also teach.' } },
};
