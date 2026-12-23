import { banGhi, mang, nguyen, theo, trong } from '../kiem.js';
import { LUOT, SO_DONG } from './mo-phong.js';

const dong = (x) => nguyen(x, 0, SO_DONG - 1), phut = (x) => nguyen(x, 0, 15);
const khac = (x) => new Set(x).size === x.length;

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, ['giu', 'nua', 'khong', 'lo']),
  kiemVan: theo({
    xu: (x) => banGhi(x, (k) => dong(Number(k)), (v) => trong(v, ['xoa', 'sua'])),
    them: (x) => mang(x, phut, LUOT) && khac(x),
    hoi: (x) => mang(x, dong, LUOT) && khac(x),
    may: (x) => trong(x, ['tat', 'bien', 'sd', 'tv']),
    chot: (x) => typeof x === 'boolean',
    lan: (x) => nguyen(x, 0, 9999),
  }),
  tom: {
    y: 'A handful of bad prices can turn a losing algorithm into a winner in your backtest. Automatic rules help you spot suspicious rows, but check them against another source before you fix or delete anything.',
    choi: 'Hunt for errors in 16 rows of prices with a limited number of checks, then run two algorithms on the table you cleaned.',
  },
  thuatNgu: {
    nguoncoso: ['Base data source', 'The most trusted source, usually the one that publishes the data first. When another source disagrees with it, you use its number.'],
    dongbang: ['Frozen price', 'The price in your data stands still while the real market keeps trading, usually because a system is overloaded.'],
  },
  cauHoi: [
    {
      id: 'b27-ba-do-lech',
      text: 'Your table has only 10 rows, and one price was typed 100 times too high. You write a rule that deletes any row more than 3 [[dolechchuan|standard deviations]] from the average. Does it catch the bad row?',
      options: [
        { id: 'khong', right: true, text: 'Never, no matter how wrong the price is', why: 'The bad price drags the average toward itself and inflates the standard deviation at the same time. With 10 rows, the farthest a single row can get is (10 − 1) ÷ √10 = 2.85 standard deviations the way pandas computes it, and exactly 3 with numpy. Neither is more than 3.' },
        { id: 'co', text: 'Yes. Any rule would catch a price that is 100 times too high', why: 'You’d spot it at a glance. The rule, though, measures the bad row with a ruler that the bad row itself has stretched.' },
        { id: 'tuy', text: 'It depends. If the other nine are close together, it will', why: 'Even if the other nine were identical, the bad row would sit only 2.85 standard deviations out, and that’s the maximum. You need a different yardstick, such as the median or the ceiling and floor prices.' },
        { id: 'xoa-nham', text: 'No, and it will delete a good row by mistake', why: 'The first half is right. But the nine good rows are all much closer to the average than the bad one, so the rule deletes nothing at all.' },
      ],
    },
    {
      id: 'b27-ngay-cong-bo',
      text: 'A company’s second-quarter report covers the period ending 30 June, but it was only published on 29 July. Your database has a single date column, and it says 30 June. What happens when you run a [[kiemthu|backtest]]?',
      options: [
        { id: 'biet-truoc', right: true, text: 'The algorithm knows the Q2 profit almost a month early', why: 'Between 30 June and 29 July, nobody outside the company knew that number. A backtest that uses it from 1 July will show profits that were never possible, which is called look-ahead bias. Store the publication date too, and only use the figures after it.' },
        { id: 'khong-sao', text: 'Nothing. The profit figure is still correct to the last dong', why: 'The figure is correct. The date you learned it isn’t. For an algorithm, knowing a true fact too soon is bad data as well.' },
        { id: 'muon', text: 'The algorithm gets the figures a month late', why: 'It’s the other way around. The date in the database, 30 June, is earlier than the publication date, so the algorithm sees the number before everyone else.' },
      ],
    },
    {
      id: 'b27-tai-lai',
      text: 'Last month you downloaded a stock’s price history, and the price for 5 March was 60,000 VND. You download it again today, and the same day says 30,000 VND. Neither file shows any error. What do you do?',
      options: [
        { id: 'quyen', right: true, text: 'Check whether the stock was split, then use one file throughout', why: 'When a company splits each share in two, many sources recalculate all the old prices so they compare with the new ones. Both files are right in their own way. Join half of one to half of the other and you create a 50% crash that never happened.' },
        { id: 'moi', text: 'Keep the old file and append only the new days from today’s file', why: 'Where the two meet, there will be a day with a 50% fall, and a mean reversion algorithm will jump in and buy. It’s a hard error to spot, because each file on its own looks clean.' },
        { id: 'trung-binh', text: 'Average the two files and use 45,000 VND', why: 'Nobody ever traded at 45,000 VND. Averaging only makes sense when two sources measure the same thing and differ slightly.' },
        { id: 'xoa', text: 'Delete 5 March from both files to be safe', why: 'Every day before the split was recalculated in the same way, not only 5 March. Remove one day and all the others still differ by a factor of two.' },
      ],
    },
  ],
};
