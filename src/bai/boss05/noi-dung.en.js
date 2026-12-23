// Ids, capital changes and the right answers must match noi-dung.js: both versions share one saved progress.
// Every round is also a review question, so "text" has to make sense without the table next to it.
export default {
  ten: 'The last week of tuning',
  phut: 9,
  moDau: [
    'Your desk’s algorithm made money in its very first backtest. You have 100 million VND to tune it, test it, and decide whether it gets to trade for real.',
    'Everyone on the team has a beautiful number to show you. Your job is to work out which of them will still hold when new prices arrive.',
  ],
  von: { dau: 100, dat: 80, donVi: 'million VND' },
  vong: [
    {
      id: 'x05-thuoc', bai: [34], tom: 'Changing the objective function after seeing the results',
      text: 'Last week the team agreed on its [[hammuctieu|objective function]]: profit divided by [[mdd|maximum drawdown]]. Now the results are in for three pairs of [[thamso|parameters]]. Pair A made 64% with a 20% drawdown, pair B made 48% with 12%, and pair C made 30% with 6%. The team would now rather rank them by profit, “because it’s easier to understand.” The desk is about to give 50 million VND to one pair. Which one?',
      options: [
        { id: 'a', von: -10, text: 'Pair A. It made the most and everyone understands why', why: 'If you may change the yardstick once the scores are in, any pair can come out on top. When that maximum drawdown happens again, pair A takes 20% of your 50 million, which is 10 million.' },
        { id: 'b', von: -6, text: 'Pair B. It sits in the middle, so both camps can live with it', why: 'Being in the middle isn’t a criterion. Pair B scores 48 ÷ 12 = 4, less than C, and when its drawdown repeats you lose 6 million.' },
        { id: 'c', right: true, von: -3, text: 'Pair C, by the objective function you agreed on', why: 'C scores 30 ÷ 6 = 5, B scores 4 and A scores 3.2. An objective function only protects you from picking what you like if you fix it before you see the numbers. When C’s drawdown repeats, it costs 3 million.' },
        { id: 'them', von: -7, text: 'Compute a few more metrics and take the pair that wins most of them', why: 'Every new metric starts another argument, and you settled this last week. The team ends up compromising on pair B: 6 million when the drawdown repeats, plus 1 million in wages.' },
      ],
    },
    {
      id: 'x05-muoi-nghin', bai: [34], tom: 'Four parameters, ten thousand sets',
      text: 'The algorithm has 4 parameters with 10 values each. One backtest over three years of prices costs 1,500 VND in rented computing time. You have already varied the parameters one at a time. The first two move profit anywhere from 4% to 30%. The last two change it by less than 1%. You have 180,000 VND of computing money left, and one night. What next?',
      options: [
        { id: 'luoi', von: -15, text: 'Ask for more money and grid search every set, to be safe', why: 'Every set means 10 × 10 × 10 × 10 = 10,000 runs, or 15 million VND, and most of it goes into two parameters that barely matter. On top of that, the more sets you try, the more likely the best one is just lucky.' },
        { id: 'uu-tien', right: true, von: 0, text: 'Try all 100 pairs of the first two and leave the last two alone', why: '10 × 10 = 100 runs cost 150,000 VND, which fits what you have left. You are spending it on the parameters that matter most, as a priority parameter search does (p. 117). You might miss a set where the last two only help when they change together with the first two, but you know that going in.' },
        { id: 'ba-thang', von: -8, text: 'Try those 100 pairs, but only on the last three months to save money', why: 'It is twelve times cheaper, but three months usually hold a single market regime. The pair you find fits those months and breaks in the next regime, and the desk loses 8 million before anyone stops it.' },
      ],
    },
    {
      id: 'x05-so-luat', bai: [35], tom: 'How many rules to stop at',
      text: 'You have four versions of an algorithm. Their [[sharpe|Sharpe ratios]] on the training set and the validation set are: 2 rules, 0.9 and 0.8; 4 rules, 1.3 and 1.2; 7 rules, 1.7 and 0.7; 10 rules, 2.1 and 0.1. At your desk’s order size, every 0.1 of Sharpe is worth 1 million VND a year. Which version do you keep?',
      options: [
        { id: 'muoi', von: -11, text: 'The 10-rule version, with the best training score', why: 'The training score almost always rises as you add rules, so it never tells you when to stop. On prices nobody tuned on, this version is 1.1 behind the 4-rule one. That costs 11 million a year.' },
        { id: 'bay', von: -5, text: 'The 7-rule version. Its two scores add up to nearly the same as the 4-rule one, and it trains better', why: 'Adding 1.7 to 0.7 lets the number you polished cover up the number you can trust. On the validation set alone, this version is 0.5 behind the 4-rule one, or 5 million.' },
        { id: 'bon', right: true, von: 0, text: 'The 4-rule version, which does well on both sets', why: 'Going from 2 rules to 4 lifts both scores. After that the training score keeps climbing while the validation score falls, a sign that the new rules are only memorizing noise (pp. 123–124).' },
        { id: 'hai', von: -4, text: 'The 2-rule version, because fewer rules are always safer', why: 'This one is underfitted. The next two rules raise both scores, so leaving them out gives up 0.4, or about 4 million a year.' },
      ],
    },
    {
      id: 'x05-nam-cap', bai: [34, 35], tom: 'One pair of parameters per weekday',
      text: 'With one pair of parameters for the whole week, the algorithm makes 27% in-sample. A colleague tunes a separate pair for each weekday, Monday to Friday, and gets the in-sample profit up to 41%. Which version do you test out-of-sample?',
      options: [
        { id: 'nam', von: -12, text: 'The five pairs. 41% is a lot better than 27%', why: 'Five pairs are five chances to pick the prettiest number, each time from only a fifth of the data. In-sample it is bound to look better. Out-of-sample it often falls apart: across this site’s 600 simulated markets, it kept less than half its yearly return 60% of the time.' },
        { id: 'nam-phang', von: -8, text: 'Five pairs, each taken from the middle of a stable area to be safe', why: 'A stable area is a little better than a sharp peak, but you are still choosing five times instead of once. Across 600 simulated markets this failed 51% of the time. A single pair failed 32% to 38% of the time.' },
        { id: 'mot', right: true, von: 0, text: 'The single pair. Nobody can say how the weekdays differ', why: 'Across this site’s 600 simulated markets, a single pair failed the out-of-sample step 32% to 38% of the time, and five pairs failed 60%. One pair can still fail, just far less often.' },
        { id: 'muoi', von: -15, text: 'Split further into calm and volatile markets, for ten pairs and a tighter fit', why: 'The tighter you fit the past, the more of its noise you memorize. In this site’s simulations, ten pairs failed 76% of the time.' },
      ],
    },
    {
      id: 'x05-ly-do', bai: [35], tom: 'The reason for the profit just disappeared',
      text: 'One of your rules buys at 14:20. Just before then, brokers used to sell off the shares of clients who hadn’t met a [[callmargin|margin call]], and that pushed prices down. Last week the brokers moved this forced selling to the morning. Your rule isn’t losing yet. It has just broken even for five sessions in a row. What do you do?',
      options: [
        { id: 'giu', von: -9, text: 'Let it run. It isn’t losing, so there is nothing to fix', why: 'Nobody is being forced to sell at 14:20 anymore, so you are buying for no reason at all. Fees eat into the capital, and three months cost you about 9 million.' },
        { id: 'do-gio', von: -7, text: 'Go through the other hours and find one that makes money', why: 'Go through every hour of past prices and one of them is sure to look good. This time there isn’t even a reason behind it.' },
        { id: 'dung', right: true, von: -2, text: 'Stop the rule, then check whether the same thing now happens in the morning', why: 'Once you’ve written down why a rule makes money, you can tell when that reason is gone, well before your account does (p. 123). The morning idea is a new hypothesis and needs testing from scratch. Stopping costs 2 million, the wages that went into the old rule.' },
      ],
    },
    {
      id: 'x05-mo-lai', bai: [36], tom: 'Failed out-of-sample, asks for another go',
      text: 'An algorithm makes 27% in-sample but only 1% out-of-sample. A colleague changes two parameters and reruns it on the very same out-of-sample data. This time it makes 19%, and your colleague asks for money. What do you decide?',
      options: [
        { id: 'rot', von: -14, text: 'Put in 70 million. 19% out-of-sample is a pass', why: 'Those two parameters were chosen because they make that exact period look good. The period is in-sample now, and the 19% is an exam score from someone who had seen the answers. With real money it loses 20%, or 14 million.' },
        { id: 'gop', von: -9, text: 'Merge both periods into in-sample data, retune, then put money in', why: 'Merging gives you more data to tune on and nothing left to test on. Putting money in now means skipping the out-of-sample test altogether.' },
        { id: 'giay', right: true, von: -2, text: 'Ignore the 19% and paper trade the new version for three months', why: 'Only prices that haven’t happened yet can judge the new version fairly (p. 129). Three months of computing costs 2 million. If paper trading goes well, it moves to a small account, still not to the full amount.' },
        { id: 'chay-lai', von: -5, text: 'Rerun the out-of-sample data a few more times to double-check the 19%', why: 'A rerun gives the same number again. Worse, somebody tweaks one more parameter each time. The desk pays for more computing time, and the data is just as used as before.' },
      ],
    },
    {
      id: 'x05-nguong', bai: [36], tom: 'Month four, past the stop threshold you set',
      text: 'You set the rule in advance: stop when the drawdown goes past 1.5 times the in-sample [[mdd|maximum drawdown]], which is 1.5 × 8% = 12%. The account started at 60 million VND, reached 64 million at the end of month 2, and is now down to 55.5 million. The algorithm passed the out-of-sample test, paper trading and the small account. What do you do?',
      options: [
        { id: 'dung', right: true, von: 0, text: 'Stop and review it. The drawdown is already 13.3%', why: 'Drawdown is measured from the peak: (64 − 55.5) ÷ 64 = 13.3%, which is past 12%. Stopping doesn’t mean the algorithm is broken. It means you want to know the reason before you leave more money in it.' },
        { id: 'von-goc', von: -3, text: 'Keep going. It is only down 7.5%, so the threshold isn’t hit', why: 'That 7.5% compares with the 60 million you started with. The 8% in-sample drawdown was measured from a peak, so here you have to compare with the 64 million peak. Measured your way, you wouldn’t stop until 52.8 million, nearly 3 million lower.' },
        { id: 'nang', von: -11, text: 'Raise the threshold to 2 times, since it passed every test', why: 'Those tests only tell you about the past. The reason it made money can still disappear afterwards (p. 130). And if you raise the threshold once, you will raise it again. By the time you do stop, the desk has lost another 11 million.' },
        { id: 'gap-doi', von: -15, text: 'Double the order size to win the money back faster', why: 'If the algorithm is broken, twice the size is twice the loss. You don’t know yet why it is losing, and you have already put more money in.' },
      ],
    },
  ],
  khiThang: 'Your desk still has its capital because you rarely put money on the prettiest number. From the next chapter on, the algorithm has to live with [[truotgia|slippage]], orders that only partly fill, and real money.',
};
