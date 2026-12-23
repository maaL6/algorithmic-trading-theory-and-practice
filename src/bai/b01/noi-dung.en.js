import { so, trong, mang, theo } from '../kiem.js';

const co = (x) => typeof x === 'boolean';

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 8,
  kiemPhieu: (g) => trong(g, ['mot', 'hai', 'ca-hai', 'khong']),
  kiemVan: theo({ chay: (x) => mang(x, (q) => trong(q, ['mot', 'hai']), 2), tre: (x) => so(x, 0.5, 60), cham: co, nhanh: co, quen: co, daRut: co }),
  tom: {
    y: 'Algorithmic trading means letting a computer buy and sell by rules written in advance. It is fast, never skips a signal and does the same thing every time. Give it a poor rule, though, and it will lose money automatically.',
    choi: 'Have the computer replay two rules that both lost money when you traded them by hand, slide the entry time to find out why, then take one variable out of the system’s loop.',
  },
  cauHoi: [
    {
      id: 'b01-may-chu-moi',
      text: 'A team buys a new server and cuts the time from [[tinhieu|signal]] to order from 3 seconds to 0.5 seconds. Until now their algorithm has lost 0.4 points per trade on average, even when it bought at the exact price of the signal. What will next month most likely look like?',
      options: [
        { id: 'van-lo', right: true, text: 'It still loses on average, and the total loss may grow', why: 'If it loses even at the right price, the problem is the rule. A faster server will also catch trades it used to miss, and each of those adds another 0.4 points of loss on average.' },
        { id: 'hoa', text: 'About break-even, now that late orders no longer cost anything', why: 'The question says it lost 0.4 points even when it bought at the signal price. That loss never came from being late, so being faster can’t remove it.' },
        { id: 'lai', text: 'A profit, because its orders now go in ahead of most others', why: 'Getting in first only helps when the signal is right. This one loses even at the signal price, so an earlier order won’t turn it into a winner.' },
        { id: 'nhu-cu', text: 'No change, because 2.5 seconds is too short to matter', why: 'For a signal that plays out within a few seconds, 2.5 seconds is a lot. The result stays bad here for another reason: the rule loses even when it buys at the right price.' },
      ],
    },
    {
      id: 'b01-khong-khop',
      text: 'Your system sends a [[lenhlo|limit order]] to buy 1 contract at 1,250.0. The price jumps to 1,252.3 and the order isn’t [[khoplenh|filled]]. In the loop of an algorithmic trading system, what happens next?',
      options: [
        { id: 'doc-lai', right: true, text: 'It reads the new data and decides again from scratch', why: 'An unfilled order sends the loop back to data processing (p. 3). At 1,252.3 the signal may be gone or it may still be there, so the system has to run the rule again. It can’t just guess.' },
        { id: 'duoi', text: 'It raises the order to 1,252.3 to make sure it gets the contract', why: 'Chasing the price is a new decision, and it costs 2.3 points more. The system may only do that if the rule says so. The order-placing step doesn’t get to make things up.' },
        { id: 'ghi-giu', text: 'It adds 1 contract to the portfolio', why: 'Only a filled order becomes a position. Record this one by mistake and the next decision may sell a contract you don’t have.' },
        { id: 'cho-khop', text: 'It waits for the fill before reading the next price', why: 'Beginners often code it this way because it’s simpler. But while the program sits waiting, it can’t see what the market is doing or tell when the order should be canceled.' },
      ],
    },
    {
      id: 'b01-du-ro',
      text: 'Four people send you a rule to turn into an algorithm. All four use [[lenhthitruong|market orders]]. Which one can you code right away, with no follow-up questions?',
      options: [
        { id: 'ro', right: true, text: 'Buy 1 contract when the price tops its 20-day high, and sell at 14:25', why: 'What to buy, when, how much and when to sell all have a definite answer. A clear rule isn’t always a profitable one, but only a clear rule can be measured.' },
        { id: 'khoe', text: 'Buy 1 contract whenever the market opens strong, and sell at 14:25', why: 'It has a time and a quantity, so it looks precise. But how many points is “strong,” and at what time do you measure it? Two programmers would write two different algorithms.' },
        { id: 'hoi-lai', text: 'Sell 1 contract when the price is 3 points off the day’s high, unless it’s about to bounce', why: 'You can code the first half. Nobody knows in advance when the price is “about to bounce,” so there is no condition to check. That “unless” is really the author’s gut feeling.' },
        { id: 'kha', text: 'Buy 1 contract when the price tops its 20-day high, and sell once the profit is decent', why: 'The entry is clear and the exit isn’t. “Decent” is 3 points today and 10 points tomorrow, so whatever you measure tells you nothing about the rule.' },
      ],
    },
  ],
};
