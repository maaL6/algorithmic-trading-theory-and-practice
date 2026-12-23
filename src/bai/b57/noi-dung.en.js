import { mang, theo, trong } from '../kiem.js';
import { ID_KH, ID_MA, PHAN } from './mo-phong.js';

const ds = (cho) => (x) => mang(x, (y) => trong(y, cho), cho.length) && new Set(x).size === x.length;
const hoac = (dung) => (x) => x === null || dung(x);

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 5,
  kiemPhieu: (g) => trong(g, ['dua', 'nua', 'tach', 'thoi']),
  kiemVan: theo({ o: (x) => trong(x, [1, 2]), chon: ds(ID_MA), nop: hoac(ds(ID_MA)), chonK: ds(ID_KH), nopK: hoac(ds(ID_KH)), phan: (x) => trong(x, PHAN) }),
  tom: {
    y: 'Processed data saves you work, but it comes with the choices of whoever processed it. To trade VN30 futures by following foreign investors, you need their number for the VN30 stocks, not for the whole exchange.',
    choi: 'Choose which rows go into two numbers about foreign investors, then see what the algorithm does with what you send it.',
  },
  cauHoi: [
    {
      id: 'b57-lai-quy',
      text: 'Your algorithm buys stocks whose quarterly earnings have just jumped and holds them for three months. The data portal has four boxes: a VN30 price board updated every second, eight world indexes, [[luyke|cumulative]] net buying by [[khoingoai|foreign investors]] during the session, and the futures contracts they hold. Which box should the stock-picking part read?',
      options: [
        { id: 'khong', right: true, text: 'None. It needs financial statements with their release dates', why: 'The rule is about quarterly earnings, and none of the four boxes has those. You need the release date too, because nobody knew the earnings before that day.' },
        { id: 'gia', text: 'The price board. You can’t buy without knowing the price', why: 'You need the price when you place the order, but it’s the earnings that decide which stock to buy. And if you hold for three months, you don’t need a price every second.' },
        { id: 'ngoai', text: 'Foreign net buying. If they buy a stock, it must be good', why: 'That’s a different idea. Nobody has tested it, and the box only covers a single day. Your rule is about quarterly earnings and holds for three months.' },
        { id: 'ca-bon', text: 'All four. The more data it has, the better it picks', why: 'If the rule never looks at a box, connecting it won’t change a single pick. You only add four more things that can break.' },
      ],
    },
    {
      id: 'b57-chi-bao-ban-san',
      text: 'A website sells an [[chibao|indicator]] called “Foreign Strength” to people who trade [[vn30|VN30]] futures. It runs from 0 to 100 and costs 2 million VND a month. You get to ask one question before you pay. What do you ask?',
      options: [
        { id: 'cong-gi', right: true, text: 'Which stocks does it add up, and what time does it come out?', why: 'A processed number carries the choices of whoever made it. If this one covers the whole exchange, or only appears after the close, your algorithm can’t use it, however nice the 0-to-100 scale looks.' },
        { id: 'khach', text: 'How many people are already paying for it?', why: 'A long customer list shows that the site is good at selling. You still don’t know what the number is made of.' },
        { id: 'tuong-quan', text: 'How closely does it track the price of VN30 futures, in percent?', why: 'Tracking the price within the same day is easy: wait until the price has moved, then calculate. How closely it tracks means nothing until you know when the number comes out.' },
        { id: 'giam', text: 'Is there a discount if I pay for a year up front?', why: 'If it measures the wrong thing, you’re wasting money even at a discount. Ask about the price once you know what it measures.' },
      ],
    },
    {
      id: 'b57-bien-dong',
      text: 'The data portal adds a box for [[vix|VN30-VIX]], which measures VN30 volatility. This morning it jumped from 18 to 35. Your algorithm is [[vithemua|long]] one contract, with a [[catlo|stop-loss]] 5 points from the entry price. What does the box tell you?',
      options: [
        { id: 'lac', right: true, text: 'Expect bigger swings, which can easily reach a 5-point stop-loss', why: 'The index measures how much people expect the price to swing. It doesn’t say up or down. What you should review is your order size and how far away the stop-loss sits.' },
        { id: 'giam', text: 'The price is about to fall, so close the long position and go short', why: 'Many people call it the “fear index,” so it’s easy to read it as a coming drop. A reading of 35 only says that the swings will be wide, in both directions.' },
        { id: 'tang', text: 'The market is too scared, so buy one more contract', why: 'That’s a hypothesis you would have to test on its own. Add a contract just as the swings get bigger, and every point against you costs twice as much.' },
        { id: 'khong', text: 'Nothing. The algorithm’s rule only looks at the price', why: 'The entry rule may only look at the price. But the 5-point stop-loss was set while the swings were small, and that has just changed.' },
      ],
    },
  ],
};
