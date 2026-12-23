// Text of the eight emails and the four sorting rules. Right and wrong live in mo-phong.js; keep the ids of chu.js.
// When editing: emails 3, 5 and 6 must say “place”, and 1, 4, 6, 7 and 8 must mention a favorable price (bai.test.js checks).
export const CHU_THU = {
  1: { tom: 'Buy 1,000,000 shares, already decided', chu: 'The fund has decided to buy 1,000,000 shares of one company, today. How do we get them as cheaply as possible?' },
  2: { tom: 'Buy stocks that break a 20-day high', chu: 'When a stock closes above every price of the last 20 trading days, buy 2,000 shares, hold them for five days, then sell.',
    dung: 'The strategist takes the rule away to backtest it. From now on someone answers for whether it makes money.',
    sai: 'The execution trader waits all day. Nobody has told him which stock to buy, so no order ever goes out.' },
  3: { tom: '600,000 shares before the close', chu: 'A client needs exactly 600,000 shares of stock X before the close. Split them into equal parts and place one part every five minutes.',
    dung: 'The execution trader spreads the orders evenly until the close and gets all 600,000. Splitting by the clock like this is called TWAP. You’ll meet it again in the next lesson.',
    sai: 'The strategist writes back: what are these shares for, and why not another stock? The client only wants the shares. At the close there are none.' },
  4: { tom: 'Buy stocks 15% below their value', chu: 'Scan the whole exchange. If a stock is at least 15% cheaper than our estimate of its value, buy 500,000 shares of it.',
    dung: 'The hard part is estimating value and picking the stock, and that is the strategist’s job. 500,000 is a big number, but this is still an idea for making money.',
    sai: 'The execution trader is very good at buying, but he can’t tell what a company is worth. He picks a stock more or less at random, and you now own 500,000 shares nobody has shown to be cheap.' },
  5: { tom: '400,000 shares at 10% of volume', chu: 'Place buy orders for stock Y little by little until we have 400,000 shares. For every 10 shares [[khoplenh|matched]] on the market, buy 1.',
    dung: 'Buy faster when the market is busy, slower when it is quiet, and stop at 400,000. This method is called POV.',
    sai: 'The strategist sees the price tick up and stops buying, hoping for something lower. But the email already said how much to buy and at what pace. That wasn’t his to change.' },
  6: { tom: 'Buy below, sell above, keep the gap', chu: 'All day long, place a buy order a little below the current price and a sell order a little above it, 1,000 shares each. Keep the difference.',
    dung: 'It sounds like a job for execution, but the gap between the two orders is where the profit comes from. Nobody has decided whether to buy or sell. The algorithm makes that call all day. This is called market making.',
    sai: 'The execution trader asks: so am I buying or selling, and when am I done? Nobody can answer. The email describes a way to make money, and the two orders are just the tools.' },
  7: { tom: 'Buy five stocks, sell VN30 futures', chu: 'Buy a basket of five stocks and sell VN30 [[hopdongtuonglai|futures]] at the same time. If the basket does better than the index, we keep the difference.',
    dung: 'Whether this makes money depends on picking the right five stocks. Buying one side and selling the other is called market-neutral. Lesson 13 covers it.',
    sai: 'The execution trader handles both sides neatly. But the email doesn’t say which five stocks, and picking stocks isn’t his job.' },
  8: { tom: 'Sell 40,000 of a thinly traded stock', chu: 'The strategy algorithm just told us to sell 40,000 shares of stock Z, which trades only 100,000 a day. Sell at the hours that have been busiest on past days, so the price drops less.',
    dung: 'What to sell and how much has been decided on the strategy side. What’s left is when to sell, so the price drops less. Following the busy and quiet hours of the day is how VWAP works.',
    sai: 'The strategist reopens the question of whether to sell at all. Meanwhile the signal gets old, and the 40,000 shares are still there.' },
};
export const TEN_LUAT = {
  dat: 'If the email says “place,” give it to the execution trader',
  re: 'If it’s about a good price (cheap, drops less, keep the difference), give it to the strategist',
  chot: 'If what and how much were settled before the algorithm runs, give it to the execution trader',
  lon: 'If it’s 300,000 shares or more, give it to the execution trader',
};
