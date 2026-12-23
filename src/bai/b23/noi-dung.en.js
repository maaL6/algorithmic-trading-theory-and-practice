import { mang, nguyen, theo, trong } from '../kiem.js';
import { CO, DOI, LECH, NHIP } from './mo-phong.js';

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, ['lon', 'gia', 'nhip', 'khong']),
  // co, nhip: order size and interval on screen for the first stock. sai: wrong calls so far. b1, b2: verdicts on the two stocks. lech, doi: the disguise being tried. thu: disguises tried.
  kiemVan: theo({
    co: (x) => trong(x, CO), nhip: (x) => trong(x, NHIP), sai: (x) => nguyen(x, 0, 3),
    b1: (x) => trong(x, ['bat', 'bo', 'het']), b2: (x) => trong(x, ['toi', 'cho', 'khong']),
    lech: (x) => nguyen(x, 0, LECH.length - 1), doi: (x) => nguyen(x, 0, DOI.length - 1),
    thu: (x) => mang(x, (k) => typeof k === 'string' && /^[0-2]-[0-4]$/.test(k), 15),
  }),
  tom: {
    y: 'A sniffing algorithm looks through matched orders for something that repeats far more often than chance would allow, which gives away another algorithm at work. Even then, you wait to see it repeat again before you believe it.',
    choi: 'Check an hour of orders for someone quietly buying up a stock, judge a suspicious rhythm the computer found, then switch sides and hide your own orders.',
  },
  thuatNgu: { tanghinh: ['Stealth algorithm', 'An algorithm that deliberately varies the timing and size of its orders, so that a sniffing algorithm can’t find a pattern in them.'] },
  cauHoi: [
    {
      id: 'b23-muoi-tam-cap',
      text: 'You point a sniffing algorithm at 40 stocks and have it test 50 intervals on each. At the end of the day it lists 18 stock-and-interval pairs, each one marked “only a 1% chance of being random.” What do you make of the list?',
      options: [
        { id: 'may', right: true, text: 'All 18 could easily be coincidences', why: 'The algorithm tested 40 × 50 = 2,000 pairs. With nobody there at all, 1% of 2,000 is still 20 pairs. The ones worth your time are those that show up again in tomorrow’s data.' },
        { id: 'chac', text: 'There are almost certainly 18 algorithms at work', why: 'The 1% holds for a pair you picked before looking. Here the algorithm looked at 2,000 pairs first, then kept the best-looking ones.' },
        { id: 'bo', text: 'The sniffer is broken, so drop the whole idea', why: 'It did its job. What’s missing is the next step: follow those 18 pairs for another day and see which ones repeat.' },
        { id: 'them', text: 'Test 500 more intervals to firm up the list', why: 'More intervals will only add more coincidences. What you need more of is new data.' },
      ],
    },
    {
      id: 'b23-chuoi-dung',
      text: 'For three hours straight, someone bought 500 shares every 2 minutes, and you bought a few alongside them. For the last twenty minutes those orders have stopped completely, and the price has just jumped 4%. What do you do?',
      options: [
        { id: 'chot', right: true, text: 'Think about taking profit on what you bought', why: 'Your only reason to hold this stock was a big buyer at work. Their trail has gone cold and the price has moved fast, the two situations where the book suggests taking profit (p. 69).' },
        { id: 'them', text: 'Buy more, since the rise proves they are still buying', why: 'The sign that they were buying was the string of orders, and it has stopped. The price may be rising only because of people chasing it, like you.' },
        { id: 'cho', text: 'Keep holding. They’re on a break and will be back', why: 'Ten orders in a row haven’t come, after three hours without missing a single one. That is you hoping, and nothing in the data backs it up.' },
        { id: 'short', text: 'Sell it all and bet on the price falling', why: 'Someone who has finished buying isn’t necessarily about to sell. Betting on a fall is a different hypothesis, and so far you have no evidence for it.' },
      ],
    },
    {
      id: 'b23-giay-so-0',
      text: 'Your algorithm has to buy 12,000 shares in an hour. It buys 200 shares at second 0 of every minute, and you suspect someone has noticed and keeps buying just ahead of you. What do you change first?',
      options: [
        { id: 'ngau', right: true, text: 'Randomize the timing, and vary the order size too', why: 'A sniffer relies on two things repeating: the rhythm and the size. Scramble both and you still get your 12,000 shares within the hour, but you are much harder to spot.' },
        { id: 'giay-17', text: 'Move the orders to second 17 of every minute', why: 'Line the orders up in 60-second rows and the column of dots just moves from position 0 to position 17. It’s still a column.' },
        { id: 'nua', text: 'Halve them: 100 shares every 30 seconds', why: 'The rhythm is as steady as before, and with 120 identical orders you have handed them twice as much evidence.' },
        { id: 'mot-lan', text: 'Buy all 12,000 at once so there is no rhythm to find', why: 'True, there is no rhythm left. But everyone sees an order that size right away, and it pushes the price up before you’re done buying.' },
      ],
    },
  ],
};
