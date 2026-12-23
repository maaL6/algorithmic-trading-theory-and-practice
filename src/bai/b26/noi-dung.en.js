import { banGhi, mang, nguyen, theo, trong } from '../kiem.js';
import { MA_GOI, MA_TT } from './mo-phong.js';

const maTT = (k) => trong(k, MA_TT), gio = (x) => mang(x, (g) => trong(g, MA_GOI), 9) && new Set(x).size === x.length;

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 8,
  kiemPhieu: (g) => trong(g, ['mot', 'ba', 'sau', 'chin']),
  kiemVan: theo({ dang: maTT, gio: (x) => banGhi(x, maTT, gio), chay: (x) => banGhi(x, maTT, gio), lan: (x) => nguyen(x, 0, 9999) }),
  tom: {
    y: 'An algorithm’s own rule tells you which data it needs, and that’s usually less than you’d expect. Missing data that stops the algorithm is safer than missing data it never notices.',
    choi: 'Spend a limited budget on data for three algorithms, run each one for a day, and find out what was missing and what was wasted.',
  },
  cauHoi: [
    {
      id: 'b26-chuyen-san',
      text: 'Your algorithm only looks at stocks whose exchange column says HOSE, and it needs the last 50 [[phien|sessions]] of prices to compute an average. On the morning of 28 December 2026, the stocks listed on [[sangiaodich|HNX]] move to HOSE. For every one of them the algorithm reports “no price history.” How do you fix it?',
      options: [
        { id: 'noi', right: true, text: 'Join the old prices by ticker, and store the exchange for each date', why: 'Only the listing venue changed, so the old prices are still good. The exchange column has to follow the calendar: HNX before 28 December, HOSE from that day on.' },
        { id: 'ghi-de', text: 'Set the exchange to HOSE for all the old dates too, so everything matches', why: 'That rewrites history. A stock could move 10% a day on HNX but only 7% on HOSE. Once you overwrite the column, an old day with a 9% gain will look like bad data.' },
        { id: 'cho', text: 'Leave these stocks out until they have 50 sessions on HOSE', why: 'You would lose a whole group of stocks for more than two months while their old prices sit in your database. All that’s missing is a join.' },
        { id: 'san', text: 'Drop the exchange column, since there’s only one exchange now', why: 'UPCoM and derivatives are still on HNX. And in a backtest you need to know where a stock was listed on each date, or you’ll apply the wrong ceiling and floor prices.' },
      ],
    },
    {
      id: 'b26-doanh-thu',
      text: 'The [[baocaotaichinh|financial statements]] you bought have a “revenue” column for banks and steel makers alike. You want to rank 100 companies by revenue divided by [[vonhoa|market cap]]. What should you do first?',
      options: [
        { id: 'quy-doi', right: true, text: 'Find a figure that means the same thing in both industries', why: 'Banks, brokers and insurers each have their own reporting format (p. 85). Convert everything to a common yardstick, such as net profit, before you put them in one ranking.' },
        { id: 'xep', text: 'Rank them right away. It’s all in billions of VND, so it compares', why: 'The same unit doesn’t mean the same thing. A steel maker records steel sales, a bank records interest on loans. The banks would all bunch up at one end because of bookkeeping, whether they are cheap or expensive.' },
        { id: 'bo', text: 'Leave the banks out so the data is consistent', why: 'Banks make up a very large part of the Vietnamese market. Without them you’re no longer ranking the 100 companies you set out to rank, all because one column wasn’t converted.' },
      ],
    },
    {
      id: 'b26-khoi-ngoai',
      text: 'An algorithm opens and closes its position within 5 minutes on VN30 futures. Last night’s summary says [[khoingoai|foreign investors]] were [[muarong|net buyers]] of 300 billion VND. Do you add that number to today’s buying condition?',
      options: [
        { id: 'khong', right: true, text: 'No. The number stays the same all day, while the algorithm decides every 5 minutes', why: 'A figure that changes once a night can’t tell 9:05 from 14:00. The book also finds foreign investment data important for long-term decisions and less useful for short-term ones (p. 84).' },
        { id: 'co', text: 'Yes. They have the money and the experts, so follow them', why: 'They may well be right, but about the next few months. Your trade lasts 5 minutes. Good information on the wrong time scale is no use to you.' },
        { id: 'gap-doi', text: 'Yes, but only to double the number of contracts when buying', why: 'You’d still be letting last night’s number decide how much money you risk today, and doubling the risk as well. If you want to use it, write a separate hypothesis and backtest it.' },
        { id: 'xoa', text: 'No, and delete the foreign investor data from the database', why: 'That would be fine if this were the only algorithm you’ll ever run. But the data could feed an idea that holds stocks for months, so keeping it costs you less than losing it.' },
      ],
    },
  ],
};
