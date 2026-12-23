// Ids, capital changes and the right answers must match noi-dung.js: both versions share one saved progress.
// Every round is also a review question, so "text" has to make sense without the table next to it.
export default {
  ten: 'Three months in charge of the shared account',
  phut: 11,
  moDau: [
    'All of your desk’s algorithms now trade through one shared account. You’re in charge of it for the next three months, with a reserve of 100 million VND. Whenever your decision earns less than the best one would have, the difference comes out of that reserve.',
    'Each algorithm has been tested carefully on its own. The trouble is that they all draw on the same capital, and sometimes they all lean the same way.',
  ],
  von: { dau: 100, dat: 80, donVi: 'million VND' },
  vong: [
    {
      id: 'x09-hang-doi', bai: [46], tom: 'Four signals, capital for 20 contracts',
      text: 'The shared account has a long [[vitherong|net position]] and only enough capital left for 20 contracts. Four [[tinhieu|signals]] are waiting in the queue. P buys 10, with an expected profit of 4 million VND. Q buys 20 and expects 6 million. R sells 10 and expects 1 million. S buys 20 and expects 11 million, but it’s 3 seconds late and the price has already moved. Which orders do you send?',
      options: [
        { id: 'r-truoc', right: true, von: 0, text: 'R first, then P and Q', why: 'R is a sell order, so it makes the net position smaller and frees up room for 10 contracts. Now you can fit 30, which is exactly what P and Q need: 1 + 4 + 6 = 11 million.' },
        { id: 'q', von: -5, text: 'Q, the biggest profit of the three that are still in time', why: 'Q uses up all the room for 20 contracts, so P is left out. You make 6 million without noticing that R, small as it is, would have made room for both P and Q.' },
        { id: 'p', von: -7, text: 'P, the most profit per contract of the three still in time', why: 'Ranking by profit per contract is reasonable. But if you only send P, the room left for 10 contracts isn’t enough for Q. You make 4 million when you could have made 11.' },
        { id: 's', von: -11, text: 'S, the highest expected profit of all four', why: 'That 11 million was calculated from the price 3 seconds ago. The price has moved, so the profit is gone, and the order still uses up all your room. A signal this late should be dropped from the queue.' },
      ],
    },
    {
      id: 'x09-muc-von', bai: [46], tom: 'How much capital the shared account keeps',
      text: 'You go through the history of three algorithms that share one account and work out what they make per quarter. With capital for 120 contracts, they make 72 million VND and never miss a trade. With 80 they make 69 million, with 60 they make 54 million, and with 40 they make 33 million. The desk next door wants to rent your spare capital and pays 9 million a quarter for every 20 contracts. How much do you keep?',
      options: [
        { id: 'tam-muoi', right: true, von: 0, text: 'Keep 80 and rent out 40', why: '69 + 2 × 9 = 87 million, the best of the four. Giving up the first 40 contracts only costs you 3 million in trading profit, because that capital was idle almost all the time.' },
        { id: 'sau-muoi', von: -6, text: 'Keep 60, for the most profit per contract of capital', why: '54 ÷ 60 is indeed the best ratio. But with the rent you get 54 + 27 = 81 million, which is 6 million less than the best choice. The 20 contracts between 80 and 60 earn 15 million in trading, and only 9 as rent.' },
        { id: 'du', von: -15, text: 'Keep all 120, so you never miss a signal', why: 'Compared with keeping 80, you make 3 million more from trading and give up 18 million in rent.' },
        { id: 'bon-muoi', von: -18, text: 'Keep 40 and collect as much rent as you can', why: 'Rent of 36 million sounds like a lot, but the algorithms now make only 33 million, so the total is 69. With so little capital, you miss the very moments when all three are trading heavily.' },
      ],
    },
    {
      id: 'x09-tach-so', bai: [46], tom: 'Two algorithms, one number on the statement',
      text: 'Algorithms A and B share one account. This quarter’s [[saoke|account statement]] shows a profit of 4 million VND. Your desk also keeps its own records for each algorithm. They say A made 15 million and B lost 11 million, and it has been about the same for four quarters in a row. The two don’t [[phongho|hedge]] each other. If next quarter goes the same way, what do you do?',
      options: [
        { id: 'tat-b', right: true, von: 0, text: 'Stop B and let A carry on', why: 'Without B, next quarter comes to about 15 million instead of 4. The broker’s statement only shows the total, which is why you need your own records of which order belongs to which algorithm.' },
        { id: 'giu', von: -11, text: 'Keep both, since the account is still making money', why: 'Those 4 million are what’s left after A has paid for B’s losses. You’re spending 11 million a quarter on an algorithm that has lost money four times in a row.' },
        { id: 'tat-het', von: -15, text: 'Stop both, because 4 million isn’t worth the effort', why: 'Judging by the total, it isn’t. But look at the two lines separately, and you have just stopped an algorithm that makes 15 million a quarter.' },
        { id: 'gap-doi', von: -7, text: 'Double the capital for both, to turn 4 million into 8', why: 'You make 8 million, which is still 7 million less than A would make alone, and it takes twice the capital. The extra money for B only makes B’s losses bigger.' },
      ],
    },
    {
      id: 'x09-ha-beta', bai: [47], tom: 'A beta of 1.84 just before a bad session',
      text: 'The account has 500 million VND of capital. It holds 600 million in stocks with a [[beta|beta]] of 1, and it is [[vithemua|long]] 2 VN30 futures contracts worth 160 million each. Your desk’s rule says beta must be between 0.8 and 1.2 before the market opens. The risk team compares your choices in one scenario: tomorrow morning the market opens 5% lower. What do you do before today’s close?',
      options: [
        { id: 'dong-hai', right: true, von: 0, text: 'Close both contracts before today’s session ends', why: 'Beta is now (600 + 2 × 160) ÷ 500 = 1.84. Without the two contracts it is 600 ÷ 500 = 1.2, just inside the range. If the market falls 5%, the loss is 30 million instead of 46 million.' },
        { id: 'dong-mot', von: -8, text: 'Close one and keep the other, in case the price goes up', why: 'Beta is still 1.52, which is outside the range. The contract you keep loses another 160 × 5% = 8 million.' },
        { id: 'cat-lo', von: -16, text: 'Keep both and set a stop-loss 2% below the price', why: 'The market opens 5% lower and never trades at −2%, so the stop-loss can only fill after the drop. The two contracts still cost you an extra 16 million.' },
        { id: 'chan', von: -16, text: 'Block every buy signal from now on, and wait', why: 'Blocking new signals keeps beta from going any higher, but 1.84 is still 1.84. To bring it down right away, you have to close some of what you hold. In the 5% scenario, you still lose the extra 16 million.' },
      ],
    },
    {
      id: 'x09-co-alpha', bai: [47], tom: 'A system that beat the market by 2 points',
      text: 'Last year the market rose 12%. System M returned 14%, with an average beta of 1.5. Its developer asks for another 300 million VND, because M “beat the market by 2 percentage points.” When your desk judges a system, it takes out the part of the return that came from the market. To keep it simple, ignore the [[laiphiruiro|risk-free rate]]. What do you decide?',
      options: [
        { id: 'chua', right: true, von: 0, text: 'No money yet. M has to show some alpha first', why: 'With a beta of 1.5, the market alone accounts for 1.5 × 12 = 18%. M returned only 14%, so what it added itself was minus 4 percentage points. Neither a lower beta nor more capital can fix that.' },
        { id: 'rot', von: -12, text: 'Give it the full amount, since it beat the market', why: 'M got those 2 points by carrying one and a half times the market’s risk. Take that part out, and 300 million loses 4%, or 12 million.' },
        { id: 'nua', von: -6, text: 'Give it half the money as a trial', why: 'Last year’s numbers already show that M’s own contribution is negative. A trial with 150 million costs you 6 million to find out what you already know.' },
        { id: 'ha', von: -10, text: 'Give it the full amount, but make it lower its beta to 1.2', why: 'With a lower beta the damage gets smaller too. It is still about 3.2%, or nearly 10 million. Keeping beta in range only helps a system that already has alpha.' },
      ],
    },
    {
      id: 'x09-hua-lai', bai: [48], tom: 'What to promise for the next 100 orders',
      text: 'An algorithm places [[lenhlo|limit orders]] for 3 contracts at a time, and each point is worth 100,000 VND per contract. For every 100 orders, a backtest on data aggregated into one line every 2 seconds says 45 are filled, making 0.8 points each on average. Your real fills include another 25 orders the backtest never saw, and those lose 1.2 points each on average. You have to promise a profit for the next 100 orders, and if you promise too much, you make up the difference. How much do you promise?',
      options: [
        { id: 'so-that', right: true, von: 0, text: '1.8 million VND', why: 'You gain 45 × 0.8 = 36 points and lose 25 × 1.2 = 30 points, which leaves 6. Multiply by 3 contracts and 100,000 VND, and you get 1.8 million. Your own fills show you exactly what the backtest left out.' },
        { id: 'kiem-thu', von: -9, text: '10.8 million VND, just as the backtest says', why: '36 points × 3 × 100,000 does come to 10.8 million, but it leaves out those 25 losing orders. You promised 9 million too much.' },
        { id: 'nhan', von: -15, text: '16.8 million VND, because more orders really get filled', why: 'Multiplying the profit by 70 ÷ 45 assumes the extra fills make money like the others. Your records show they lose 1.2 points on average. You promised 15 million too much.' },
        { id: 'tat', von: -2, text: 'Nothing, and stop the algorithm', why: 'The algorithm still makes a little, so stopping it means giving up 1.8 million. You only need to promise the right number.' },
      ],
    },
    {
      id: 'x09-gio-nong', bai: [48], tom: 'Fills coming in ten times faster',
      text: 'At 13:20, your desk’s orders are being filled 10 times as often as usual, and [[truotgia|slippage]] on [[lenhthitruong|market orders]] jumps from 0.2 to 1.5 points. Group 1 uses market orders and makes 1 point per order before slippage. Group 2 uses limit orders and is making 0.5 points per order right now. You only have capital for 100 orders of one contract each, and a point is worth 100,000 VND. How do you divide the capital?',
      options: [
        { id: 'nhom-hai', right: true, von: 0, text: 'Give it all to group 2 and pause group 1', why: 'Group 1 is down to 1 − 1.5 = −0.5 points per order, while group 2 makes +0.5. With everything in group 2, you make 100 × 0.5 × 100,000 = 5 million VND. When other people accept a bad price to get filled at once, the traders whose limit orders are already waiting collect the difference.' },
        { id: 'nhom-mot', von: -10, text: 'Give it all to group 1, which makes twice as much per order', why: 'That 1 point is before slippage. Take off 1.5 points and every order loses 0.5. All 100 orders lose 5 million, which is 10 million worse than group 2.' },
        { id: 'chia', von: -5, text: 'Split it evenly between the two, as on any other day', why: 'Group 2 makes 2.5 million, just enough to cover the 2.5 million group 1 loses. An even split only makes sense on a normal day, when slippage is 0.2 points.' },
        { id: 'ngung', von: -5, text: 'Stop both groups until the market calms down', why: 'You avoid the loss, but you also give up the 5 million from group 2. Nothing is wrong with your data this time. Your orders are still being filled, and those fills show clearly which group has the advantage.' },
      ],
    },
  ],
  khiThang: 'Your three months are over and most of the reserve is still there. What protects it is looking at the whole account at once: which algorithm is taking up another one’s room, and which way they are all leaning.',
};
