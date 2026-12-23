import { mang, nguyen, theo, trong } from '../kiem.js';

const nap = (x) => nguyen(x, 20, 150);

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 7,
  kiemPhieu: nap,
  kiemVan: theo({ nap, ngay: (x) => nguyen(x, 0, 5), lan: (x) => mang(x, nap, 200), chot: nap, tuan: (x) => trong(x, [1, 4, 12]) }),
  tom: {
    y: 'Algotrade Lab let you watch an algorithm trade with real money. It’s no longer online. For a trial like that, deposit only enough for one contract plus a cushion, and treat any profit or loss as luck.',
    choi: 'Choose a deposit for a one-week trial, find out what it costs when the system fails, then look for a more sensible amount.',
  },
  cauHoi: [
    {
      id: 'b60-tuan-dau-lai',
      text: 'You try out an [[sma|SMA]] algorithm for 5 days with 1 [[hopdongtuonglai|futures contract]]. After 15 trades you’re up 600,000 VND. The people who wrote the algorithm say it usually loses money over the long term. Your partner wants to run 5 contracts next week. What do you say?',
      options: [
        { id: 'giu', right: true, text: 'Stay at 1 contract, because 15 trades don’t tell us anything yet', why: 'In this lesson’s simulation the algorithm loses money, yet 57 out of 1,000 people were ahead after the first week. You could be one of them. Without any new evidence, there’s no reason to put in more money.' },
        { id: 'hai', text: 'Go to 2 contracts to be safe, and add more if that works', why: 'You’d be adding money more slowly, but still because of one lucky week. The average trade of this algorithm loses, so 2 contracts lose twice as much.' },
        { id: 'nam', text: 'Go to 5 contracts, since the 600,000 VND profit covers the risk', why: 'Past profit doesn’t make the next trade easier to win. With 5 contracts, one losing trade costs 2 million VND, so the first loss wipes out the 600,000 and more.' },
        { id: 'them-tuan', text: 'Run one more week, and go to 5 contracts if you’re still ahead', why: 'Two weeks give you only 30 trades, so being ahead can still be plain luck. The book asks for at least 300 trades before the numbers mean anything (p. 17), and here the authors have already told you it tends to lose.' },
      ],
    },
    {
      id: 'b60-khoan-dem',
      text: 'At another broker, each contract needs 30 million VND of [[kyquy|margin]]. A losing trade costs 0.5 million, fees included. You want the algorithm to get through 8 trades even if it loses every one of them, but you never want to have enough money for a second contract. How much do you deposit?',
      options: [
        { id: 'ba-tu', right: true, text: '34 million VND', why: 'By the eighth trade you may have lost seven, which is 3.5 million, so you need at least 33.5 million. That’s still a long way from 60 million, where you could open a second contract.' },
        { id: 'ba-muoi', text: '30 million VND, just enough for one contract', why: 'If the first trade loses, you have 29.5 million left and the broker rejects the next order. Your whole trial would be a single trade.' },
        { id: 'sau-muoi', text: '60 million VND, twice as much to be comfortable', why: 'It’s plenty for 8 trades, but it’s also exactly enough for two contracts. If the system sends the same order twice by mistake, the broker will take the second one too.' },
        { id: 'hai-tram-bon', text: '240 million VND, since there are 8 trades and each one needs 30 million', why: 'The trades run one after another. When you close one, you get its margin back and use it to open the next. You never hold more than one contract.' },
      ],
    },
    {
      id: 'b60-chon-thu',
      text: 'You’ve just finished building a system that places orders. Next week you run it with real money for the first time, to look for bugs. Which algorithm do you run on it?',
      options: [
        { id: 'don-gian', right: true, text: 'A simple rule you can check by hand, even if you know it will lose a little', why: 'You know what the rule should do at every tick, so if the system does anything else you see it right away. The small loss is what the test costs, and you’ve capped it from the start.' },
        { id: 'tot-nhat', text: 'The desk’s most profitable algorithm, so you earn while you test', why: 'When it loses, you won’t know whether the system has a bug, the market turned, or the algorithm stopped working. All three end up in one number, and you can’t pull them apart.' },
        { id: 'ngau-nhien', text: 'One that places orders at random, since any orders will do for a test', why: 'You’d get orders, but nothing to check them against. If the system buys at 10:12, is that right or wrong? With a simple rule you know the answer at every tick.' },
        { id: 'khong-tien', text: 'None. Reading through the source code carefully is enough', why: 'Reading code won’t show you a rejected order, a fill message that arrives late, or an account that’s short of margin. Those only turn up when real orders go out and replies come back.' },
      ],
    },
  ],
};
