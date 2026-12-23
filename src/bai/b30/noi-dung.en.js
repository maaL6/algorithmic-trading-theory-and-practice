import { mang, nguyen, theo, trong } from '../kiem.js';
import { HAN, LUAT, SO_TIN } from './mo-phong.js';

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['x1', 'thang', 'bon']),
  kiemVan: theo({ tin: (x) => nguyen(x, 0, SO_TIN), han: (x) => HAN.includes(x), luat: (x) => x in LUAT, thu: (x) => mang(x, (y) => y in LUAT, 4) && new Set(x).size === x.length }),
  tom: {
    y: 'To find the fastest data source, run the APIs side by side and count how often each one comes first. Market making, scalping and arbitrage depend on the fastest source. For other algorithms, a fast source helps reduce noise.',
    choi: 'Race four data sources against each other for a day, then compare different ways of picking a source over the next 20 days.',
  },
  thuatNgu: {
    laigiay: ['Paper profit', 'A profit that exists only in your calculations. The price you saw was already old, so by the time your order reaches the exchange you can’t get that price anymore.'],
  },
  cauHoi: [
    {
      id: 'b30-thua-xa',
      text: 'API P beats API Q on 60% of messages, but only by 1 millisecond each time. On the other 40%, P arrives 500 milliseconds after Q. Q always arrives within 50 milliseconds. Your algorithm needs each message within 100 milliseconds. Which one should be your main source?',
      options: [
        { id: 'q', right: true, text: 'Q', why: 'Q is on time every single time. P is late on 40% of messages, and the 60% it wins are won by 1 millisecond, which makes no difference to you.' },
        { id: 'p', text: 'P, because it wins more often', why: 'P does win more often. But it wins by 1 millisecond and loses by 500, and those losses are what make your orders late.' },
        { id: 'xen', text: 'Switch back and forth, one source per day', why: 'On the days you use P, you still get 40% of messages late. Switching only helps when today’s numbers tell you which source will be better tomorrow.' },
        { id: 'tb', text: 'P, because on average the two are about the same', why: 'They’re far apart. On average P is about 199 milliseconds slower per message (0.4 times 500, minus 0.6 times 1).' },
      ],
    },
    {
      id: 'b30-hai-tuan',
      text: 'Your algorithm trades its [[danhmuc|portfolio]] once a month, at closing prices. You’re thinking of spending two weeks on a program that races four data sources, to get prices half a second sooner. Should you?',
      options: [
        { id: 'nen', text: 'Yes, every algorithm benefits from faster data', why: 'If you trade once a month, getting a price half a second sooner won’t change what you buy. For algorithms that aren’t in a speed race, the book says a fast source only helps reduce noise (p. 97).' },
        { id: 'khong', right: true, text: 'No, spend the two weeks looking for data errors', why: 'One wrong price in your monthly data can throw off the whole list of stocks to buy. Half a second can’t.' },
        { id: 'mua', text: 'No, just pay for the fastest source instead', why: 'You save the work but still pay for something you won’t use. A closing price doesn’t move from the afternoon until the next morning.' },
      ],
    },
    {
      id: 'b30-tre-am',
      text: 'You measure [[dotre|latency]] as the time your computer receives a message minus the exchange’s timestamp on it. This morning the whole column is negative, around −40 milliseconds. What’s going on?',
      options: [
        { id: 'dong-ho', right: true, text: 'The two clocks don’t agree', why: 'A message can’t arrive before it was sent. Your clock is at least 40 milliseconds behind the exchange’s, so every latency you’ve measured is off too. Sync your clock, then measure again.' },
        { id: 'nhanh', text: 'This source is unusually fast today, so make it your main one', why: 'However fast a source is, its latency has to be above zero. A negative number means the measurement is broken.' },
        { id: 'bo-am', text: 'A few bad messages. Delete the negative rows and average the rest', why: 'It’s the whole column, not a few rows. Any row that does come out positive is off by the same amount, so the average would still be wrong.' },
      ],
    },
  ],
};
