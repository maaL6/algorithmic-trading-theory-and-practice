import { mang, nguyen, theo, trong } from '../kiem.js';

const MA_GHEP = (x) => typeof x === 'string' && /^[sp-]{4}$/.test(x);

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 8,
  kiemPhieu: (g) => trong(g, ['khong', 'muoi', 'bon', 'tam']),
  kiemVan: theo({ phien: (x) => nguyen(x, 0, 99), tram: (x) => typeof x === 'boolean', p: (x) => nguyen(x, 80, 100), cach: (x) => trong(x, ['tin', 'doc']), thuDoc: (x) => typeof x === 'boolean', ghep: MA_GHEP, nop: (x) => mang(x, MA_GHEP, 40) }),
  tom: {
    y: 'Ready-made software like AmiBroker lets you test an idea in a few hours, but it can’t tell what your account holds. Building your own system in Python gives you full control and takes a lot more work.',
    choi: 'Run an AmiBroker system for 100 sessions and count how many end out of sync with the account. Then decide which modules to buy and which to write yourself, with six weeks to go live.',
  },
  thuatNgu: {
    phanmemsan: ['Third-party software', 'A tool another company has already built, such as AmiBroker, MetaTrader or TradingView. You install it and use it instead of writing your own.'],
    afl: ['AFL', 'AmiBroker Formula Language, AmiBroker’s own programming language. You use it to write signal formulas and trading rules.'],
  },
  cauHoi: [
    {
      id: 'b53-tam-quy',
      text: 'You have a new idea: every quarter, buy 20 companies whose profit has grown for 8 quarters in a row, according to their [[baocaotaichinh|financial statements]]. You want to backtest it over the past 10 years. What do you use?',
      options: [
        { id: 'python', right: true, text: 'Python, with a local database of financial statements', why: 'The rule runs entirely on company results, and ready-made software doesn’t carry full financial reports for Vietnamese companies (p. 202). More than a thousand companies times 40 quarters needs a database. Nobody types that in by hand.' },
        { id: 'ami', text: 'AmiBroker, because it backtests the fastest', why: 'It is fast on price and volume. It doesn’t come with Vietnamese financial statements, so you’d have to collect them and load them in yourself. Once you’ve collected them, you may as well use Python.' },
        { id: 'tay', text: 'Nothing. One pick per quarter can be done by hand', why: 'You can pick next quarter’s stocks by hand. To find out whether the rule deserves any trust, you’d have to repeat that pick for 40 past quarters, each time from more than a thousand companies.' },
        { id: 'chi-bao', text: 'TradingView, with a price indicator standing in for profit', why: 'That changes the idea to suit the tool. The result would tell you about that indicator and nothing about companies with 8 quarters of growing profit.' },
      ],
    },
    {
      id: 'b53-hai-thuat-toan',
      text: 'Algorithms A and B trade the same contract in the same account. A is [[vithemua|long]] 2 and B is [[vitheban|short]] 1, so the account shows long 1. Before every order, A reads the account, sees 1, decides it is one contract below its target and buys another. How do you fix this?',
      options: [
        { id: 'so-rieng', right: true, text: 'Tag each algorithm’s orders with its own ID and check that the totals match the account', why: 'The account only knows the combined number. You need a separate record for A and for B, built from their tagged fills, and the two records must add up to what the account shows.' },
        { id: 'thoi-doc', text: 'Stop A from reading the account and let it trust its own record', why: 'That brings the old problem back. One unfilled order is enough to make A’s record wrong, and nobody notices.' },
        { id: 'chia-doi', text: 'Have A double the number in the account to get its own position', why: 'Today A is long 2 and B is short 1. Tomorrow could look completely different. There is no fixed ratio between the combined number and A’s share of it.' },
        { id: 'lan-luot', text: 'Have A read the account twice in a row before it buys', why: 'However many times you read it, it’s still the combined number for both algorithms. The number is correct, but it doesn’t tell you what A holds.' },
      ],
    },
    {
      id: 'b53-mot-tuan-mot-lan',
      text: 'You have a rule that only uses closing prices and gives about one [[tinhieu|signal]] a week. You place the orders yourself during the day, and that’s working fine. Should you spend two months writing a Python system for it?',
      options: [
        { id: 'san', right: true, text: 'Not yet. Let ready-made software flag the signal, then place the order and log it yourself', why: 'One order a week, a rule that only needs prices, and a person who looks at the account before every order: ready-made software is enough. Save those two months for an idea it can’t handle.' },
        { id: 'viet', text: 'Yes. You know Python well, and your own code gives you full control', why: 'Being able to write it doesn’t make it worth writing. Your own system also needs constant upkeep (p. 203), and all you’d get back is not having to place one order a week.' },
        { id: 'nhanh', text: 'Yes, because a Python system runs faster', why: 'The signal comes from closing prices and you have all day to place the order. A few seconds make no difference here.' },
        { id: 'bo', text: 'Drop the rule. One trade a week is far too few', why: 'With so few trades it does take a long time to collect enough to trust the rule. That is a backtesting question, though, and it doesn’t help you choose a tool.' },
      ],
    },
  ],
};
