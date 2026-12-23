import { mang, nguyen, theo, trong } from '../kiem.js';

const VN = [-0.2, 0, 0.3], GIOI = [0, 10, 30], VONG = [1, 2, 5];
const mot = (x) => typeof x === 'string' && /^(-0\.2|0|0\.3)\/(0|10|30)\/(1|2|5)$/.test(x);
const hop = theo({
  thu: (x) => mang(x, mot, 27), vn: (x) => trong(x, VN), gioi: (x) => trong(x, GIOI), vong: (x) => trong(x, VONG),
  chiu: (x) => x === true, V: (x) => nguyen(x, 60, 200), cao: (x) => nguyen(x, 60, 200), hoa: (x) => x === true, xong: (x) => x === true,
});

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 8,
  kiemPhieu: (g) => trong(g, ['khong', 'am', 'duong', 'gioi']),
  kiemVan: (p) => !Array.isArray(p) && hop(p) && Object.keys(p).length > 0,
  tom: {
    y: 'Trading VN30 futures with each other is a zero-sum game, and once taxes and fees are paid the group as a whole loses. Long-term investing in stocks can add up to a positive number, because the companies themselves earn more. Using an algorithm doesn’t change either fact.',
    choi: 'Try everything you can to make 100 desks trading with each other add up to a profit, then change a company’s value and see how its seven investors do.',
  },
  cauHoi: [
    {
      id: 'b50-tang-khong-tin',
      text: 'A [[cophieu|stock]] goes up 40% in two weeks. The company has announced nothing, and this quarter’s profit is the same as last quarter’s. You bought at the start, sold at the very top and made 40%. Where did that money come from?',
      options: [
        { id: 'nguoi-mua', right: true, text: 'From the people who bought after you', why: 'The company didn’t earn anything extra in those two weeks, so money only moved from one pocket to another. Whoever bought at the top now holds exactly what you held, at a price 40% higher. To break even, they need the company to really grow, or they need the next buyer.' },
        { id: 'cong-ty', text: 'From the company, since a higher price means it’s worth more', why: 'The price is just what people are willing to pay right now. The company’s profit hasn’t changed, and it gets nothing when existing shares change hands.' },
        { id: 'tu-sinh', text: 'From the market: when the price rises, everyone holding it gains', why: 'People who still hold it only have a profit on paper. To turn that into cash, somebody else has to put up the money, so the profit still comes out of a particular person’s pocket.' },
        { id: 'ban-khong', text: 'From short sellers who were forced to buy back', why: 'Where short selling is allowed, that can be part of the story. But nothing here says anyone was short, and even then the person paying you is whoever bought after you.' },
      ],
    },
    {
      id: 'b50-giam-vong',
      text: 'Your desk day-trades the VN30 contract, four [[vonggiaodich|round trips]] a day. When you measure it, the algorithm has no edge at all. The head of the desk suggests cutting down to one round trip a day. How does the year turn out?',
      options: [
        { id: 'bot-lo', right: true, text: 'Still a loss in the long run, with a quarter of the fees', why: 'With no edge, a round trip costs you the taxes and fees on average. Trading less means losing less, but it doesn’t make you money. For that, you need a reason why the person on the other side would be paying you.' },
        { id: 'hoa', text: 'You break even, because you’ve stopped overtrading', why: 'You only break even if there are no fees, or if you don’t trade at all. One round trip a day still means paying fees 250 times a year.' },
        { id: 'lai', text: 'You turn a profit, because you only keep the best trades', why: 'An algorithm with no edge can’t tell which trades are the best ones. Drop three quarters of them and what’s left is still random, there’s just less of it.' },
        { id: 'nhu-cu', text: 'No change, since the whole market still adds up to zero', why: 'That zero is for the whole market, before fees. Your own result depends on how many times you pay those fees.' },
      ],
    },
    {
      id: 'b50-chia-lenh',
      text: 'A pension fund buys stocks to hold for ten years. It uses an [[thucthi|execution algorithm]] to slice its orders, which saves 0.2% on every purchase. Is the fund playing a [[tongbang0|zero-sum game]]?',
      options: [
        { id: 'khong', right: true, text: 'No, most of its profit comes from ten years of business', why: 'Ten years is long enough for the companies to earn more, and whoever sells to the fund today doesn’t lose that part. Add everyone up and the total can be positive, although it can also turn negative if the companies do badly.' },
        { id: 'thuat-toan', text: 'Yes, because algorithms exist to take money from others', why: 'This one only helps the fund buy at a better price, and the book says execution algorithms aren’t part of the zero-sum game either (p. 192). To know which game you’re in, look at where the profit comes from.' },
        { id: 'co-nguoi-ban', text: 'Yes, because for every buyer there has to be a seller', why: 'Every trade has two sides. The seller needs cash now and the buyer wants to hold for ten years, so both can be happy with the deal.' },
        { id: 'hai-phan', text: 'Yes, because the 0.2% it saves is someone else’s loss', why: 'That may be true of this small piece. But next to ten years of company profits, 0.2% is far too little to decide the overall result.' },
      ],
    },
  ],
};
