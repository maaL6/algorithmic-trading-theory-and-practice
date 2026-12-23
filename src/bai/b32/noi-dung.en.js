import { theo, trong } from '../kiem.js';

const bat = (x) => typeof x === 'boolean';
const loi = (x) => trong(x, ['khop', 'thanh', 'nhin', 'toc']);

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, ['con25', 'con20', 'am5', 'am30']),
  // chang 1: fees and slippage only. chang 2: the second report, dau is the first line that was fixed.
  // Six switches: phi, truot, thanh, toc are on once the cost is counted; nhin, khop are on while the mistake is still there.
  kiemVan: theo({ chang: (x) => trong(x, [1, 2]), phi: bat, truot: bat, nhin: bat, khop: bat, thanh: bat, toc: bat, q: (x) => trong(x, [1, 100, 500]), mau: (x) => trong(x, ['coc', 'hop']), dau: (x) => x === null || loi(x), xong: bat, chamPhi: bat }),
  tom: {
    y: 'Five common mistakes make a backtest report look better than real life: overfitting, forgetting fees, forgetting slippage, assuming any size will fill, and assuming you are the fastest.',
    choi: 'Deduct fees and slippage from a report that shows a 25% profit, then find the line of code that fakes the most profit in a second report.',
  },
  cauHoi: [
    {
      id: 'b32-it-vong',
      text: 'Algorithm P makes 40 round trips a year and earns 0.30% on each one before costs. Algorithm T makes 400 and earns 0.15% on each. [[chiphihaichieu|A round trip costs]] 0.20%. Which one do you run?',
      options: [
        { id: 'p', right: true, text: 'P, which ends the year up about 4%', why: 'P keeps 0.30 − 0.20 = 0.10% per round trip, and 40 of those make 4%. T loses 0.05% each time, so 400 round trips lose 20%.' },
        { id: 't', text: 'T, because 400 × 0.15% is 60% and P only makes 12%', why: 'That 60% is before costs. The 400 round trips cost 400 × 0.20% = 80%, so T ends the year down 20%.' },
        { id: 't-them', text: 'T, raised to 800 round trips to spread the cost', why: 'You pay the full cost on every round trip, so there is nothing to spread. If each one loses money, twice as many lose twice as much.' },
        { id: 'khong', text: 'Neither, because costs eat all the profit in both', why: 'That’s true for T. P still earns 0.10% more than it pays on every round trip, so it ends the year with a small profit.' },
      ],
    },
    {
      id: 'b32-gia-dong-cua',
      text: 'Someone sends you [[kiemthu|backtest]] code that runs on daily data: “if close[t] > close[t-1], buy at open[t] and sell at close[t].” Fees and [[truotgia|slippage]] are fully deducted, yet the [[duongvon|equity curve]] still shoots straight up. What do you change?',
      options: [
        { id: 'ke-tiep', right: true, text: 'Buy at open[t+1] and sell at close[t+1]', why: 'You only know day t’s close at the end of the day, and by then its open is hours in the past. This code buys in the morning using the afternoon’s price. Move the trade to the next day and it only uses what you know when you place the order.' },
        { id: 'phi-gap', text: 'Triple the fees to be on the safe side', why: 'Higher fees flatten the curve a little, but the algorithm still knows how the day will end. The problem is when it gets its prices.' },
        { id: 'day', text: 'Buy at low[t], which is more realistic', why: 'When the price is at its low, nobody knows yet that it will be the low of the day. This change makes the look-ahead bias worse.' },
        { id: 'them-nam', text: 'Leave the code alone and test a few more years', why: 'More data helps when you suspect luck. This algorithm cheats every single day, so more years only pile up more fake profit.' },
      ],
    },
    {
      id: 'b32-khong-ai-ban',
      text: 'A backtest buys 5 billion VND of one stock within a minute. On a full day, that stock trades only 2 billion. The report still says the whole order filled at one price and shows 30% a year. What do you do?',
      options: [
        { id: 'chan', right: true, text: 'Cap the order size at what really trades, then rerun', why: 'Nobody was there to sell you 5 billion VND of it, so this order exists only in the code. The 30% means nothing at that size. A much smaller account might do fine, but you have to run it again to know.' },
        { id: 'tru-them', text: 'Take off another 1% for slippage and use the number', why: 'Slippage means you got the shares at a worse price. Here you wouldn’t get most of them at all, so whatever you take off, you’re still counting profit on shares you never owned.' },
        { id: 'bo', text: 'Drop the algorithm, because the idea is wrong', why: 'You can’t tell that yet. The mistake is in the order size. With 50 million VND, the same idea might still work.' },
        { id: 'ca-ngay', text: 'Spread the order over the day to get all 5 billion', why: 'Everyone together trades only 2 billion in a day. However you spread it, you can’t collect 5 billion, and your own buying would push the price up.' },
      ],
    },
  ],
};
