import { mang, nguyen, theo, trong } from '../kiem.js';
import { HAN } from './mo-phong.js';

const muc = (x) => nguyen(x, 0, HAN.length - 1);

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 8,
  kiemPhieu: (g) => trong(g, ['nua', 'muoi', 'phut', 'ngay']),
  kiemVan: theo({ thu: (x) => mang(x, muc, HAN.length) && new Set(x).size === x.length, nay: muc, hai: (x) => typeof x === 'boolean' }),
  tom: {
    y: 'A cache always answers, even when the price it holds is old, so every price needs a TTL. When you choose a data source, look at latency and coverage.',
    choi: 'Tune the TTL of a cached price through a morning with two network outages, then find out how much a backup source really helps.',
  },
  thuatNgu: {
    bonhotam: ['Cache', 'A place to keep data in memory so it can be read very fast, such as Redis. It answers even when the data it holds is out of date.'],
    hansudung: ['TTL', 'Short for time to live, which the book calls expiry time. After this many seconds, cached data counts as expired and must not be used for decisions.'],
    dophu: ['Coverage', 'The share of the real data that a source actually recorded. If a session lasts 100 minutes and 90 were captured, coverage is 90%. The book also calls it completeness.'],
  },
  cauHoi: [
    {
      id: 'b28-lo-hong',
      text: 'Source X loses 24 minutes of data, scattered over the day. Source Y also loses 24 minutes, but they are the last 24 of the day. Both have 93.33% [[dophu|coverage]]. Your algorithm closes every [[vithe|position]] at the end of the day. Which source do you pick?',
      options: [
        { id: 'x', right: true, text: 'X, because its gaps are scattered', why: 'When a price goes missing for a minute and comes back, the algorithm can wait. Y goes dark during the very stretch in which you have to close everything, so the algorithm would be placing orders without knowing the price.' },
        { id: 'nhu-nhau', text: 'Either one, since the coverage is the same', why: 'Coverage is a single figure for the whole day. It doesn’t say where the gaps are, and that’s what decides whether they cost you money.' },
        { id: 'y', text: 'Y, because one single gap is easier to fill', why: 'For a backtest, that’s true. But when you’re trading live, there is no price to fill those last 24 minutes with.' },
      ],
    },
    {
      id: 'b28-dau-ra',
      text: 'Your algorithm lost money last month even though its [[tinhieu|signals]] look right. You suspect that orders were filled long after the signals came. Which data would settle it?',
      options: [
        { id: 'nhat-ky', right: true, text: 'The algorithm’s own log: signal time, order time, fill time', why: 'Only the algorithm knows when it produced a signal. This is output trading data (p. 90). If you don’t record it today, nobody can reconstruct it next month.' },
        { id: 'gia', text: 'Second-by-second prices for the month, bought from a data vendor', why: 'Prices show you what the market did. They can’t show you what your algorithm had worked out at 10:04:07.' },
        { id: 'redis', text: 'The cache on the server, where all the latest data lives', why: 'A cache only holds what’s in use and drops it on expiry. Last month’s data is long gone.' },
        { id: 'sao-ke', text: 'The list of filled orders sent by your broker', why: 'It has the fill times but no signal times. With only one end of the interval, you can’t measure the delay.' },
      ],
    },
    {
      id: 'b28-dinh-nghia',
      text: 'Your team has spent the whole morning arguing about Redis versus PostgreSQL for storing prices. Meanwhile, one person writes the last fill price into a column called “price,” and another writes the [[giacho|bid]] into a column with the same name. What has to be settled first?',
      options: [
        { id: 'nghia', right: true, text: 'What the “price” column means', why: 'Two people are saving two different things under one name, and any database will preserve that confusion perfectly. The book says to decide what to store before how to store it (p. 92).' },
        { id: 'kho', text: 'The database, since that is the hardest thing to change later', why: 'Moving to another database means copying data. That’s tedious but doable. Two kinds of prices mixed in one column can’t be separated again.' },
        { id: 'ca-hai', text: 'Use both, and let each person write to their own', why: 'Now you have two stores with two meanings, and the algorithm gives a different result depending on which one it reads. The confusion hasn’t gone anywhere.' },
      ],
    },
  ],
};
