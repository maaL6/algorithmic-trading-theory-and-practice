import { mang, nguyen, theo, trong } from '../kiem.js';

// Question and option ids must match noi-dung.js: saved progress and the review schedule look them up by id.
export default {
  phut: 11,
  kiemPhieu: (g) => trong(g, ['85', '95', '100']),
  kiemVan: theo({
    buoc: (x) => nguyen(x, 0, 2),
    som: (x) => typeof x === 'boolean',
    ban: (x) => nguyen(x, 77000, 105000) && x % 500 === 0,
    chon: (x) => mang(x, (c) => trong(c, ['them', 'giu', 'cat']), 6),
    doan: (x) => trong(x, ['nhieu', 'it', 'khong']),
  }),
  tom: {
    y: 'Mean reversion means buying when the price falls far below what the company is worth, and selling when it comes back. The hard part is estimating that worth, and noticing when it has really dropped, because then every further fall just looks cheaper to the rule.',
    choi: 'Place a sell order on FPT and see where the 2022 price takes it, decide whether to buy more or cut the loss on six companies, then find out if a stop-loss can save an algorithm that doesn’t read the news.',
  },
  cauHoi: [
    {
      id: 'b15-mat-khach',
      text: 'Stock Y falls from 50,000 to 30,000 after the company loses a customer that made up half its revenue. You’re running a [[hoiquy|mean-reversion]] rule. What should you do first?',
      options: [
        { id: 'mua', text: 'Buy, because it’s 40% cheaper', why: 'It’s 40% cheaper than it was when the company still had that customer. The old price was for a company that no longer exists in that form.' },
        { id: 'chia', text: 'Buy half now and the rest if it falls further', why: 'Splitting the order lowers your average buying price, but you still don’t know what Y is worth now.' },
        { id: 'dinh-gia', right: true, text: 'Estimate Y’s value again, then compare it with the price', why: 'Mean reversion needs two numbers, the price and the value. This news makes the second one wrong, so work it out again before you call the stock cheap or expensive.' },
        { id: 'cho', text: 'Wait for the price to turn up, then buy on the way up', why: 'That’s a price momentum rule. You could use one, but it won’t tell you what Y is worth.' },
      ],
    },
    {
      id: 'b15-sai-so',
      text: 'You estimate that stock K is worth 40,000 VND, and you know you could be off by 15% either way. The price is 37,000. Should you buy yet?',
      options: [
        { id: 'mua', text: 'Yes, because 37,000 is still below 40,000', why: 'You know you could be off by 15%, and the price is only 7.5% lower than your estimate. That’s well within your own margin of error.' },
        { id: 'chua', right: true, text: 'Not yet, because K may only be worth 34,000', why: '40,000 minus 15% is 34,000. Once the price is below that, you haven’t overpaid even if your estimate is as wrong as it can be. That gap is the margin of safety.' },
        { id: 'vo-nghia', text: 'Forget it, since an estimate that can be 15% off is useless', why: 'Every estimate has some error. Knowing how big it is tells you how cheap the price has to get.' },
        { id: 'ban', text: 'Sell, because the price is about to fall to 34,000', why: '34,000 is the least you think K could be worth. It isn’t a forecast that the price will go there.' },
      ],
    },
    {
      id: 'b15-hai-nguoi',
      text: 'On 14 April in Figure 04, the price is around 93,000. Trader A, who runs price momentum, has just placed a buy order. Trader B, who thinks FPT is worth 85,000, has just placed a sell order. The two orders fill against each other. Who is wrong?',
      options: [
        { id: 'a', text: 'A is, because the price later fell to 76,000', why: 'You know what happened next, but A didn’t. One losing trade isn’t enough to throw out a rule.' },
        { id: 'b', text: 'B is, because the price was still rising fast that day', why: 'B sold because the price was above B’s own estimate. A rising price doesn’t tell you whether that estimate was right.' },
        { id: 'mot', text: 'One of them must have placed the wrong order', why: 'Every buyer needs a seller. The two are working from different hypotheses, and in the long run both of them can make money.' },
        { id: 'chua', right: true, text: 'You can’t tell from a single trade', why: 'A is betting that the rise will continue, and B is betting that the price will come back to normal. You’d have to backtest each rule over many trades to know which one makes money, and in what kind of market.' },
      ],
    },
  ],
};
