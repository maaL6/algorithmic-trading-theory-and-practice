// Ids, capital changes and the right answers must match noi-dung.js: both versions share one saved progress.
// Every round is also a review question, so "text" has to make sense without the table next to it.
export default {
  ten: 'Your first quarter with real money',
  phut: 9,
  moDau: [
    'Your algorithm did well on a small account, and now it goes live with more capital. Your desk has 100 million VND to absorb whatever goes wrong in the first quarter: system errors, buying too high, selling too low and deciding too late.',
    'Over the next twelve weeks you’ll face six situations. In some of those weeks the account is still up, although the trouble has already started.',
  ],
  von: { dau: 100, dat: 80, donVi: 'million VND' },
  vong: [
    {
      id: 'x07-hai-so', bai: [40], tom: 'Your system and your broker disagree',
      text: 'It’s 14:11. Your system says every [[vithe|position]] is closed. Your broker’s website says you are still [[vithemua|long]] 10 [[hopdongtuonglai|futures contracts]]. The price is falling by half a point a minute, which costs you 0.5 million VND a minute. The session ends at 14:45. What do you do first?',
      options: [
        { id: 'dong-tay', right: true, von: -1, text: 'Close the 10 contracts by hand on the broker’s website', why: 'Your real money is at the broker, so when the two disagree, go with the broker’s number. Closing by hand takes about 2 minutes and costs about 1 million VND. Look for the bug later, when nothing is open.' },
        { id: 'khoi-dong', von: -4, text: 'Restart the system so it reads the position again, about 8 minutes', why: 'Those 8 minutes cost 4 million VND, and a system that has just got it wrong may get it wrong again. While a position is open, deal with the position first.' },
        { id: 'sua', von: -8, text: 'Search the code for the cause of the mismatch, about 16 minutes', why: 'You do need to find this bug. But the price keeps falling during the 16 minutes you spend looking, and that costs you 8 million VND.' },
        { id: 'tin-may', von: -17, text: 'Trust your own system, since the broker’s site is often slow to update', why: 'The broker’s number was the right one, so you hold 10 contracts until the end of the session without knowing it. That is 34 minutes and 17 million VND. A phone call to check would have been far cheaper.' },
      ],
    },
    {
      id: 'x07-thu-pham', bai: [42], tom: 'Every purchase costs more than planned',
      text: 'Your system buys 20,000 shares once a week, and lately it has gone the same way every time. It decides at a price of 40,000 VND, sends the order when the price is already 40,300, and gets every share at an average of 40,350. Fees are 50 VND per share. You only have time to fix one thing in the next two weeks. What do you fix?',
      options: [
        { id: 'nhanh', right: true, von: 0, text: 'Shorten the time between the decision and the order', why: 'Delay cost is 20,000 × 300 = 6 million VND per order. Transaction cost is only 20,000 × 50 = 1 million, fees are another 1 million, and there is no opportunity cost because you always get every share.' },
        { id: 'chia', von: -10, text: 'Slice the order and spread it over the morning, VWAP style', why: 'Slicing reduces transaction cost, which is only 1 million VND per order. Even if you got rid of all of it, you would save 2 million in two weeks and still lose 12 million to delay.' },
        { id: 'phi', von: -11, text: 'Move to a broker that charges half the fee', why: 'That saves 1 million VND in fees over two weeks. The 12 million you lose to delay in the same two weeks doesn’t change.' },
        { id: 'tra-them', von: -12, text: 'Allow it to pay more, to be sure of getting every share', why: 'That helps a system that keeps ending up short. Yours gets all 20,000 shares every time, so you would pay extra and still lose 12 million VND to delay over the two weeks.' },
      ],
    },
    {
      id: 'x07-chon-noi-ban', bai: [41], tom: 'Who gets to sell 3 billion VND of stock?',
      text: 'You need a broker to sell 3 billion VND worth of stock for you. Three brokers show you their average over 60 orders, on both rising and falling days. Broker A bought at 25,100 when [[vwap|VWAP]] was 25,000. Broker B sold at 40,120 when VWAP was 40,000. Broker C sold at 19,900 when VWAP was 20,000. Which one do you pick?',
      options: [
        { id: 'b', right: true, von: 0, text: 'Broker B, because it sold above VWAP', why: 'B sold 0.3% above VWAP. A overpaid by 0.4%, and C sold 0.5% too low. For a sell order, a price above VWAP is the good result, so look at the side of the order before you look at the sign.' },
        { id: 'a', von: -12, text: 'Broker A, because its price is the furthest above VWAP', why: 'A was buying, so 0.4% above VWAP means it overpaid. Give a 3 billion VND sell order to a broker that handles orders like that, and you end up about 12 million worse off than VWAP.' },
        { id: 'c', von: -15, text: 'Broker C, because a price below VWAP saves money', why: 'Below VWAP is only good when you buy. C was selling, so 0.5% below VWAP means it sold too cheaply, and 0.5% of 3 billion VND is 15 million.' },
        { id: 'nhu-nhau', von: -6, text: 'Pick one at random, because they are less than 1% apart', why: 'On 3 billion VND, even 0.1% is 3 million. Picking at random costs you 0.2% on average, or 6 million, when you already have the results of 60 orders to go by.' },
      ],
    },
    {
      id: 'x07-truot-dan', bai: [40, 42], tom: 'Slippage creeps up every week',
      text: 'Before going live, you wrote down an expected average [[truotgia|slippage]] of 0.3 points per trade. Over the last four weeks you measured 0.3, 0.5, 0.7 and then 0.9 points. Before slippage, each trade still makes a steady 0.9 points, and over the four weeks together the account is still up. Next week brings 50 trades of 10 contracts each. What do you do?',
      options: [
        { id: 'giam', right: true, von: -1, text: 'Cut to 1 contract per trade and find out why slippage is rising', why: 'At this pace, slippage reaches 1.1 points next week, so each trade loses 0.2 points. With 1 contract you lose only about 1 million VND and keep on measuring. The account is up thanks to the first three weeks, but slippage has been warning you since the second.' },
        { id: 'chay', von: -10, text: 'Carry on as before, because the account is up over the four weeks as a whole', why: 'That profit comes from the first three weeks. In the fourth you only broke even. Next week you lose 50 × 10 × 0.2 points × 100,000 VND = 10 million.' },
        { id: 'tang', von: -20, text: 'Go up to 20 contracts so that profits make up for the slippage', why: 'When trades lose money on average after slippage, twice the size means twice the loss, or 20 million VND. Bigger orders usually suffer even more slippage.' },
        { id: 'sua-ho-so', von: -10, text: 'Update the expected slippage to 0.9 points to match reality, and carry on', why: 'You are right to write down the new number, but at that level the algorithm no longer makes money. All you have done is silence the alarm, and next week still costs you 10 million VND.' },
      ],
    },
    {
      id: 'x07-to-bang-cho', bai: [41, 42], tom: 'An order as big as a full day’s trading',
      text: 'A fund asks you to buy 50,000 shares at 20,000 VND, or 1 billion VND in all, within two weeks. Everyone else together trades only 50,000 of these shares a day. The fund accepts paying up to 0.8% more than what other people pay, and your desk covers anything beyond that. If your order is half of the day’s volume, it pushes the price up by about 1.4%. If it is one eleventh, the push is about 0.6%. How do you buy?',
      options: [
        { id: 'muoi-ngay', right: true, von: 0, text: 'Spread it over ten days, 5,000 shares a day', why: 'You are 5,000 of the 55,000 shares traded each day, so the price moves up by about 0.6%, within what the fund accepts. The price may rise or fall during those ten days, but by giving you two weeks the fund has already accepted that.' },
        { id: 'ba-ngay', von: -2, text: 'Get it done in three days, a third each day', why: 'You are a quarter of each day’s volume, so the price moves up by about 1%. That is 0.2% more than the fund accepts, and your desk pays 2 million VND.' },
        { id: 'mot-ngay', von: -6, text: 'Buy it all in one day with VWAP, because you pay only about 0.7% above VWAP', why: 'The 0.7% looks good because half of the volume in that day’s VWAP is your own order. Compared with what other people paid, you overpaid by 1.4%, and your desk pays about 6 million VND.' },
        { id: 'dau-phien', von: -10, text: 'Buy it all at the start of the session, when 12,500 shares usually trade', why: 'You are four fifths of the volume in that slot, so the price moves up by about 1.8%. The fund accepts 0.8%, and your desk pays the rest, about 10 million VND.' },
      ],
    },
    {
      id: 'x07-cham-nguong', bai: [40], tom: 'You hit your own stop threshold',
      text: 'Before going live, you set a [[nguongdung|stop threshold]]: if the account falls 12 million VND from its peak, which is one and a half times the [[mdd|maximum drawdown]] in the backtest, you stop the algorithm. Today the account is down exactly 12 million, and for two weeks the algorithm has been losing about 1 million a session. Your partner says, “Raise it to 20 million. It’s about to recover.” What do you decide?',
      options: [
        { id: 'tat', right: true, von: 0, text: 'Stop the algorithm today, then review the hypothesis and the numbers', why: 'The threshold is useful because you picked it before you were losing. Stopping doesn’t mean throwing the algorithm away. If the idea still holds after the review, start again with a small account.' },
        { id: 'noi', von: -8, text: 'Raise it to 20 million, but make that the absolute final limit', why: 'You only want to raise it because you are losing. If the losses go on at this pace, you lose another 8 million VND in eight sessions, and someone will want to raise it again.' },
        { id: 'nua', von: -5, text: 'Carry on at half the size for ten sessions and see what happens', why: 'You lose more slowly, but you are still losing: half a million VND a session, or 5 million over ten sessions. If you want more data, paper trading gives it to you for free.' },
        { id: 'gap', von: -12, text: 'Double the size for six sessions to win the money back faster', why: 'A bigger size doesn’t stop each trade from losing. At 2 million VND a session, six sessions cost another 12 million, and the account ends up down twice as much as the threshold you set.' },
      ],
    },
  ],
  khiThang: 'Your first quarter is over, and the desk still has enough capital to go on. The two rounds with the most money at stake were the open position your system had lost track of, and the slippage that kept rising while the account was still up.',
};
