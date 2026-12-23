// Ids, capital changes and the right answers must match noi-dung.js: both versions share one saved progress.
// Every round is also a review question, so "text" has to make sense without the table next to it.
export default {
  ten: 'Eleven ideas in one week',
  phut: 14,
  moDau: [
    'Your desk has 500 million VND and eleven ideas to deal with this week. Some are already trading. Others are being pitched to you for the first time.',
    'They all sound reasonable. So for each one, ask yourself where it could break, and how much you would lose if it did.',
  ],
  von: { dau: 500, dat: 440, donVi: 'million VND' },
  vong: [
    {
      id: 'x02-khop-dat', bai: [7, 9], tom: 'Five trades, not one of them profitable',
      text: 'One of your bots trades [[vn30f1m|VN30F1M]] contracts: 30 trades a week, 5 contracts each. Between the buy signal and the sale, the price rises 0.8 points on average. But the bot has an average [[truotgia|slippage]] of 1.0 point when it buys, so it pays that much more than the price at the signal, and fees come to 0.4 points per [[vonggiaodich|round trip]]. The bot is losing money. What do you fix first?',
      options: [
        { id: 'dat-lenh', right: true, von: -1, text: 'How it places orders, because it is paying too much to get in', why: 'The signal catches 0.8 points, more than enough to cover 0.4 points of fees. The 1.0 point of slippage is what turns the profit into a loss. Try a limit order at the signal price and measure again, because some of those orders won’t fill. Testing it that way for a week costs about 1 million.' },
        { id: 'tin-hieu', von: -9, text: 'The buy signal, because none of the last five trades made money', why: 'Compare the price at the signal with the price at the sale, and all five trades went the right way. You are about to throw out the only part that works, while the bot loses money for another week. That is 9 million.' },
        { id: 'giu-lau', von: -9, text: 'The take-profit, so that each trade has a few more minutes to grow', why: 'Nothing in the data says that holding longer earns more. Every trade still pays 1.0 point too much on the way in, so another week costs you 9 million.' },
        { id: 'tang-co', von: -18, text: 'The order size. Double it so the profits can cover the fees', why: 'Each contract loses 0.6 points per round trip. Fees are charged per contract too, so doubling the size only doubles the loss, to 18 million a week. Bigger orders also tend to suffer more slippage.' },
      ],
    },
    {
      id: 'x02-nua-ngay', bai: [8], tom: 'A buy order worth half a day of trading',
      text: 'The desk needs 10,000 shares of stock B at 25,000 VND, or 250 million in total. The whole market trades only about 20,000 of these shares a day. Last week somebody sent a single buy order of that size, and their [[giakhoptb|average fill price]] ended up 6% above the price when they sent it. Your signal stays good for the whole week. How do you buy?',
      options: [
        { id: 'rai', right: true, von: -1, text: 'Spread it over five sessions, about 2,000 shares in each', why: 'That is only about a tenth of each day’s volume, so the market impact stays small. The catch is that the price can rise by itself while you wait. This week, buying this way costs about 1 million more in all. With a signal that lasts all week, you can afford to wait.' },
        { id: 'mot-lan', von: -15, text: 'Buy it all this morning, before the price runs away', why: 'Paying 6% more on 250 million costs you 15 million on the spot. The price does run away, but it is your own order that pushes it.' },
        { id: 'tram-lenh', von: -15, text: 'Slice it into 100 small orders and send them all within five minutes', why: 'Each order is smaller, but no extra sellers show up in those five minutes, so you still pay 6% more. Slicing only helps when you spread the slices out over time and let new sellers arrive.' },
        { id: 'treo', von: -8, text: 'Place one limit order for all 10,000 shares and wait for it to fill', why: 'Everyone watching the price board sees an order worth half a day of trading. Sellers raise their prices, and other buyers bid higher to get filled ahead of you. In the end you have to raise your own limit price to get filled, and you pay about 3% more, or nearly 8 million.' },
      ],
    },
    {
      id: 'x02-hang-chua-ve', bai: [10, 13], tom: 'Bad news before you can sell the shares',
      text: 'On Monday morning the desk buys 300 million VND of stocks, a basket that follows the VN30 index closely. In the afternoon some very bad news comes out, but shares bought today can’t be sold until early Wednesday afternoon. VN30F1M futures are at 1,500 points, each point is worth 100,000 VND, and the desk has enough cash for the [[kyquy|margin]]. What do you do?',
      options: [
        { id: 'ban-2', right: true, von: -1, text: 'Short 2 VN30F1M contracts, then sell the basket and close them on Wednesday', why: 'Each contract is worth 1,500 × 100,000 = 150 million, so two of them match the basket exactly. Because the basket follows the index, a 5% drop takes 15 million off the stocks and the short side makes 15 million back. The hedge only costs the fees and a small mismatch between the two.' },
        { id: 'cho', von: -15, text: 'Wait until Wednesday afternoon and sell the basket as early as possible', why: 'While you wait, the market falls 5% and the basket loses 15 million. There was something you could sell today, and you didn’t use it.' },
        { id: 'ban-co-phieu', von: -15, text: 'Place an order to sell the whole basket this afternoon', why: 'The shares haven’t reached your account yet, so the order is rejected. By the time you notice, the session is over, and the basket takes the full 5% drop, or 15 million.' },
        { id: 'mua-them', von: -30, text: 'Buy another 300 million while it’s cheap, to lower your average price', why: 'Your average price does come down, but you now have twice as much money at risk: a 5% drop on 600 million is 30 million. And the shares you just added can’t be sold for another two sessions either.' },
      ],
    },
    {
      id: 'x02-bai-dang', bai: [24, 25], tom: 'A bot that buys when social media heats up',
      text: 'Someone pitches you a bot that reads social media. Whenever a session brings more than 250 posts about stock K, it buys. They point out that all three recent cases came with a jump of about 4%. You open the data. The price rises 4% in one session, the posts pour in during the next one, and in that next session the price slips a little. What do you do?',
      options: [
        { id: 'khong', right: true, von: 0, text: 'Pass on it, because the posts come after the price has jumped', why: 'A sharp rise sticks in people’s minds, so they talk about it. By the time the bot notices, the 4% is gone. What’s left for you is three sessions of small losses, plus fees.' },
        { id: 'chay', von: -7, text: 'Run it with 300 million. Three out of three is good enough', why: 'Buying in the sessions when the posts pour in would have lost 0.3%, 0.6% and 0.5%, plus 0.35% in taxes and fees each time. On 300 million, that adds up to more than 7 million.' },
        { id: 'ca-von', von: -12, text: 'Run it with all 500 million, because a signal this rare shouldn’t be wasted', why: 'Rare or not, the signal comes one session too late. Putting in everything only makes the loss bigger: more than 12 million after three trades.' },
        { id: 'doi-nguon', von: -7, text: 'Keep the rule, but have the bot read the news instead of social media', why: 'Newspapers also write about stocks that have just jumped, often later than social media does, so you still lose about 7 million. Whatever the source, you have to check which came first, the news or the price move.' },
      ],
    },
    {
      id: 'x02-quy-mua', bai: [19, 10], tom: 'An ETF buying at Friday’s close',
      text: 'By your calculation, stock H is about to be added to an index. The [[etf|ETF]] that tracks this index has to buy H at Friday’s close, so you want to buy 200 million VND of it first and sell at that very moment. You don’t own any H yet, and shares you buy today can’t be sold until early afternoon two sessions later. What is the latest day you can buy?',
      options: [
        { id: 'thu-tu', right: true, von: 0, text: 'Wednesday', why: 'Shares bought on Wednesday can be sold from early Friday afternoon, just in time to sell to the fund at the close. You could buy earlier, but then you carry the market risk for longer.' },
        { id: 'thu-nam', von: -7, text: 'Thursday, as late as possible to limit the risk', why: 'You can’t sell until Monday afternoon. By then the fund has done its buying and nobody is pushing the price up anymore. The price slips 3%, and with taxes and fees on 200 million you lose nearly 7 million.' },
        { id: 'thu-sau', von: -9, text: 'Friday morning, then sell in the afternoon', why: 'You can’t buy a stock and sell it the same day unless you already had some. You have to wait until Tuesday afternoon, when the price is down 4%. With taxes and fees, that is nearly 9 million.' },
        { id: 'sau-do', von: -7, text: 'After the fund has bought, to be sure you got it right', why: 'Once you are sure, the opportunity is over. The biggest buyer has just left, and you are paying the price it pushed up. The price slips 3%, and with taxes and fees you lose nearly 7 million.' },
      ],
    },
    {
      id: 'x02-ra-khoi-luoi', bai: [21, 9], tom: 'The price leaves the grid’s range',
      text: 'Your desk’s [[luoi|grid]] was built for prices between 1,480 and 1,520 points. The price has climbed without a pause, so the grid went [[vitheban|short]] 4 contracts at 1,505, 1,510, 1,515 and 1,520. The price is now 1,530 and the desk is down 7 million VND. You wrote a rule at the start: once the price is 10 points or more outside the range, close everything. What do you do?',
      options: [
        { id: 'dong', right: true, von: -7, text: 'Close all 4 contracts and stop the grid', why: 'Closing now costs (25 + 20 + 15 + 10) × 100,000 = 7 million. A grid makes money while the price moves sideways, and it no longer does. You wrote this rule before you were losing, precisely for a moment like this.' },
        { id: 'cho', von: -19, text: 'Leave it. After a rise like this, the price will come back into the range', why: 'That day the price goes on to 1,560. The four contracts lose 55, 50, 45 and 40 points, which adds up to 19 million.' },
        { id: 'noi', von: -26, text: 'Raise the range to 1,550 and short more at 1,535, 1,540, 1,545 and 1,550', why: 'When the price reaches 1,560, the four old contracts have lost 19 million and the four new ones another 7 million. You only widened the range because you didn’t want to take the loss.' },
        { id: 'gap-doi', von: -31, text: 'Short 4 more at 1,530 to raise your average selling price', why: 'Your average looks better, but you now have twice as many contracts. At 1,560 the extra four have lost 12 million, on top of 19 million on the first four.' },
      ],
    },
    {
      id: 'x02-mot-chan', bai: [20], tom: 'One order fills, the other is rejected',
      text: 'An asset costs 100 on exchange A and 101.2 on exchange B. Your desk’s [[chenhlechgia|arbitrage]] bot sends two orders at the same time: buy 300 million VND on A, and sell the same amount on B. The order on A fills. The one on B is rejected, and a few seconds later the price on B drops back to 100. What do you do?',
      options: [
        { id: 'thoat', right: true, von: -1, text: 'Sell on A right away and accept the loss on fees', why: 'Selling now only costs the two fees, about 1 million. The gap has closed, so there is nothing left to earn. All you have now is a 300 million bet on where the price goes next, and you have no reason to make that bet.' },
        { id: 'treo-gia-cu', von: -9, text: 'Place a limit order to sell on B at 101.2, as planned', why: 'It only fills if the price rises 1.2% again. Until then you carry all the price risk, and overnight the price falls 3%. That is 9 million.' },
        { id: 'giu', von: -9, text: 'Hold it and sell the next time B is more expensive', why: 'Nobody knows when the gap will come back. Overnight the price falls 3% and you lose 9 million, 2.5 times what the 1.2% gap you are waiting for would earn.' },
        { id: 'mua-tiep', von: -18, text: 'Buy another 300 million on A so you’re ready for the next gap', why: 'To sell quickly you need the asset on the expensive exchange, and you are piling it up on the cheap one. A 3% drop on 600 million is 18 million.' },
      ],
    },
    {
      id: 'x02-co-thuong-vu', bai: [16, 9], tom: 'A takeover that looks 92% certain',
      text: 'A company has received a [[sapnhap|takeover]] offer of 60,000 VND a share, and the stock trades at 57,000. Before the news it was at 40,000. You put the chance of the deal going through at 92%, which is high enough to make the trade worthwhile. Your desk has a rule that no single idea may lose more than 6 million VND. What is the most you can buy?',
      options: [
        { id: 'hai-muoi', right: true, von: -6, text: '20 million', why: 'If the deal falls through, the price goes from 57,000 back to 40,000, a loss of almost 30%. Divide 6 million by 30% and you get 20 million. This week the deal does fall through, and a 20 million position loses nearly 6 million. That is still the right decision, because the loss is within the limit the desk had already accepted.' },
        { id: 'sau-muoi', von: -18, text: '60 million, with a stop-loss 10% below', why: 'The cancellation is announced after the close. The next morning the price falls by the full daily limit with nobody buying, so the stop-loss can’t fill. After several sessions like that you are down almost 30%, or 18 million.' },
        { id: 'mot-tram', von: -30, text: '100 million, split evenly into five purchases', why: 'Five purchases still put 100 million into one deal. When it falls through, all five lose almost 30% together, 30 million in total.' },
        { id: 'mot-tram-muoi', von: -33, text: '110 million, which is 6 million divided by the gap of just over 5%', why: 'That gap of 3,000 VND, just over 5% of the price, is what you earn if the deal goes through. The 6 million limit is about the deal falling through, and then you lose almost 30%, or 33 million.' },
      ],
    },
    {
      id: 'x02-doi-kieu', bai: [11, 12, 14, 15], tom: 'Six losses in a row for the momentum rule',
      text: 'Your desk’s [[quantinh|momentum]] rule made 18 million VND over 40 sessions while the price climbed steadily from 1,350 to 1,520 points. For the last 20 sessions the price has wandered between 1,500 and 1,530. The rule made 6 trades, lost all 6, and gave the whole 18 million back. Your hypothesis says to pause the rule after 20 sessions of [[xuhuong|sideways]] prices. A colleague suggests switching to [[hoiquy|mean reversion]], which bets that the price will return to its average. What do you do?',
      options: [
        { id: 'nghi', right: true, von: 0, text: 'Pause this rule, and backtest mean reversion separately', why: 'A momentum rule needs a trend, and the trend is over. You had already written down when to pause. Mean reversion does suit a sideways market better, but it is a different hypothesis and has to go through every step like any other idea.' },
        { id: 'chay-tiep', von: -9, text: 'Keep it running. Over both periods together, it hasn’t lost anything', why: 'The 18 million came from the period with a trend, and that period is over. The price goes sideways for two more weeks, and the rule loses 3 more trades at 3 million each.' },
        { id: 'doi-luat', von: -12, text: 'Switch to mean reversion now: short 2 contracts at 1,530 and wait', why: 'The new rule hasn’t been backtested, and you haven’t written down when to give up on it. Over the next two weeks there is one session when the price shoots up to 1,590 before falling back. You panic and close at the very top, 60 points down on each contract. That is 12 million.' },
        { id: 'nhay-hon', von: -16, text: 'Cut its lookback from 10 sessions to 3 to catch the shorter swings', why: 'When the price goes sideways, a more sensitive rule only gets in and out more often. Over the next two weeks it makes 8 trades and loses 2 million on each, or 16 million in all.' },
      ],
    },
    {
      id: 'x02-om-hang', bai: [17, 18], tom: 'A market-making bot stuck with 12 contracts',
      text: 'Your desk’s [[taolap|market-making]] bot keeps one buy order and one sell order around the VN30 futures price, and earns 2 points when both fill. This morning the price is falling without a pause. The buy orders keep filling, and nobody takes the sell orders. The bot now holds 12 contracts at an average fill price of 1,500, and the price is 1,495. Your own rule says that with more than 10 contracts, you close them all. What do you do?',
      options: [
        { id: 'xa', right: true, von: -6, text: 'Stop buying and sell all 12 contracts', why: 'Selling now costs 5 × 12 × 100,000 = 6 million. Market making earns the spread. It doesn’t depend on where the price goes. When only one side fills, you are really betting on a rise, with no reason to.' },
        { id: 'chao-tiep', von: -22, text: 'Keep quoting both sides, since every round trip still earns 2 points', why: 'Still nobody takes the sell orders, and the buy orders fill for 8 more contracts around 1,490. When the price reaches 1,485, the first 12 contracts have lost 18 million and the new 8 another 4 million.' },
        { id: 'noi', von: -20, text: 'Double the spread and keep quoting both sides', why: 'With a wider spread the bot buys more slowly, but it still buys: 4 more contracts at 1,490. When the price reaches 1,485, those have lost 2 million, and the 12 you were already holding have lost 18 million.' },
        { id: 'luot', von: -18, text: 'Keep the 12 and set a 2-point take-profit, like a scalper', why: 'Calling it scalping doesn’t stop the price from falling. With a 2-point take-profit and no stop-loss, one bad trade wipes out many good ones. At 1,485 each contract is down 15 points, which makes 18 million.' },
      ],
    },
    {
      id: 'x02-re-gia', bai: [22, 23], tom: 'The cheapest stock, and someone is buying it up',
      text: 'A bot that ranks stocks by [[pe|P/E]] puts stock G at the top. It costs 20,000 VND and earned 5,000 VND a share last year, so its P/E is 4. This morning the company said it will earn only 1,000 VND a share this year. Also today, for three hours of trading, someone has been buying exactly 500 shares of G every 2 minutes. The desk was about to buy 200 million VND of it. What do you do?',
      options: [
        { id: 'tinh-lai', right: true, von: 0, text: 'Hold off, recalculate the P/E and rank again', why: 'With the new earnings, the P/E is 20,000 ÷ 1,000 = 20. Whether that is cheap or expensive depends on the rest of the list. The steady orders only tell you that an algorithm is buying. They don’t tell you whether it is right, or when it will stop.' },
        { id: 'mua-re', von: -21, text: 'Buy the full 200 million. At a P/E of 4, nothing on the list is cheaper', why: 'That 4 was worked out from last year’s earnings. When the market reprices the stock on the new ones, it falls 10%. With taxes and fees, you lose nearly 21 million.' },
        { id: 'theo-gom', von: -13, text: 'Buy alongside the big buyer and sell when they stop', why: 'Lesson 23 does suggest going the same way as a big buyer, but only if you can get out fast. An hour later the orders stop, and the shares you bought can’t be sold for two sessions. By then the price is down 6%, and with taxes and fees you lose nearly 13 million.' },
        { id: 'mot-nua', von: -10, text: 'Buy 100 million now and wait to see about the rest', why: 'Half the amount is still a purchase you have no reason for. The price falls 10%, and with taxes and fees you lose more than 10 million.' },
      ],
    },
  ],
  khiThang: 'You made eleven decisions and kept most of your capital. In the grid, takeover and market-making rounds, even the right choice cost 6 or 7 million, but you had accepted that loss when you wrote the rules.',
};
