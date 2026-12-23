import { mang, nguyen, trong } from '../kiem.js';

const CACH = ['gap', 'pov', 'twap'];
// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, CACH),
  kiemVan: (p) => Object.keys(p).every((k) => ['cach', 'toi', 'doi', 'luot', 'ngay'].includes(k))
    && (p.cach === undefined || trong(p.cach, CACH)) && (p.toi === undefined || trong(p.toi, [0, 5, 99])) && (p.doi === undefined || p.doi === null || trong(p.doi, CACH))
    && (p.luot === undefined || mang(p.luot, (x) => x && trong(x.cach, CACH) && (x.doi === null || trong(x.doi, CACH)), 20)) && (p.ngay === undefined || mang(p.ngay, (x) => nguyen(x, 2, 40), 60)),
  tom: {
    y: 'An order that is too big for a stock’s liquidity moves the price against you. POV, VWAP and TWAP slice the order to soften that, and each one trades off price against finish date in its own way.',
    choi: 'Buy 5 million shares for a fund: choose how to slice the order, react when the market changes on you, then find a pace that fits your boss’s limits.',
  },
  cauHoi: [
    {
      id: 'b08-han-chot',
      text: 'A fund has to sell 3,000,000 shares within 10 sessions to pay a client. About 3,000,000 of these shares trade on a normal day, but in a quiet week it can be a third of that. How do you sell?',
      options: [
        { id: 'deu', right: true, text: 'Sell 300,000 a session and finish on day 10', why: 'With a payment date to meet, you need a method that fixes the finish date in advance. On a normal day you are 10% of the volume. In a quiet week you are 30%, and you accept a slightly worse price.' },
        { id: 'pov', text: 'Sell 10% of the volume, so the orders always stay small', why: 'If every day were normal, this would take exactly 10 sessions. A few quiet days are enough to miss the deadline, and the client won’t wait. This method suits orders with no deadline.' },
        { id: 'cuoi', text: 'Hold until the last session in case the price goes up', why: 'You carry the price risk for nine sessions, then dump a full day’s volume on the market at once and push your own price down.' },
        { id: 'dau', text: 'Sell everything in the first session to be safe', why: 'You will certainly make the deadline, but your order equals 100% of a normal day’s volume. You have 10 sessions, so there is no need to pay that price.' },
      ],
    },
    {
      id: 'b08-dong-gap-doi',
      text: 'You need 200,000 shares of a stock that trades 400,000 a day, and you use [[pov|POV]] at 10%. From the first session on, liquidity suddenly doubles. What does your algorithm do?',
      options: [
        { id: 'ba', right: true, text: 'Buys 80,000 a session and finishes in the third', why: '10% of 800,000 is 80,000 a session. 200,000 ÷ 80,000 = 2.5, so it finishes halfway through the third session. How much POV buys depends on what the market is actually trading.' },
        { id: 'nam', text: 'Still buys 40,000 a session and finishes in the fifth', why: 'A fixed amount per session is how TWAP works. POV fixes the percentage and lets the number of shares move with the market.' },
        { id: 'muoi', text: 'Buys 20,000 a session, because more buyers are competing', why: 'It works the other way around. When liquidity rises, 10% of it rises too, so you buy more each session.' },
        { id: 'mot', text: 'Buys all 200,000 on day one, now that it is easier', why: 'Even doubled, the whole day trades only 800,000 shares. Buying everything in one day would be 25% of the volume, far above the 10% you set.' },
      ],
    },
    {
      id: 'b08-vwap-tin-tuc',
      text: 'Your algorithm buys with [[vwap|VWAP]], sizing its orders from the volume at each time of day over the last 20 sessions. Big news breaks this morning. Volume is three times the usual before lunch and almost nothing trades after it. What does the algorithm do?',
      options: [
        { id: 'lich', right: true, text: 'Sticks to its schedule, so its afternoon orders are too big', why: 'The schedule comes from past data, and the algorithm doesn’t look at today. It buys only its planned amount in the busy morning, then places its full afternoon amount into an empty market.' },
        { id: 'nhanh', text: 'Buys three times as fast in the morning to use the extra volume', why: 'That is what POV would do, because POV follows the volume as it trades. VWAP follows a schedule worked out in advance.' },
        { id: 'dung', text: 'Stops, because today looks nothing like the past', why: 'Nobody wrote that rule into it. VWAP can’t tell that today is unusual. If you want it to stop, you have to add a condition yourself.' },
        { id: 'doi-phien', text: 'Moves its afternoon orders to the next session', why: 'People choose VWAP to finish on time. Stretching the schedule to fit the market is POV behavior.' },
      ],
    },
  ],
};
