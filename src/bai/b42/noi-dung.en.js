import { mang, theo, trong } from '../kiem.js';

const CACH = ['ngay', 'cho', 'thieu', 'du'], NGAY = ['len', 'xuong'], TH = ['khong', 'nhich', 'chay'];
const O = NGAY.flatMap((n) => CACH.map((c) => `${c}-${n}`));
const hop = theo({
  nghi: (x) => trong(x, ['delay', 'trading', 'opportunity', 'fee']), cach: (x) => trong(x, CACH), ngay: (x) => trong(x, NGAY),
  xem: (x) => mang(x, (k) => trong(k, O), 8), th: (x) => trong(x, TH), xemTh: (x) => mang(x, (k) => trong(k, TH), 3),
});

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, CACH),
  kiemVan: (p) => !Array.isArray(p) && Object.keys(p).length > 0 && hop(p),
  tom: {
    y: 'Implementation shortfall is the profit you lose between theory and your real account. Split it into delay cost, transaction cost, opportunity cost and fees, and you can see what to fix first.',
    choi: 'Buy 10,000 VIC shares in four different ways, see how much each cost takes, then run all four over 2,000 days.',
  },
  thuatNgu: {
    laigiay: ['Paper profit', 'What you would make in theory if you got every share right away, at the price you saw when you decided, and paid no fees. You compare it with your actual profit.'],
    hpcham: ['Delay cost', 'Money lost because the price moved between your decision and the moment your order went out.'],
    hpgd: ['Transaction cost', 'Money lost because the order filled at worse prices than the one at the moment you sent it. This is separate from the fees you pay your broker.'],
    hpcohoi: ['Opportunity cost', 'The profit you missed on the shares you wanted but never got.'],
  },
  cauHoi: [
    {
      id: 'b42-sua-gi',
      text: 'A system always bids exactly the price it saw when it decided to buy, and never pays more. Over the last 200 orders, delay cost is 0 VND, transaction cost is 0, fees are 40 million and opportunity cost is 180 million. What do you fix first?',
      options: [
        { id: 'tra-them', right: true, text: 'Let it pay a little more, so that more orders fill', why: 'Most of the money is lost on shares you never got. If you agree to pay a little more, transaction cost goes up and opportunity cost comes down. Measure again afterwards to check that the total really fell.' },
        { id: 'mang', text: 'Rent a faster connection so that orders go out sooner', why: 'A faster connection only reduces delay cost, and yours is already zero. The order would arrive sooner and then wait at the same price.' },
        { id: 'phi', text: 'Move to a broker that charges lower fees', why: 'It would help, but by 40 million VND at most. The 180 million is still there.' },
        { id: 'khong', text: 'Nothing. That 180 million was never real money', why: 'It’s profit that your backtest counted and your account never received. Ignore it, and you won’t understand why real results are worse than the backtest.' },
      ],
    },
    {
      id: 'b42-co-hoi-am',
      text: 'You want to buy 5,000 shares at 40,000 VND, but only 3,000 get filled, all at exactly 40,000. By the end of the session the price is 39,000. What is the [[hpcohoi|opportunity cost]]?',
      options: [
        { id: 'am-hai', right: true, text: '−2 million VND, so you avoided losing 2 million', why: '(5,000 − 3,000) × (39,000 − 40,000) = −2 million. You came up short on a day when the price fell, so you avoided part of the loss. This time it was luck.' },
        { id: 'hai', text: '2 million VND, because you are 2,000 shares short', why: 'The size is right, but the sign is wrong. The shares you didn’t get went down in price, so not having them saved you money.' },
        { id: 'khong', text: '0 VND, because the fills were at the right price', why: 'Filling at the right price makes the transaction cost zero. Opportunity cost is about the 2,000 shares you didn’t get, and their price has changed.' },
        { id: 'am-nam', text: '−5 million VND, counting all 5,000 shares', why: 'Only the shares you didn’t get count here. The 3,000 you did buy are a real loss in your account.' },
      ],
    },
    {
      id: 'b42-ban-ra',
      text: 'This time the system has to sell 2,000 shares. It decides at a price of 50,000 VND, sends the order when the price is 49,800, and sells everything at an average of 49,700. Fees and taxes are 125 VND per share. Which part costs the most?',
      options: [
        { id: 'cham', right: true, text: 'Delay cost, 400,000 VND', why: '2,000 × (50,000 − 49,800) = 400,000. Transaction cost is 2,000 × 100 = 200,000, and fees and taxes are 250,000. When you are selling, you lose money if the price falls before your order goes out.' },
        { id: 'gd', text: 'Transaction cost, 600,000 VND', why: 'The 600,000 runs from the decision price all the way to the fill price, so it includes both parts. Of that, 400,000 was lost before the order went out, and only 200,000 comes from the fills.' },
        { id: 'phi', text: 'Fees and taxes, 250,000 VND', why: 'Fees are easy to notice because they are on your statement. Nobody reports delay cost to you. You have to compare the price when you decided with the price when you sent the order.' },
        { id: 'khong', text: 'None. A falling price is good when you sell', why: 'It’s only good if you sell before the price falls. Here it fell first, so you got less money than when you decided.' },
      ],
    },
  ],
};
