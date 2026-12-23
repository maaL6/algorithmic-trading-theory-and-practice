import { mang, theo, trong } from '../kiem.js';

const muc = (x) => Number.isInteger(x) && x >= 1 && x <= 20; // distance in ticks of 0.1 points
const tran = (x) => trong(x, [999, 10, 3]);

// Question and option ids must match noi-dung.js: saved progress and the review schedule look them up by id.
export default {
  phut: 8,
  kiemPhieu: (g) => trong(g, ['sat', 'vua', 'xa', 'ratxa']),
  kiemVan: theo({ em: (x) => mang(x, muc, 20) && x.length > 0, giu: muc, chieu: (x) => mang(x, tran, 3) }),
  tom: {
    y: 'Market making means keeping a buy order and a sell order on either side of the mid price to earn the spread. It only pays when the spread is bigger than your costs and both sides get filled. If only one side fills, you end up holding more and more contracts on the wrong side of the market.',
    choi: 'Try several order distances in a quiet session and settle on one, then limit how many contracts you can hold in a session with four times as many buyers as sellers.',
  },
  thuatNgu: {
    giagiua: ['Mid price', 'The price halfway between the best bid and the best ask. With a bid of 1,699.9 and an ask of 1,700.1, the mid price is 1,700.'],
  },
  cauHoi: [
    {
      id: 'b17-ho-hep',
      text: 'The best [[giacho|bid and ask]] are 1,703.0 and 1,703.3. A round trip costs 0.43 points in fees. Your bot places its orders at exactly those two prices and completes 80 round trips in a day. How does the day end?',
      options: [
        { id: 'lo', right: true, text: 'Down about 1 million VND', why: 'Each round trip earns 0.3 points and pays 0.43 in fees, so it loses 0.13. Over 80 round trips that’s a loss of 10.4 points, or about 1.04 million VND.' },
        { id: 'lai', text: 'Up about 2.4 million VND', why: 'That’s 80 × 0.3 = 24 points, the spread before fees. The fees on 80 round trips come to 34.4 points, more than the spread brought in.' },
        { id: 'hoa', text: 'Close to break-even, because both sides got filled', why: 'When both sides fill, you aren’t left holding any contracts. But a spread of 0.3 points is still smaller than 0.43 points in fees.' },
        { id: 'them', text: 'Slightly down. It takes about 200 round trips to cover the fees', why: 'You pay the fee on every round trip, not once a day. If each one loses money, 200 of them lose more than 80 do.' },
      ],
    },
    {
      id: 'b17-tien-mat',
      text: 'You move the same bot to a [[cophieu|stock]] on [[sangiaodich|HOSE]]. Your account holds only cash. At 9:15 your waiting buy order is filled for 1,000 shares. When can you sell them?',
      options: [
        { id: 'kho', right: true, text: 'Only once the shares reach your account, and if the price drops before then, the loss is yours', why: 'Shares bought today can’t be sold until the afternoon of the second trading day after that. To have orders on both sides from the start of the day, you need to own some of the stock already (p. 53).' },
        { id: 'ngay', text: 'A few minutes later, the same as with VN30 futures', why: 'You can open and close VN30 futures on the same day. Shares have to arrive in your account first, so even if the bot sends a sell order, you have nothing to deliver.' },
        { id: 'nhanh', text: 'Right away, if your connection to the broker is fast enough', why: 'Speed gets you a better place in the queue. It doesn’t make the shares arrive in your account any sooner.' },
        { id: 'huy', text: 'You don’t need to. Cancel the order and it’s as if you never bought', why: 'You can only cancel an order that hasn’t been filled. Once it has, the 1,000 shares are yours, and so is the risk that the price falls.' },
      ],
    },
    {
      id: 'b17-doi-lai',
      text: 'Four groups all say they’re market makers in the same stock. Which one is telling the truth?',
      options: [
        { id: 'hai-dau', right: true, text: 'All day long they offer to buy 10,000 shares at 24,950 and sell 10,000 at 25,050 to anyone who wants them', why: 'They’re always there on both sides so that others can trade, and they earn the 100 VND difference on each share. That adds liquidity to the stock.' },
        { id: 'vong-tron', text: 'Three accounts that know each other trade back and forth all morning, so that anyone looking at the price board thinks the stock is busy again', why: 'That is artificial supply and demand. The volume looks high, but they are only trading with each other to lure other people in. The book calls people who do this manipulators (p. 52).' },
        { id: 'tin', text: 'They buy quietly for two weeks, then get chat groups to post that a big contract is coming', why: 'Their profit comes from a false rumor that moves the price, not from the gap between the buying and selling prices. That is market manipulation.' },
        { id: 'dat-huy', text: 'They place a huge buy order to nudge the price up, then cancel it before it fills', why: 'Market makers also cancel and replace orders all the time, so at a glance it looks similar. The difference is that a market maker’s orders are real, and they are happy to have them filled.' },
      ],
    },
  ],
};
