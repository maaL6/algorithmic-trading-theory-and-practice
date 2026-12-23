import { mang, theo, trong } from '../kiem.js';

const CHON = ['tat', 'dao', 'ghi', 'nho'];
const hop = theo({ chon: (x) => mang(x, (c) => trong(c, CHON), 7), nam: (x) => x === true });

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, CHON),
  kiemVan: (p) => !Array.isArray(p) && hop(p) && Object.keys(p).length > 0,
  tom: {
    y: 'Interfering with a running algorithm because of a hunch usually does more harm than good. If you can measure the doubt, write it down and develop it separately. If it’s only a feeling, leave the algorithm alone. Stop it only when something is really broken or it hits the threshold you set beforehand.',
    choi: 'Go through a year with seven urges to interfere with your algorithm, choose what to do each time, then see how your approach holds up over 1,000 other years.',
  },
  thuatNgu: {
    soytuong: ['Idea log', 'Where you write down every doubt and idea that comes up while the algorithm is running. On the weekend you go through it, and anything you can measure gets its own backtest.'],
  },
  cauHoi: [
    {
      id: 'b51-tam-muoi-hai',
      text: 'Over the past six months, a colleague has skipped 12 of the algorithm’s [[tinhieu|signals]] by hand because they made him uneasy. He kept full records, and 8 of those 12 trades would have lost money. He says he has good instincts. What do you tell him?',
      options: [
        { id: 'viet-ra', right: true, text: 'Write down exactly what makes him uneasy, then backtest it', why: 'Flip a coin 12 times and there’s a 19% chance of being right at least 8 times, so this record doesn’t prove anything yet. If his instinct really does pick something up, it should show in a backtest once he has turned it into something you can measure.' },
        { id: 'cu-bo', text: 'Let him keep skipping trades, because 67% right is excellent', why: 'That 67% comes from just 12 calls. With so few, luck alone can easily produce it, and every skipped trade makes the algorithm’s results harder to judge.' },
        { id: 'cam', text: 'Tell him to forget about it, because instinct is no use to anyone', why: 'That would be a waste. Someone who has watched the market for years may notice things they can’t put into words yet. The book’s advice is to save the idea, but to develop it separately and leave the running algorithm alone (p. 195).' },
        { id: 'tang-co', text: 'Suggest that he trade bigger when a signal feels right', why: 'His feelings would still be running the algorithm, only now by making trades bigger instead of skipping them. When the feeling is wrong, he loses even more.' },
      ],
    },
    {
      id: 'b51-nham-ma',
      text: 'At noon you find out that the algorithm has been reading prices from next month’s contract while sending orders for this month’s. All three trades this morning made money. What do you do?',
      options: [
        { id: 'dung', right: true, text: 'Stop it as a technical incident, and restart once it’s fixed', why: 'This is a bug, and it has nothing to do with how much you believe in the strategy. The three winners were luck, because the system has been doing something nobody ever backtested.' },
        { id: 'yen', text: 'Leave it alone, since you decided not to interfere while it runs', why: 'That decision was for times when you doubt the strategy. It doesn’t mean you have to sit and watch a bug send orders with real money.' },
        { id: 'het-ngay', text: 'Let it finish the day because it’s up, and fix it tonight', why: 'A good morning says nothing about the afternoon. From now until the close, every order is based on the price of a different contract.' },
        { id: 'so', text: 'Write it in the idea log and backtest it on the weekend', why: 'The idea log is for things you aren’t sure about. Here you already know it’s wrong, so there is nothing to backtest.' },
      ],
    },
    {
      id: 'b51-sap-cham',
      text: 'Before going live, you wrote: stop at a 15% drawdown. Today the drawdown is 14%, and you’re almost certain it will reach 15%. Which choice follows the rule you wrote?',
      options: [
        { id: 'cho', right: true, text: 'Let it run, and stop it if it reaches 15%', why: 'You set the threshold while you were calm so that you wouldn’t have to decide on a day like today. Your backtest used 15% too, so stopping anywhere else means running a rule nobody has tested.' },
        { id: 'som', text: 'Stop now at 14% and save yourself the last 1%', why: 'Today it’s 14%, next time it will be 13%, then 11%. By then fear is setting the threshold, and healthy algorithms get stopped by mistake more often.' },
        { id: 'noi', text: 'Raise the threshold to 20% so it has room to recover', why: 'If you raise the threshold whenever it’s about to be hit, you might as well not have one. Change it while the algorithm is off, and work out the numbers again.' },
        { id: 'nguoc', text: 'Open an opposite position in the same account to hold it at 14%', why: 'The two positions cancel each other out, you pay more in fees, and the algorithm no longer knows what its real position is.' },
      ],
    },
  ],
};
