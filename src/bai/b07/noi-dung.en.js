import { mang, nguyen, trong } from '../kiem.js';

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 7,
  kiemPhieu: (g) => trong(g, ['lai', 'lenh', 'ca-hai', 'bam']),
  kiemVan: (p) => (p.den === undefined || nguyen(p.den, 2, 9)) && (p.giao === undefined || mang(p.giao, (x) => x && trong(x.n, ['lai', 'lenh']) && typeof x.c === 'boolean', 7))
    && (p.luat === undefined || mang(p.luat, (x) => trong(x, ['dat', 'lon', 're', 'chot']), 4)) && Object.keys(p).every((k) => ['den', 'giao', 'luat'].includes(k)),
  tom: {
    y: 'Every investment has two stages: deciding what to buy or sell, then getting the order done. Algorithms split the same way, into profit-seeking algorithms and execution algorithms.',
    choi: 'Read eight emails sent to your desk, hand each job to the strategist or the execution trader, then find one rule that sorts all eight correctly.',
  },
  cauHoi: [
    {
      id: 'b07-vwap-khoe-lai',
      text: 'A fund advertises: “Our [[vwap|VWAP]] algorithm made 3% this year.” What do you ask first?',
      options: [
        { id: 'tach', right: true, text: 'How much of that 3% came from picking the right stocks?', why: 'VWAP takes a decision somebody already made and trades close to the day’s average price. The profit comes from choosing the stocks. You have to separate the two before you know where the 3% came from.' },
        { id: 'mua', text: 'Which stocks did VWAP pick, so I can buy them too?', why: 'VWAP doesn’t pick stocks. It splits an existing order across the busy and quiet hours of the day. The ad credits one algorithm with the result of the whole fund, so the mix-up is easy to make.' },
        { id: 'chay-them', text: 'Why not run more orders through it and make more?', why: 'More orders don’t turn execution into a source of profit. If the stock picks have no edge, extra orders only add fees.' },
        { id: 'vo-dung', text: 'If VWAP doesn’t make a profit, why use it?', why: 'On a large order, paying 1% too much costs you 1% of real capital. Saving that is worth money, even though VWAP earns nothing by itself.' },
      ],
    },
    {
      id: 'b07-von-nho',
      text: 'You have 50 million VND and a buy signal on a stock that costs 25,000 VND and trades 3 million shares a day. You only have time for one job this week. Which one?',
      options: [
        { id: 'tin-hieu', right: true, text: 'Check whether the buy signal really makes money', why: '50 million VND buys 2,000 shares, less than 0.1% of a day’s volume. An order that small hardly moves the price, so your result depends on the signal.' },
        { id: 'chia', text: 'Write code that splits the order into 20 parts', why: 'Each part would be 100 shares of a stock that trades 3 million a day. You would spend a week cutting a cost that is already close to zero.' },
        { id: 'chia-doi', text: 'Do half of each, since you need both', why: 'You will need both one day. With this much capital, half a week spent on execution changes almost nothing.' },
        { id: 'doi-ma', text: 'Look for a quieter stock where profit comes easier', why: 'In a thinly traded stock even a small order moves the price. You would be adding an execution problem while the signal is still untested.' },
      ],
    },
    {
      id: 'b07-sua-phan-nao',
      text: 'An algorithm buys when the price is at least 5% below its 20-day average and spreads each order evenly over 30 minutes. After a year it has lost 12%. Every time, it paid close to the average price of those 30 minutes. What do you fix first?',
      options: [
        { id: 'dieu-kien', right: true, text: 'The condition “buy at 5% below the average”', why: 'Execution did its job, since it kept paying close to the average price of its 30-minute window. The 12% was lost by buying at times when it shouldn’t have bought.' },
        { id: 'chia-lenh', text: 'The order splitting: use 10 minutes instead of 30', why: 'The price paid is already close to the average, so going faster changes a few tenths of a percent at most. That isn’t where the 12% went.' },
        { id: 'ca-hai', text: 'Both at once, because the whole algorithm is losing', why: 'Change both and you won’t know which one made the difference next time. The numbers already show that execution isn’t the problem.' },
        { id: 'khong-sua', text: 'Nothing yet. Trade bigger to win the money back', why: 'Bigger orders lose more, and they start to move the price as well. When the buying condition is wrong, no amount of skillful execution can save it.' },
      ],
    },
  ],
};
