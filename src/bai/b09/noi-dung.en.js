import { mang, trong } from '../kiem.js';

const cauHinh = (x) => x && trong(x.cat, [0, 4, 10]) && trong(x.hd, [1, 2, 3]) && trong(x.dat, ['ngay', 'cho']) && typeof x.mo === 'boolean';
// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['gop', 'cat-lo', 'hoi', 'cho']),
  kiemVan: (p) => Object.keys(p).every((k) => ['phieu', 'lan', 'xem'].includes(k)) && (p.phieu === undefined || cauHinh(p.phieu)) && (p.lan === undefined || mang(p.lan, cauHinh, 30)) && (p.xem === undefined || trong(p.xem, [0, 20, 300])),
  tom: {
    y: 'A complete algorithm has six parts: entry point, take-profit point, stop-loss point, target market, position sizing and trading tactics. Without a stop-loss, even a high win rate can lose money.',
    choi: 'Keep running an algorithm that has just won 19 of 20 trades, then change its parts one by one and see if you can save it.',
  },
  cauHoi: [
    {
      id: 'b09-a-hay-b',
      text: 'Algorithm A wins 40% of its trades, makes 5 points on a win and loses 2 on a loss. Algorithm B wins 90%, makes 1 point on a win and loses 12 on a loss. Leaving fees aside, which one do you choose?',
      options: [
        { id: 'a', right: true, text: 'A, because it averages +0.8 points a trade', why: '0.4 × 5 − 0.6 × 2 = +0.8 points. For B it is 0.9 × 1 − 0.1 × 12 = −0.3 points. You can lose six trades in ten and still come out ahead, as long as each loss is small.' },
        { id: 'b', text: 'B, because at 90% wins you hardly ever lose', why: 'True, but each loss wipes out 12 wins. Winning often feels good, which is why people forget to ask what a loss costs.' },
        { id: 'nhau', text: 'Either one, since B’s many wins cover its big losses', why: 'You have to do the math to know if they do. In ten trades, B’s nine wins bring in 9 points and its one loss costs 12.' },
        { id: 'b-cat', text: 'B, once it has a 2-point stop-loss', why: 'With a 2-point stop, many trades that dip first and recover later get closed early, so the win rate won’t be 90% anymore. B becomes a different algorithm, and nobody has backtested that one.' },
      ],
    },
    {
      id: 'b09-hai-cai-mot-vi',
      text: 'Two algorithms share one account with 100 million VND and no margin loan. Each one puts 100% of the capital into every trade. This morning both signal a buy. What happens?',
      options: [
        { id: 'het-tien', right: true, text: 'The slower one’s order is rejected for lack of cash', why: 'The first one has spent the whole 100 million. From now on the results depend on which algorithm is a few seconds faster, which is nothing like backtesting each one alone. Give each its own share of the capital before you run them together.' },
        { id: 'chia-doi', text: 'Each one takes half, which is 50 million VND', why: 'Nobody wrote that rule. A computer only does what it was told, and both were told to use all the capital.' },
        { id: 'gap-doi', text: 'Both buy, so any gain or loss is doubled', why: 'That needs an account that can borrow. This one can’t, so there is no money for the second order.' },
        { id: 'cho', text: 'The slower one waits until the other has sold', why: 'An order without the cash to back it is rejected. It doesn’t queue up by itself. If you want it to wait, you have to write that rule.' },
      ],
    },
    {
      id: 'b09-thieu-o-nao',
      text: 'An algorithm is described like this: “When FPT closes above its 20-day average, buy with 25% of the capital. Sell at a gain of 8%. Use [[lenhlo|limit orders]].” What is missing?',
      options: [
        { id: 'cat-lo', right: true, text: 'A way out when the price goes the wrong way', why: 'What if you buy and the price never gains 8%? No rule covers that, so 25% of your capital could be stuck there indefinitely. The missing part is the stop-loss.' },
        { id: 'thi-truong', text: 'Which stock to trade, and on which market', why: 'It’s there: FPT. It is easy to skim past because it comes right at the start.' },
        { id: 'ty-trong', text: 'How much of the capital to use for each buy', why: 'It’s there: 25%. At that size, a 10% fall in FPT costs the whole account only 2.5%.' },
        { id: 'dat-lenh', text: 'What type of order to send', why: 'It’s there: limit orders. They protect the price you pay, but on some days you won’t get to buy.' },
      ],
    },
  ],
};
