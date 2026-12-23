import { banGhi, mang, nguyen, theo, trong } from '../kiem.js';
import { MAY, NHOM } from './mo-phong.js';

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 8,
  kiemPhieu: (g) => nguyen(g, 0, 7),
  kiemVan: theo({
    xep: (x) => banGhi(x, (k) => MAY.some((m) => m.id === k), (v) => trong(v, NHOM.map((n) => n.id))),
    vang: (x) => typeof x === 'boolean',
    duyet: (x) => mang(x, (y) => typeof y === 'boolean', 8),
  }),
  tom: {
    y: 'A lot of software sold as algorithmic trading is only semi-automated. The computer handles speed and accuracy, and a person still makes the decisions. The simplest kind, the stock screener, is often mistaken for the real thing.',
    choi: 'Sort seven products by who decides and who places the order, leave them alone for two hours, then approve or skip eight trade proposals yourself.',
  },
  thuatNgu: { boloc: ['Stock screener', 'You give it criteria, say three quarters of rising profit in a row, and it lists the stocks that pass. It never trades. The book calls it a stock filter.'] },
  cauHoi: [
    {
      id: 'b05-email-10-ma',
      text: 'Every evening your software scans 1,600 tickers and emails you the 10 best-looking ones. You want to turn it into a system that really trades by itself. What do you add first?',
      options: [
        { id: 'quet-nhanh', text: 'Scan every minute instead of once an evening', why: 'You get a fresh list every minute, and each time you still have to decide for yourself. It’s faster, but not a single order has been placed.' },
        { id: 'loc-chat', text: 'Tighten the criteria until one best stock is left each evening', why: 'Even with one name on the list, you don’t know how much to buy, at what price, or when to sell. That is what the software is missing.' },
        { id: 'quy-tac', right: true, text: 'Rules for buying, selling and size, then a way to send orders', why: 'A screener stops at giving you information (p. 13). To run on its own, the system has to know when to get in, when to get out and how much to buy, and it has to be able to send the order.' },
        { id: 'nhan-tin', text: 'Send a text message instead of an email, so you see it sooner', why: 'You see it sooner, and you still make the decision and place the order. The split between you and the computer hasn’t changed.' },
      ],
    },
    {
      id: 'b05-van-giua-chung',
      text: 'Your team planned eight weeks of [[trengiay|paper trading]] and is now in week five. This week lost money, so someone wants to tighten the [[catlo|stop-loss]] from 3 points to 2 and carry on until the eight weeks are up. What do you say?',
      options: [
        { id: 'dem-lai', right: true, text: 'Go ahead, but the eight weeks start again from zero', why: 'The weeks so far belong to the 3-point version and the rest to the 2-point version. Put them together and neither one has the eight weeks you wanted to judge it on.' },
        { id: 'hop-le', text: 'Fine. The book describes systems whose parameters can be changed while they run', why: 'Those are for live operation, with an expert watching. While you are measuring, every change means you are now measuring a different algorithm.' },
        { id: 'mot-lan', text: 'Fine, as long as it’s one change and we write it down', why: 'Writing it down is a good habit. But a single change already cuts your eight weeks into two short pieces from two different algorithms.' },
        { id: 'khong-bao-gio', text: 'No. Once parameters are chosen, they never change', why: 'An algorithm that weakens does need fixing. You just have to measure again from the start after you fix it.' },
      ],
    },
    {
      id: 'b05-cap-bam-tay',
      text: 'Whenever VN30 futures cost more than the basket of VN30 stocks, you buy the basket and sell the futures, for a profit of 1 point after fees. You do it by hand, so the second order goes out 40 seconds after the first, and you lose money for the month. What do you fix first?',
      options: [
        { id: 'cho-lech', text: 'Only trade when the gap is twice as wide, to have a cushion', why: 'You get far fewer chances, and the 40 seconds are still there. During that time you hold only one side, and whether you gain or lose is up to the market.' },
        { id: 'loc-them', text: 'Use a stock screener to find more pairs that are out of line', why: 'Every extra pair is another 40 seconds with one side open. If the method loses money, doing more of it loses more.' },
        { id: 'ca-hai', right: true, text: 'Have the system send both orders at the same moment', why: 'The 1-point profit exists only if both orders fill almost together. In 40 seconds the price can move more than a point, and the gap has usually closed. That’s why the book says trades with two sides, such as pair trading, are hard to do without an automated system (p. 14).' },
        { id: 'kho-truoc', text: 'Place the hard-to-fill order first and the easy one second', why: 'It beats doing it the other way around, but you are still exposed for tens of seconds. A 1-point profit can’t survive that.' },
      ],
    },
  ],
};
