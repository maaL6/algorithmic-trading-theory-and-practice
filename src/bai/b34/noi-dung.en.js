import { mang, nguyen, theo, trong } from '../kiem.js';

const o = (x) => nguyen(x, 0, 174);
export const THUOC_CHON = ['lai', 'tyle', 'sut', 'chua'];

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, THUOC_CHON),
  kiemVan: theo({
    mo: (x) => mang(x, o, 31) && new Set(x).size === x.length,
    duong: (x) => mang(x, o, 40),
    o: (x) => x === null || o(x),
    thuoc: (x) => trong(x, ['lai', 'tyle', 'sut']),
    tc: (x) => trong(x, ['lai', 'tyle', 'sut']),
    doi: (x) => nguyen(x, 0, 9999),
    chot: o,
    dem: (x) => trong(x, ['dinh', 'sach', 'vung', 'minh']),
  }),
  tom: {
    y: 'Optimization means finding the best parameters by an objective function that balances risk and return. Grid search tries every set. Priority parameter search and hill climbing are faster but can miss the best one.',
    choi: 'Search a table of 175 parameter pairs with only 31 backtests: open single cells, test whole rows or columns, or use hill climbing, then lock in one pair.',
  },
  thuatNgu: {
    leodoi: ['Hill climbing', 'Start from one parameter set, test the sets right next to it, and step to the best of them. Stop when nothing nearby is better.'],
  },
  cauHoi: [
    {
      id: 'b34-ato-atc',
      text: 'Yesterday the VN30 contract closed at 1,200 points. The algorithm predicts that it will close at 1,164 today, down 3%, so it goes [[vitheban|short]] at the open and closes the position at the end of the day. The market opens at 1,150 and closes at exactly 1,164. How much does one contract make or lose?',
      options: [
        { id: 'lai-36', text: 'It makes 36 points, since both the direction and the size were right', why: 'Those 36 points are counted from yesterday’s close, a price you never traded at. You sold at 1,150, when the market had already fallen further than predicted.' },
        { id: 'lo-14', right: true, text: 'It loses 14 points, or 1.4 million VND', why: 'You sell at 1,150 and buy back at 1,164, so you lose 14 points at 100,000 VND each. The book says the algorithm “will make a profit if the prediction is correct” (p. 116), but only the move between the open and the close counts. It’s on the errata page.' },
        { id: 'hoa', text: 'It breaks even, because the price landed right on the prediction', why: 'That only shows the prediction was accurate. Your profit or loss runs from the price where you got in to the price where you got out, and those are 14 points apart.' },
      ],
    },
    {
      id: 'b34-tham-so-thu-ba',
      text: 'Your table has 25 values of N and 7 values of α. A colleague wants to add a third parameter with 10 values. One backtest takes 2 minutes, and you have one night, 10 hours. What do you do?',
      options: [
        { id: 'luoi', text: 'Grid search all of it. One more parameter should only take a little longer', why: 'The sets multiply, they don’t add up: 25 × 7 × 10 = 1,750 runs. At 2 minutes each that is more than 58 hours, and one night is only enough for 300.' },
        { id: 'uu-tien', right: true, text: 'Sweep one parameter at a time, then search around the good spot', why: 'Sweeping them one by one takes 25 + 7 + 10 − 2 = 40 runs, under an hour and a half. The rest of the night is enough to test the sets around it. The catch is that you might miss a peak somewhere far away.' },
        { id: 'ky', text: 'Rent more machines for all 1,750 sets. The more you try, the more you can trust the winner', why: 'The more sets you try on the same stretch of data, the more likely the winner just got lucky. Trying more doesn’t make it easier to trust.' },
        { id: 'bo-2', text: 'Drop N and α and tune only the third parameter, to keep it light', why: 'You’d be throwing out the two parameters that drive the algorithm just because they take time to run. Start with the ones that matter most. Nobody knows yet whether the new one matters at all.' },
      ],
    },
    {
      id: 'b34-co-gian',
      text: 'A threshold of α = 0.2% works well when the VN30 moves about 0.8% a day. This month it moves 2.4% a day, and the number of trades has shot up. Which fix will still work next month?',
      options: [
        { id: 'tay', text: 'Raise α to 0.6% this month and lower it again when things calm down', why: 'The 0.6% suits this month, but next month somebody has to sit down and guess again. You can’t backtest it either, because no rule says when to raise it and when to lower it.' },
        { id: 'tat', text: 'Stop the algorithm and restart it once the market is calm', why: 'No rule says what “calm” means, so any restart is a gut decision. You also sit out the very period that gives you the most new data.' },
        { id: 'ty-le', right: true, text: 'Set α to a quarter of the average daily move over the last few days', why: '0.2 ÷ 0.8 is a quarter, so when the market moves 2.4% a day, α goes to 0.6% by itself. You can backtest a rule like that on calm and wild periods alike. In the book this is the first step of optimizing (p. 115).' },
      ],
    },
  ],
};
