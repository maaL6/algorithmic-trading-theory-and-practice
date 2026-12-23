import { mang, theo, trong } from '../kiem.js';
import { CAU, DONG, LUOT } from './ho-so.js';

const khac = (x) => new Set(x).size === x.length;
const hop = theo({
  gia: (x) => trong(x, ['cu', 'nay']), chay: (x) => x === true, tra: (x) => x === true, nop: (x) => x === true, bom: (x) => trong(x, ['lua', 'chua', 'tin']),
  hoi: (x) => mang(x, (k) => trong(k, Object.keys(CAU)), LUOT) && khac(x), danh: (x) => mang(x, (k) => DONG.some((d) => d.id === k), DONG.length) && khac(x),
});

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, ['nhu', 'it', 'hoa', 'lo']),
  kiemVan: (p) => !Array.isArray(p) && hop(p) && Object.keys(p).length > 0,
  tom: {
    y: 'Scammers claim to win every trade, announce trades after the price has moved, won’t show a full statement, and pull you into a private group to collect fees. The book’s seven signs help you rule people out quickly, but seeing none of them is still no reason to hand over your money.',
    choi: 'Follow a chat group’s trade alerts for 20 days, then go through the chat, ask a few questions and find the signs of a scam.',
  },
  thuatNgu: {
    uythac: ['Managed account', 'Giving someone your money, or the right to place orders, so that they trade for you. In Vietnam this is a job for licensed fund management companies.'],
  },
  cauHoi: [
    {
      id: 'b52-nam-phan-tram',
      text: 'Someone who is very good at coding shows you all of his source code. He invites you to put 200 million VND into a [[uythac|managed account]] with him, and promises 5% a month with no risk. What do you do?',
      options: [
        { id: 'do', right: true, text: 'Say no, because a promise of no risk is reason enough', why: 'At 5% a month, compounding gives you about 80% a year, and nobody does that without risk. Being able to code only removes one of the seven signs, while that promise is exactly what every scam of this kind is built on.' },
        { id: 'code', text: 'Trust him more, since scammers usually can’t code', why: 'The book says scammers usually have no programming skills. That doesn’t mean everyone who can program is honest. The sign only works in one direction.' },
        { id: 'khiem-ton', text: 'Give it a try, since 5% is modest next to doubling your money', why: 'Next to a promise to double your money, 5% sounds reasonable. But compounded over 12 months it comes to about 80%, far more than most professional funds make.' },
        { id: 'mot-nua', text: 'Start with 20 million, and add more if it pays every month', why: 'Paying out steadily for the first few months is a well-known way to get you to send more. A small trial doesn’t test the promise, it only makes you trust it.' },
      ],
    },
    {
      id: 'b52-rut-tien',
      text: 'Someone you know has transferred 20 million VND into an app, and the screen shows a profit of 9 million. When they try to withdraw, they’re told to pay 3 million in tax first. What do you tell them to do?',
      options: [
        { id: 'dung', right: true, text: 'Pay nothing more, keep the evidence, tell the bank and the police', why: 'That profit is only a number the scammers put on the screen. The Ministry of Public Security has warned about exactly this: you have to pay extra taxes and fees before you can withdraw. Pay once and there will be another charge. The sooner you report it, the better the chance of tracing the money.' },
        { id: 'nop', text: 'Pay the 3 million, because getting 29 million out is still a profit', why: 'That only adds up if the 29 million is real. When you trade through a broker, tax is taken straight out of the transaction. Nobody makes you transfer a separate amount before you can withdraw.' },
        { id: 'rut-it', text: 'Withdraw one million first, to see whether the money is real', why: 'They may well let you take out a small amount, so that you trust them and put in more. Getting one million out doesn’t prove that the other 28 million exists.' },
        { id: 'cho', text: 'Leave it there to grow, then withdraw once to save on fees', why: 'The longer you wait, the harder the money is to trace, and the more time they have to take the app down. The profit on screen will keep rising, because they type it in themselves.' },
      ],
    },
    {
      id: 'b52-kiem-thu-dep',
      text: 'Someone is selling a bot for 10 million VND and sends you a five-year [[kiemthu|backtest]] with very steady profits. Many people say he is polite and answers quickly. What do you ask for first?',
      options: [
        { id: 'sao-ke', right: true, text: 'The full statement of a real account that runs this bot', why: 'A backtest can look as good as you like. You just try lots of parameter sets and keep the best one. A real statement has the losing trades, the fees and the actual fill prices in it. If he dodges, you have your answer.' },
        { id: 'muoi-nam', text: 'A longer backtest that covers ten years instead of five', why: 'It would still be something he made and picked himself. Making it twice as long doesn’t tell you how the bot does with real money.' },
        { id: 'anh', text: 'Screenshots of this week’s winning trades', why: 'You’ll get his best ones. Nobody takes a screenshot of a losing trade to send you.' },
        { id: 'khach', text: 'The phone numbers of a few customers, so you can ask them', why: 'The seller decides who you get to call. The book estimates that about 95% of the accounts in private groups like these are fake (p. 198), and phone numbers can be faked too.' },
      ],
    },
  ],
};
