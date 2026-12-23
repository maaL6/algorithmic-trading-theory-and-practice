import { banGhi, mang, nguyen, so, theo, trong } from '../kiem.js';

const KHACH = ['moi', 'quy', 'ky-su', 'etf', 'tien-si', '12-nam'], CAU = ['luat', 'so', 'tay'];
const laKhach = (x) => trong(x, KHACH);
const baKhach = (g) => mang(g, laKhach, 3) && g.length === 3 && new Set(g).size === 3;

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 8,
  kiemPhieu: baKhach,
  kiemVan: theo({
    dang: laKhach, hoi: (x) => banGhi(x, laKhach, (v) => mang(v, (c) => trong(c, CAU), 3)), xep: (x) => banGhi(x, laKhach, (v) => trong(v, ['nhan', 'hen', 'tu-choi'])),
    ky: (x) => typeof x === 'boolean', lai: (x) => so(x, 0, 2), vong: (x) => nguyen(x, 1, 10), len: (x) => typeof x === 'boolean', xuong: (x) => typeof x === 'boolean',
  }),
  tom: {
    y: 'Algorithms suit people who already have a clear method and more work than they can do by hand, such as large funds, index ETFs and seasoned investors. If you have no method yet, a bot won’t make you money.',
    choi: 'Interview six clients who want to hire you to write a trading bot, decide who to take on, then see how each one is doing six months later.',
  },
  thuatNgu: { chenthanh: ['Holy grail', 'Trader talk for a magic formula that makes money by itself every day. There is no such thing.'] },
  cauHoi: [
    {
      id: 'b54-ban-hang',
      text: 'A woman who sells things online has saved 100 million VND and has never traded stocks. She asks whether she should buy a bot and let it run. What do you tell her?',
      options: [
        { id: 'chua', right: true, text: 'Not yet. Learn and start small until you have a method', why: 'A bot needs a method to follow, and she doesn’t have one. The book tells this group to start small and improve step by step (p. 206). Once she has a trade log with fees taken out, the answer may change.' },
        { id: 'nen', text: 'Yes. A bot doesn’t get scared or greedy the way people do', why: 'It’s true that a bot’s hand never shakes. But following a bad rule consistently only makes you lose consistently.' },
        { id: 'loai-dat', text: 'Yes, as long as it’s an expensive one with a beautiful backtest', why: 'Anyone can get a beautiful backtest by trying enough parameter sets. And a high price tag doesn’t tell you whether the bot makes money.' },
        { id: 'khong-bao-gio', text: 'Never. Bots are only for the big funds', why: 'Someone with a stable method can use an algorithm even without much capital. What she lacks is a method, and that can be learned.' },
      ],
    },
    {
      id: 'b54-doc-bang',
      text: 'An investor has made steady money for eight years and has the [[saoke|account statements]] to show it. When you ask for his trading rules, he says, “I look at the price board and I just know. I can’t describe it.” He wants a bot to trade in his place. What do you do?',
      options: [
        { id: 'ghi', right: true, text: 'Not yet. Have him note the reason for each trade first', why: 'He has the most valuable thing, real results, but an algorithm needs explicit rules. After a few months of notes, you can try to turn the reasons into rules and backtest them to see whether they do as well as he does.' },
        { id: 'nhan', text: 'Take the job right away. Eight years of real profit is plenty', why: 'It’s enough to trust him and not enough to write code. You’d have to make up the rules, and the bot would then be trading your way instead of his.' },
        { id: 'tu-choi', text: 'Turn him down. If he can’t describe it, he just got lucky', why: 'Eight steady years with statements to prove them is hard to call luck. Plenty of skilled people can do something without being able to describe it, so the first job is to help him describe it.' },
        { id: 'hoc-may', text: 'Take the job and train a machine learning model on his eight years of trades', why: 'His log only records the times he acted, never the times he looked and passed. And with a few thousand trades, a model is more likely to memorize them than to learn the rule.' },
      ],
    },
    {
      id: 'b54-tam-lenh',
      text: 'An investor holds stocks for years, makes about eight trades a year and has been profitable for 15 years. He spends three evenings a week reading financial statements to find stocks. Where would an algorithm help him most?',
      options: [
        { id: 'quet', right: true, text: 'Scanning every company’s financial statements and giving him a short list to read', why: 'His time goes into reading, and hardly any goes into placing orders. Algotrade says it scans the financial statements of more than 1,600 companies in a few hours (p. 205). If he can write down what he looks for, an algorithm does that part very well.' },
        { id: 'dat-lenh', text: 'Placing his orders automatically, so he doesn’t have to sit at a screen', why: 'Eight trades a year take him less than an hour to place. Automating that gives him almost no time back.' },
        { id: 'tang-lenh', text: 'Trading more often, so that a good method pays off faster', why: 'His method makes money by holding for years. Frequent trading is a different method that nobody has tested, and it costs more in fees.' },
        { id: 'khong', text: 'Nowhere. Long-term investing has no use for algorithms', why: 'Holding for years is still his decision. But going through thousands of reports to find a few stocks is something an algorithm does far faster than he can.' },
      ],
    },
  ],
};
