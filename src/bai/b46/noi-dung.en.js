import { banGhi, nguyen, theo, trong } from '../kiem.js';

const vt = (x) => nguyen(x, -40, 40) && x % 10 === 0;
const muc = (x) => nguyen(x, 40, 120) && x % 10 === 0;

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['120', '80', '60', '40']),
  kiemVan: (p) => !Array.isArray(p) && Object.keys(p).length > 0 && theo({
    mo: (x) => nguyen(x, 1, 3), vt: (x) => banGhi(x, (k) => trong(k, ['A', 'B', 'C']), vt), ket: (x) => x === true,
    khac: muc, tim1: (x) => x === true, doan: (x) => trong(x, [3, 8, 16]), giong: muc, tim2: (x) => x === true,
  })(p),
  tom: {
    y: 'When several algorithms share one account, you need less capital, because their long and short positions cancel out. The price is that now and then the account runs out of money and you miss a signal.',
    choi: 'Move three algorithms around until their shared account runs out of money, then find the smallest capital that still catches nearly every signal.',
  },
  thuatNgu: {
    congsuat: ['Capacity', 'The share of signals your account has enough money to act on. At 99% capacity, you miss 1 signal in every 100.'],
    hangdoi: ['Priority queue', 'The line of signals waiting to be sent as orders, with the most important ones in front. A signal that waits too long gets dropped.'],
  },
  cauHoi: [
    {
      id: 'b46-hai-ben',
      text: 'Two algorithms share one account, and each can hold at most 40 contracts. A is long 15, so it has room for 25 more. B is short 35, so it has room for 5 more. By the book’s method, how many contracts do you need capital for, and will that always be enough?',
      options: [
        { id: 'nam-muoi', right: true, text: '50 contracts, but some days it won’t be enough', why: '|15 − 35| + 25 + 5 = 50, compared with 80 for separate accounts. But if both of them go long up to their limit one day, you need 80, and capital for 50 won’t cover it.' },
        { id: 'chac', text: '50 contracts, and it will always be enough', why: 'The sum only looks at today’s positions. B is short 35 now, but it can turn around and go long 40, and the sum doesn’t allow for that.' },
        { id: 'tam-muoi', text: '80 contracts, since each one can hold 40', why: 'Two separate accounts would need 80. In one account, 15 long and 35 short cancel out, so you only put up margin for 20 short.' },
        { id: 'hai-muoi', text: '20 contracts, since only 20 short are left after they cancel out', why: 'That is just enough for this very moment. As soon as B wants to short one more contract, there is no money for it.' },
      ],
    },
    {
      id: 'b46-ba-phien-ban',
      text: 'You have a [[quantinh|price momentum]] algorithm that works well. You make three versions of it that differ only in a few parameters, and run all three in one account to save capital. What is most likely to happen?',
      options: [
        { id: 'it', right: true, text: 'You save very little capital', why: 'All three follow the same signal, so they usually go long together or short together and rarely cancel out. In this lesson’s simulation, three similar algorithms still needed capital for 100 of the 120 contracts to miss no more than 5% of the signals.' },
        { id: 'mot-phan-ba', text: 'You save a third of the capital, as in the book', why: 'In the book’s example, A is long 20 while B is short 30. The account only needs a third less because those two face opposite ways.' },
        { id: 'hai-phan-ba', text: 'You save two thirds, because the three are really one', why: 'It’s the other way around. When all three point the same way, the net position is three times the size of one version’s, so you need almost three times the capital.' },
        { id: 'rui-ro', text: 'You save no capital, but you split the risk three ways', why: 'Risk only gets split when the algorithms win and lose at different times. Three similar versions tend to lose at the same time.' },
      ],
    },
    {
      id: 'b46-het-von',
      text: 'Your shared account has just run out of money. The three algorithms keep producing [[tinhieu|signals]], the orders get rejected, and your system sends them again, 50 requests a second. What do you fix first?',
      options: [
        { id: 'chan', right: true, text: 'Stop sending when the money runs out, and drop late signals', why: 'Asking 50 times a second won’t make more money appear. If your own system holds the orders back, the broker has no reason to cut your connection. And once you have money again, you won’t trade on signals that are out of date.' },
        { id: 'nhanh', text: 'Resend faster, so you are first in line when money frees up', why: 'Money only frees up when you close a position yourself, so there is nobody to race against. Sending faster just uses up your request limit sooner.' },
        { id: 'nap', text: 'Add more money, so the account never runs out', why: 'That gets you through today. Next month all three end up on the same side again, the money runs out, and the system floods the broker just like before.' },
        { id: 'tach', text: 'Split it back into three separate accounts', why: 'The algorithms would stop competing for money, but you would need capital for all 120 contracts again. And the bug that keeps resending orders would still be in your code.' },
      ],
    },
  ],
};
