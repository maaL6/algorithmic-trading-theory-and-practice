import { mang, nguyen, theo, trong } from '../kiem.js';
import { CO_N, CO_TP, KIEU, MOI_BO, TRUC, VIEC } from './mo-phong.js';

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, ['bon', 'nam', 'muoi', 'khong']),
  kiemVan: theo({
    kieu: (x) => trong(x, KIEU), n: (x) => trong(x, CO_N), tp: (x) => trong(x, CO_TP), lan: (x) => mang(x, (b) => trong(b, MOI_BO), MOI_BO.length),
    truc: (x) => mang(x, (v) => typeof v === 'string' && Object.hasOwn(VIEC, v), TRUC.length), xem: (x) => nguyen(x, 0, TRUC.length), vao: (x) => x === true,
  }),
  tom: {
    y: 'Adding your costs to the take-profit isn’t enough to break even, because losing trades cost money too. While the algorithm is running, step in only when the log stops or disagrees with your account. Stop the system first, then close by hand.',
    choi: 'Look for SMA settings that make money, then watch the system through a day with five situations to deal with.',
  },
  cauHoi: [
    {
      id: 'b64-bu-phi',
      text: 'Another algorithm wins exactly half its trades, even if you move the [[chotloi|take-profit]] a little closer or further away. The [[catlo|stop-loss]] is 5 points, and fees plus [[truotgia|slippage]] come to 0.5 points a trade. What’s the smallest take-profit that breaks even?',
      options: [
        { id: 'sau', right: true, text: '6 points', why: 'A win makes 6 − 0.5 = 5.5 points and a loss costs 5 + 0.5 = 5.5, so they cancel out. You have to make up for costs twice, because losing trades pay them too. Whether it really still wins half its trades is something you’d have to check.' },
        { id: 'nam-ruoi', text: '5.5 points, the stop-loss plus costs', why: 'A win does make a full 5 points that way. But a loss costs 5.5, so with half wins and half losses you still lose 0.25 points a trade on average.' },
        { id: 'nam', text: '5 points, since it wins as often as it loses', why: 'That breaks even before costs. After costs, a win makes 4.5 and a loss costs 5.5, so on average you lose exactly the 0.5 points of costs on every trade.' },
        { id: 'muoi', text: '10 points, twice the stop-loss to be safe', why: 'That more than breaks even if it keeps winning half its trades. But the question asks for the smallest one, and the further away the take-profit is, the harder it gets to keep the same win rate.' },
      ],
    },
    {
      id: 'b64-roi-ban',
      text: 'The algorithm is long 1 contract and up 1 point. The log matches your account, and there are no open orders. You have to go out for two hours and don’t want to leave a position behind. What do you do?',
      options: [
        { id: 'dung-truoc', right: true, text: 'Stop the system, check for open orders again, then close by hand', why: 'Once the system has stopped, nothing else is sending orders alongside yours. You check for open orders again because the algorithm may have sent one just before it stopped.' },
        { id: 'tay-truoc', text: 'Close by hand first because it’s quicker, then stop the system', why: 'It’s only a few seconds, but during those seconds the algorithm thinks it still has a position and can send its own closing order. You’d walk out the door with an extra contract.' },
        { id: 'chi-tay', text: 'Close by hand and let the system run on to collect more data', why: 'The algorithm doesn’t know you’ve closed. It keeps watching a position that’s gone, and it will send an order as soon as the price hits the stop-loss or the take-profit, during the two hours when nobody is looking.' },
        { id: 'doi-so', text: 'Change TAKE_PROFIT_THRESHOLD to 1 in the config file and save it', why: 'The running system keeps using the old number until you restart it. You’ve saved the file, and nothing has happened to the position.' },
      ],
    },
    {
      id: 'b64-bo-khung-gio',
      text: 'You go through 20 days of logs and find that the algorithm loses the most between 10:00 and 11:00. A colleague wants to stop running it at that time, starting tomorrow. What do you say?',
      options: [
        { id: 'thu', right: true, text: 'That’s only a hunch so far. Let’s test it on other days first', why: 'Split a day into time slots and one of them is always the worst, even if they’re all really the same. An hour is only worth dropping if it’s still bad on days you haven’t looked at.' },
        { id: 'bo', text: 'Drop it now. The book says to avoid sideways hours too', why: 'The book does use 10:00 to 11:00 as its example (p. 247), but it says “suppose.” Good advice still needs your own numbers behind it, and 20 days isn’t many.' },
        { id: 'nguoc', text: 'Keep it but flip the signals, so the big loss becomes a big profit', why: 'You can’t flip the costs: long or short, every trade pays its 1 point. And if that hour only lost by chance, flipping the signals is just as much a matter of chance.' },
        { id: 'tang', text: 'Drop it, and trade more contracts in the most profitable hour', why: 'You also picked the most profitable hour after seeing the results, so a lot of what makes it look good may be luck. Adding contracts now means betting more money on that luck.' },
      ],
    },
  ],
};
