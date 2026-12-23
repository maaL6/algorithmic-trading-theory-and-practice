import { mang, nguyen, theo, trong } from '../kiem.js';

const chia = (x) => mang(x, (k) => nguyen(k, 0, 60), 5) && x.length === 5;
const du = (x) => chia(x) && x.reduce((s, k) => s + k, 0) === 60;
const LA = ['thuong', 'la', 'to'];
const hop = theo({
  q: chia, thu: (x) => mang(x, du, 60), dai: (x) => typeof x === 'boolean',
  la: (x) => trong(x, LA), xem: (x) => mang(x, (k) => trong(k, LA), 3),
});

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['dau', 'deu', 'kl', 'cuoi']),
  kiemVan: (p) => !Array.isArray(p) && Object.keys(p).length > 0 && hop(p),
  tom: {
    y: 'To see how well you placed an order, compare your average fill price with that day’s VWAP or TWAP. One good day proves nothing, though, and a very large order drags VWAP along with it.',
    choi: 'Split 60,000 shares over five time slots, compare your result with VWAP and TWAP, then run the splits over 1,000 days.',
  },
  thuatNgu: {
    lenhla: ['Outlier trade', 'A very large trade at an unusually high or low price. A single one can pull VWAP off for the whole day.'],
  },
  cauHoi: [
    {
      id: 'b41-ban-cao-hon',
      text: 'This time you are selling. Your average fill price is 30,300 VND, and [[vwap|VWAP]] for the day is 30,000. The book sets up its VWAP cost formula so that a positive number means you lost out. What is your result?',
      options: [
        { id: 'am-tot', right: true, text: '−1%, a good result', why: 'For a sell order you flip the sign: −1 × (30,300 − 30,000) ÷ 30,000 = −1%. The negative number means you didn’t lose out: you sold above the day’s average price.' },
        { id: 'duong-xau', text: '+1%, a poor result', why: 'That would be the result for someone buying at this price. Buying above VWAP hurts you, but selling above it helps you, so the sign depends on the side of the order.' },
        { id: 'am-xau', text: '−1%, a poor result', why: 'The number is right, but you are reading it backwards. The formula measures what you lost, so a negative number means you did better than VWAP.' },
        { id: 'khong', text: '0%, because 300 VND is too small to matter', why: 'On 60,000 shares, 300 VND per share is 18 million VND. The division gives exactly 1%, and you can’t round that down to zero.' },
      ],
    },
    {
      id: 'b41-khoe-diem',
      text: 'A company boasts that all 20 buy orders it handled for clients this month came in below VWAP. You check and find that prices rose almost every day that month, and that the company always bought everything right at the open. What do you conclude?',
      options: [
        { id: 'gia-len', right: true, text: 'It was the rising market, so no proof of skill yet', why: 'When the price climbs all day, anyone who buys early pays less than the average. To judge their skill you also need days when prices fell, because then this way of buying does very badly.' },
        { id: 'gioi', text: 'They really are good. 20 out of 20 is hardly luck', why: 'Twenty days in the same rising month are almost one piece of luck, counted twenty times. More orders only tell you something if the days are really different.' },
        { id: 'hoc', text: 'Copy them: from now on, buy everything at the open', why: 'Buying everything at once pushes the price up, and your result then depends entirely on where the price goes that day. Over many days it costs more than splitting the order.' },
        { id: 'gian', text: 'They are cheating. Nobody beats VWAP every time', why: 'Their numbers may be perfectly true. The mistake is in how they read them: in a month of rising prices, everyone who buys early beats VWAP.' },
      ],
    },
    {
      id: 'b41-quay-vong',
      text: 'A strategy makes 9% a year before costs. Once a month it sells its whole portfolio and buys a new one, and each of these round trips costs 0.4%. Roughly how much is left after a year?',
      options: [
        { id: 'bon-hai', right: true, text: '4.2%', why: 'Twelve round trips × 0.4% = 4.8%, and 9% minus 4.8% leaves 4.2%. Each cost looks small, but over a year they take more than half of the profit.' },
        { id: 'tam-sau', text: '8.6%', why: 'You only took off one round trip. The portfolio is replaced every month, so you pay the 0.4% twelve times a year.' },
        { id: 'chin', text: '9%, if every purchase matches VWAP exactly', why: 'Matching VWAP only means you didn’t pay more than the day’s average. You still pay fees and taxes, and your own order still pushes the price.' },
        { id: 'am', text: 'A loss of about 0.6%', why: 'You get this if you count 24 round trips a year: 9% − 24 × 0.4% = −0.6%. Here there is only one a month, because selling the old portfolio and buying the new one is a single round trip.' },
      ],
    },
  ],
};
