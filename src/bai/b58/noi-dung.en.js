import { mang, so, theo, trong } from '../kiem.js';
import { CON, LUAT } from './mo-phong.js';

const bat = (x) => typeof x === 'boolean';

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 7,
  kiemPhieu: (g) => trong(g, ['ngay', 'mai', 'ba', 'khong']),
  kiemVan: theo({ luat: (x) => trong(x, LUAT), da: (x) => mang(x, (y) => trong(y, LUAT), 3), con: (x) => trong(x, CON), thuCon: (x) => mang(x, (y) => trong(y, CON), 3), h: (x) => so(x, 0, 1), that: bat, cham: bat }),
  tom: {
    y: 'The day’s foreign trading number isn’t out until the close, so a rule that trades on it in the morning has look-ahead bias. Following a day later only makes money if today’s money still moves tomorrow’s price by more than your costs.',
    choi: 'Run three rules that follow foreign investors through a simulated year, change the assumption, then move the number the book had to guess in one of its estimates.',
  },
  cauHoi: [
    {
      id: 'b58-so-voi-room',
      text: 'In one week, foreign investors were [[muarong|net buyers]] of 2 million shares of X and 800,000 shares of Y. X has 1 billion shares in total and Y has 20 million. [[roomngoai|Foreign ownership room]] is 49% for both. Measured against that room, which stock are they buying more heavily?',
      options: [
        { id: 'y', right: true, text: 'Y. They just used up about another 8% of its room', why: '800,000 ÷ (49% × 20 million) = 8.2%. For X, it’s 2 million ÷ (49% × 1 billion) = 0.4%. You can only compare a big company with a small one after dividing by the room.' },
        { id: 'x', text: 'X. 2 million shares is a lot more than 800,000', why: 'X has 50 times as many shares as Y, so 2 million shares is only 0.4% of its room.' },
        { id: 'bang', text: 'Both the same, because each has 49% room', why: 'The percentages match, but the share counts don’t. Foreign investors can hold up to 490 million shares of X and only 9.8 million of Y.' },
        { id: 'so-huu', text: 'Y. They now own about 8% more of the company', why: 'Right stock, wrong reading. The 8.2% is how much of the room they used up. As a share of the whole company, 800,000 ÷ 20 million is just 4%.' },
      ],
    },
    {
      id: 'b58-bot-ban',
      text: 'Yesterday foreign investors had a [[vitherong|net position]] of −8,000 VN30 contracts. The minus sign means they lean [[vitheban|short]]. Today they are net buyers of 3,000 contracts. How do you read this?',
      options: [
        { id: 'con-ban', right: true, text: 'They still lean short, just less than before, at −5,000', why: '−8,000 + 3,000 = −5,000. Today’s buying may only be closing some of their old short positions. To see which way they lean, look at the cumulative number.' },
        { id: 'len', text: 'They are betting on a rise with 3,000 contracts', why: 'It looks that way if you only see the day’s buying. Add what they already hold, and they still make money when the price falls.' },
        { id: 'dao', text: 'They just switched sides, so the algorithm should go long tomorrow', why: 'They switch sides when the cumulative number crosses 0. They would have to buy another 5,000 contracts to get there.' },
        { id: 'muoi-mot', text: 'They now hold 11,000 contracts in total', why: 'That adds the two numbers and drops the minus sign. Buying 3,000 contracts makes a short position of 8,000 smaller.' },
      ],
    },
    {
      id: 'b58-uoc-tinh',
      text: 'Foreign investors are [[vithemua|long]] 20,000 VN30 contracts at 1,200 points, and each point is worth 100,000 VND. You guess that 30% to 70% of those contracts are a [[phongho|hedge]] for stock they plan to buy. How much stock do you write down?',
      options: [
        { id: 'dai', right: true, text: 'Between 720 and 1,680 billion VND', why: 'One contract is 1,200 × 100,000 = 120 million VND, so 20,000 of them come to 2,400 billion. 30% of that is 720 billion, and 70% is 1,680 billion. The range is wide because you are guessing, and your notes should show that.' },
        { id: 'het', text: '2,400 billion VND, the value of every contract they hold', why: 'That treats every contract as a step toward buying stock. Some people hold futures only to profit from the price move, then close them.' },
        { id: 'giua', text: '1,200 billion VND, the middle, because it’s easier to use later', why: 'With a single number on the page, nobody will remember next week that it was a guess. It could be off by 480 billion in either direction.' },
        { id: 'nho', text: 'Between 72 and 168 billion VND', why: 'That’s ten times too small, because it values a contract at 12 million VND. 1,200 points times 100,000 VND is 120 million.' },
      ],
    },
  ],
};
