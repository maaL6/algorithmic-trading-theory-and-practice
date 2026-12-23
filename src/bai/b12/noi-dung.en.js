import { banGhi, mang, nguyen, theo, trong } from '../kiem.js';

const LUAT = ['quan-tinh', 'hoi-quy', 'luoi'], KIEU = ['ngang', 'xuhuong', 'manh'], THIEU = ['nhanh', 'tin', 'nhieu'];
// The rest of the book’s list (pp. 36–38): each card describes the work, and the learner says what their desk is missing.
export const THE = [
  { id: 'quy', dung: 'tin', chu: 'Work out which stocks an ETF will soon be forced to buy, and buy them a few weeks earlier.', loi: 'This is ETF front-running (p. 37, lesson 19). You need the fund’s prospectus and the rules of the index to do it.' },
  { id: 'chenh', dung: 'nhanh', chu: 'The same thing costs 100 here and 101 there. Buy the cheap one and sell the expensive one in the same instant.', loi: 'This is arbitrage (p. 38, lesson 20). The gap only lasts until somebody closes it, and the fastest trader gets there first.' },
  { id: 'luot', dung: 'nhanh', chu: 'Get in and out within seconds, a hundred times a day, making a tiny profit each time.', loi: 'This is scalping (p. 37, lesson 18). The profit is so thin that a short delay or a slightly higher fee wipes it out.' },
  { id: 'cap', dung: 'nhieu', chu: 'Two stocks that usually move together have drifted apart. Buy the weak one, sell the strong one, and wait for the gap to close.', loi: 'This is pair trading, a simple form of market-neutral strategy (p. 36, lesson 13). The selling side means short selling a stock.' },
  { id: 'su-kien', dung: 'tin', chu: 'One company has just announced it will buy another. Judge whether the deal will go through, then buy.', loi: 'This is event-driven trading (p. 37, lesson 16). A price chart can’t tell you whether the shareholders will agree.' },
  { id: 'tao-lap', dung: 'nhanh', chu: 'Keep one buy order and one sell order just either side of the price all day, and earn the difference.', loi: 'This is market making (p. 37, lesson 17). When the price moves and you are slow to move your old order, somebody else trades against it.' },
  { id: 'beta', dung: 'tin', chu: 'Score every company on how cheap, profitable and indebted it is, then divide the money by score.', loi: 'This is smart beta (p. 38, lesson 22). It needs an automatic feed of financial data for every company in the market.' },
  { id: 'thong-ke', dung: 'nhieu', chu: 'Rank hundreds of stocks from cheap to expensive, buy the whole top group and sell the whole bottom group.', loi: 'This is statistical arbitrage (p. 36, lesson 13). The whole bottom group has to be sold short, and the book says outright that retail investors will find this strategy hard to access.' },
  { id: 'truy-vet', dung: 'tin', chu: 'Study every fill for traces of one very large buyer, then follow them.', loi: 'This is sniffing (p. 38, lesson 23). It needs transaction data in real time. With one price a day, you would see nothing.' },
];

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 12,
  kiemPhieu: (g) => trong(g, [...LUAT, 'chia']),
  kiemVan: theo({
    luat: (x) => trong(x, LUAT),
    doan: (x) => banGhi(x, (k) => trong(k, LUAT), (v) => banGhi(v, (k) => trong(k, KIEU), (d) => trong(d, ['lai', 'lo']))),
    da: (x) => mang(x, (l) => trong(l, LUAT), 3),
    vao: (x) => typeof x === 'boolean',
    bo: (x) => nguyen(x, 0, 199),
    giao: (x) => banGhi(x, (k) => trong(k, ['0', '1', '2']), (v) => trong(v, [...LUAT, 'ngoai'])),
    chay: (x) => typeof x === 'boolean',
    xep: (x) => banGhi(x, (k) => THE.some((t) => t.id === k), (v) => trong(v, THIEU)),
    cham: (x) => typeof x === 'boolean',
  }),
  tom: {
    y: 'Price momentum, mean reversion and grid all look at the price but bet on different things, so which one makes money depends on the kind of market. The other strategies in the book need speed, more data or short selling.',
    choi: 'Run three rules on three kinds of simulated market, guess which ones make money, then hand out capital when nobody tells you which kind of market you are in.',
  },
  cauHoi: [
    {
      id: 'b12-nam-dep',
      text: 'Someone offers you their [[quantinh|price momentum]] rule. It made 34% last year, the same year the index climbed almost without a break from 1,000 to 1,400 points. Which number should you ask for first?',
      options: [
        { id: 'di-ngang', right: true, text: 'How the rule did in a year when the index went sideways', why: 'Last year was exactly the kind of year this rule likes, so 34% says nothing about other kinds. In the simulation, price momentum lost money in all 200 sideways markets.' },
        { id: 'len-tiep', text: 'What it would make if the index rose another 400 points', why: 'That is still the kind of year that suits it. You would be giving them one more chance to show off, when what you need to know is when the rule loses.' },
        { id: 'ty-le', text: 'Its win rate last year', why: 'The win rate was measured on the very same market, so it changes with the kind of market just as the return does.' },
        { id: 'nhan-doi', text: 'What it would make with twice the capital', why: 'Twice the capital means twice the profit and twice the loss. The answer won’t tell you whether the rule makes money next year.' },
      ],
    },
    {
      id: 'b12-vao-ro',
      text: 'Stock M has just been picked to join the VN30 index. The [[etf|ETFs]] that track the index will have to buy M over the next two weeks. The price hasn’t moved yet, and you buy today. What are you counting on?',
      options: [
        { id: 'qua-da', text: 'M is trading below its true value, so the price will come back up', why: 'That is the logic of mean reversion, and it needs an estimate of value to compare against. You haven’t valued M at all.' },
        { id: 'da-tang', text: 'M has momentum, so it will keep going', why: 'That is the logic of price momentum. But M hasn’t moved yet, so there is no momentum to follow.' },
        { id: 'buoc-mua', right: true, text: 'Someone is forced to buy, and their schedule is public', why: 'This is ETF front-running. The funds pay you, because they have to buy on schedule even after the price has gone up. The risk is that plenty of other people can read the same schedule.' },
        { id: 'dau-vet', text: 'A big buyer is already building a position, and you can see it in the fills', why: 'That is sniffing, which relies on traces of orders already in progress. Nobody has bought yet here. You worked it out from the funds’ rules.' },
      ],
    },
    {
      id: 'b12-luat-thu-hai',
      text: 'Your desk runs a price momentum rule on VN30 futures with a 12-day [[lookback|lookback]]. You have another 100 million VND and want your bad years to hurt less. What is most worth adding?',
      options: [
        { id: 'nguoc', text: 'Mean reversion, also on VN30 futures, also with a 12-day lookback', why: 'The two rules read the same number and place opposite orders. At equal size they cancel out completely, and only the costs are real.' },
        { id: 'muoi-phien', text: 'A second momentum rule, with a 10-day lookback for variety', why: 'A 10-day and a 12-day SMA are almost the same line, so both rules enter, exit and lose together. In effect you are just trading bigger.' },
        { id: 'gap-doi', text: 'The same rule, trading twice the size', why: 'Then a bad year costs you twice as much, which is the opposite of what you want.' },
        { id: 'nguon-khac', right: true, text: 'A rule that picks stocks from financial statements', why: 'It earns its money from a completely different source, so its bad years overlap less with momentum’s. You will need more data, but in return you get a second source of profit.' },
      ],
    },
  ],
};
