// Ids, capital changes and the right answers must match noi-dung.js: both versions share one saved progress.
// Every round is also a review question, so "text" has to make sense without the table next to it.
export default {
  ten: 'Six months before going live',
  phut: 9,
  moDau: [
    'You have just finished tuning your algorithm. Three steps are left before it trades for real: the [[trongmau|out-of-sample]] backtest, [[trengiay|paper trading]] and a small account.',
    'Your desk has 100 million VND. Every month behind schedule costs 3 million in data and server fees. A mistake that gets as far as real money costs more, because you pay for it on every contract.',
  ],
  von: { dau: 100, dat: 80, donVi: 'million VND' },
  vong: [
    {
      id: 'x06-ro-ri', bai: [37], tom: 'An average taken over all ten years',
      text: 'To tell whether a price is high or low, your code subtracts the average price and divides by the [[dolechchuan|standard deviation]]. It calculates both numbers once, over all 10 years of data. Only then does it set aside the first 7 years for tuning and the last 3 for the out-of-sample test. Out-of-sample, the algorithm makes 14% a year. What do you do?',
      options: [
        { id: 'di-tiep', von: -9, text: 'Move on to paper trading. Tuning only touched the first 7 years', why: 'The tuning was clean, but the data it ran on already contained prices from the last 3 years. In paper trading the algorithm no longer knows the average of the future, and that profit disappears. You lose two months of paper trading, plus another month starting over.' },
        { id: 'tinh-lai', right: true, von: 0, text: 'Each day, use only the prices known so far, and rerun it', why: 'An average over 10 years includes the 3 out-of-sample years, so already in year one the algorithm knew roughly where prices would be in year ten. This is look-ahead bias, and the 14% belongs to an algorithm that can see the future.' },
        { id: 'cat-lai', von: -6, text: 'Split it 6 and 4 instead, for a longer out-of-sample period', why: 'Moving the line doesn’t stop the leak. Wherever you cut, the average and the standard deviation still use data from both sides.' },
        { id: 'tru-hao', von: -9, text: 'Mark the 14% down to 10% to be safe, then move on', why: 'Nobody knows how much of the result comes from the leak. It could be all 14%.' },
      ],
    },
    {
      id: 'x06-ban-thu-sau', bai: [37], tom: 'Version six finally passes',
      text: 'To pass the out-of-sample test, an algorithm has to make at least 10% a year. Your first five versions all failed: 2%, −3%, 5%, 1%, 7%. After each one you changed the rules and ran it again on the very same data. Version six makes 13%. What goes in the report?',
      options: [
        { id: 'dat', von: -9, text: 'Pass. The final version made 13% out-of-sample', why: 'You ended up with this version because it suits that stretch of data. Keep changing the rules and rerunning, and sooner or later something beats 10%, even if the idea is worthless.' },
        { id: 'trung-binh', von: -6, text: 'Fail. The six versions only average 4.2% a year', why: 'Six versions are six different algorithms, and their average isn’t the result of any of them. You still don’t know whether version six is any good.' },
        { id: 'chua-kiem', right: true, von: 0, text: 'Not tested yet. It needs data nobody has seen', why: 'After five rounds of changes based on the same data, that data has become in-sample. Lock the rules and let the coming sessions test them, starting with paper trading.' },
        { id: 'sua-them', von: -9, text: 'A pass, but a narrow one. Tweak it until it clears 15%', why: 'Every extra tweak makes that data less useful as a test. The number will look better, but you won’t know any more about the future.' },
      ],
    },
    {
      id: 'x06-thang-som', bai: [38], tom: 'Past the target after only 12 sessions',
      text: 'The criteria you wrote down at the start say 40 sessions of paper trading, with a profit of at least 3 million VND to pass. After 12 sessions the algorithm is already up 6.0 million, and 5.2 million of that came from a single trade. Your partner wants to call it a pass now and skip more than a month of waiting. What do you say?',
      options: [
        { id: 'qua', von: -12, text: 'Call it a pass. It has made twice what it needs', why: 'Stopping while the result looks good is one more way to change the rules after seeing the score. Without the 5.2 million trade, the other 11 made just 0.8 million.' },
        { id: 'nua-von', von: -9, text: 'Call it a pass, but only put in half the capital', why: 'With half the capital, a loss is smaller. But you still can’t answer the question those 40 sessions were meant to settle: was it skill or luck?' },
        { id: 'nang-muc', von: -6, text: 'Raise the target to 8 million and carry on, to be stricter', why: 'It sounds stricter, but you are still rewriting the criteria after looking at the result. If you can move the bar up today, you’ll find a reason to move it down on a losing day.' },
        { id: 'du-40', right: true, von: 0, text: 'Run the other 28 sessions, then judge by the criteria', why: 'The 3 million was set for 40 sessions. Most of the profit so far comes from one trade, and 28 more sessions will show whether the ordinary trades can keep the algorithm going.' },
      ],
    },
    {
      id: 'x06-hai-so-lech', bai: [38, 37], tom: 'Same 40 sessions, two different results',
      text: 'After all 40 sessions, paper trading is up 3.2 million VND, just enough to pass. You run the backtest on those same 40 sessions, with the same rules and fees. It reports a profit of 9 million, and on 11 of the sessions its [[tinhieu|signal]] is different from the one in paper trading. What do you suspect first?',
      options: [
        { id: 'xui', von: -9, text: 'Paper trading was unlucky, and 40 sessions is too few', why: 'Both ran on the same 40 sessions, so any luck in the prices hit them equally. Bad luck can’t make the same rules give two different signals.' },
        { id: 'nhin-truoc', right: true, von: 0, text: 'The backtest uses data you don’t have at order time', why: 'The same rules on the same days should give the same signals. A gap like this often means the code uses the closing price for an order placed in the middle of the day, which is look-ahead bias. Once you find it, every earlier backtest has to be redone.' },
        { id: 'doi-thoi', von: -9, text: 'The market has changed and the algorithm no longer fits', why: 'If the market had changed, the backtest on these same 40 sessions would look worse too. Instead it reports 9 million.' },
        { id: 'so-giua', von: -6, text: 'Take the middle and call it a profit of 6.1 million', why: 'One of the two results is wrong. If you split the difference, the mistake stays in your code and follows you into every backtest you run later.' },
      ],
    },
    {
      id: 'x06-nho-ma-lo', bai: [39, 38], tom: 'A small loss on the small account',
      text: 'The small account has filled 35 trades, losing 0.1 points each on average. In the two months before that, paper trading made 0.8 points per trade. But paper trading has been running alongside, and on these same 35 trades it made only 0.1 points. Latency, [[tylekhop|fill rate]] and uptime all pass, and you haven’t hit your [[nguongdung|stop threshold]]. What do you do?',
      options: [
        { id: 'may-nhanh', von: -6, text: 'Rent a faster server. Real trades are 0.9 points behind paper', why: 'That 0.9 compares two different periods. Over the same days, real trades are only 0.2 points behind, so even the fastest server can’t win back more than that.' },
        { id: 've-1', von: -9, text: 'Go back to step 1. It’s a wrong assumption 95% of the time', why: 'The book says so (p. 141) to make you check your assumptions. Here you have checked them, and everything you could measure passes. You would be dropping the algorithm before it has hit any threshold.' },
        { id: 'them-luat', von: -12, text: 'Add a rule to avoid the kind of session that lost money', why: 'The new rule is chosen to suit the 35 trades you have just seen, so the result improves right away and proves nothing. Those trades can’t judge the new version either, so you have to redo four months of paper trading and small account testing.' },
        { id: 'giu', right: true, von: 0, text: 'Change nothing and carry on by the criteria you wrote', why: 'Over the same days, real trades are 0.2 points behind paper, inside the book’s 0.3 (p. 140), so the fills are fine. The rest of the drop shows up in both, which means it comes from these two months. With 35 trades you can’t tell bad luck from a broken algorithm yet, and that is what the stop threshold is for.' },
      ],
    },
    {
      id: 'x06-mua-hai-lan', bai: [39], tom: 'It restarts and buys again',
      text: 'Your system goes down for two minutes while it holds 1 contract, then restarts by itself. As soon as it is back, it buys 1 more. Its own records say it holds 1, but your broker says 2. Uptime for the month is still 99.6%. What do you do?',
      options: [
        { id: 'dong-bo', right: true, von: 0, text: 'Close one, and have the system ask the broker at every restart', why: 'The crash wiped its memory, so it thought it held nothing. The broker’s number is the real one. A small account is there so that bugs like this show up while an order is only 1 contract.' },
        { id: 'ke', von: -15, text: 'Ignore it. One extra contract is no big deal, and uptime is above 99%', why: 'At 80 contracts, the next crash leaves you with 80 too many, and a 1.9-point move against you costs over 15 million. Uptime tells you whether the system is running. It can’t tell you that it is running wrong.' },
        { id: 'bo-canh', von: -6, text: 'Remove the automatic restart and bring it back up by hand', why: 'If you start it by hand, it has forgotten just as much. The only difference is that nobody watches the position for even longer.' },
        { id: 'tu-can', von: -6, text: 'Leave it. The next sell order will even things out', why: 'The system thinks it has 1, so it sells 1 and believes it is out. The other contract isn’t in its records, so nobody cuts the loss if the price goes the wrong way.' },
      ],
    },
    {
      id: 'x06-len-von', bai: [39], tom: 'From 1 contract to 80',
      text: 'Your small account trades 1 contract per order and passes every check. The plan for real trading is 80 contracts per order, using [[lenhthitruong|market orders]]. When a signal comes, there are usually only about 10 contracts waiting at the best price. How do you scale up?',
      options: [
        { id: 'thang', von: -14, text: 'Go straight to 80, since every check has passed', why: 'Those checks were done with 1-contract orders, which always fill at the best price. In an order for 80, the other 70 have to fill at worse prices. At an extra 0.4 points each, that is 2.8 million VND per order, or 14 million after five orders.' },
        { id: 'nhan', von: -8, text: 'Go straight to 80, with the measured slippage multiplied as a buffer', why: 'Slippage doesn’t grow evenly with order size. It barely moves for the first 10 contracts, then jumps, depending on how deep the order book is, and you have never measured that. The first three orders cost you more than 8 million before you find out the buffer was too small.' },
        { id: 'tung-nac', right: true, von: 0, text: 'Go to 5, then 20, then 80, and measure 30 trades at each size', why: 'Some assumptions can only be tested with more capital (p. 139). Going up in steps shows you the extra cost while it is still small, and if one size is too far off, you go back to the one before.' },
        { id: 'cho-them', von: -9, text: 'Stay at 1 contract for three more months to be really sure', why: 'After three more months you know more about 1-contract orders and still nothing about 80. You spend 9 million on waiting, and the number you need is still missing.' },
      ],
    },
  ],
  khiThang: 'Your algorithm has made it to real trading, and you can rely on every number in your report. The three prettiest ones along the way were 14% out-of-sample, 13% from version six and 6 million after 12 sessions. None of those proved anything yet.',
};
