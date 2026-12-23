import { mang, nguyen, so, theo, trong } from '../kiem.js';

const may = (m) => m !== null && typeof m === 'object' && Object.keys(m).length === 3 && so(m.tre, 0.2, 5) && trong(m.loai, ['tt', 'gh']) && typeof m.canh === 'boolean';

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, ['khong', 'it', 'nua', 'mot']),
  kiemVan: theo({ ghep: (x) => typeof x === 'boolean', dot: (x) => mang(x, may, 60), nop: (x) => nguyen(x, 0, 60) }),
  tom: {
    y: 'A small account tests your assumptions: how late orders fill, how much worse the price is, how many signals turn into trades, and whether the system stays up. A few dozen trades say little about profit.',
    choi: 'Compare each real trade with paper trading on the same day, adjust the setup until all four checks pass, then see what happens at 100 contracts.',
  },
  cauHoi: [
    {
      id: 'b39-tru-ca-hai',
      text: 'A colleague writes the fill-price function for paper trading: every order fills at the current price minus 0.3 points. In real life, every buy and every sell fills 0.3 points worse. After one round trip, a buy followed by a sell, how far off is paper trading?',
      options: [
        { id: 'dung', text: 'Not at all. Slippage is deducted both times', why: 'Subtracting is right for the sell. On the buy it means you pay less, so slippage ends up working in your favor.' },
        { id: 'ba', text: '0.3 points too good per round trip', why: 'That is half of it. On the buy, the function forgets the extra 0.3 points you pay and also gives you 0.3 points you never had.' },
        { id: 'sau', right: true, text: '0.6 points too good per round trip', why: 'You buy 0.3 lower and sell 0.3 lower, the two cancel out, and paper trading behaves as if there were no slippage at all. In real life you lose 0.3 on the buy and 0.3 on the sell. The function should add slippage to a buy and subtract it from a sell.' },
        { id: 'xau', text: '0.3 points too bad per round trip', why: 'Nothing gets deducted twice here. The buy is recorded at a better price than you really pay, so the result can only come out too good.' },
      ],
    },
    {
      id: 'b39-do-lai',
      text: 'A small account has made 40 trades. Paper trading already deducts 0.15 points of slippage and still makes 0.4 points per trade. Measured on the real trades, slippage is 0.5 points. What do you do?',
      options: [
        { id: 'them', text: 'Make 40 more trades before deciding', why: 'Forty trades already measure slippage quite well, because it hardly depends on where the price goes. You would be paying to measure something you already know.' },
        { id: 'von', text: 'Add capital so the profit covers the slippage', why: 'You pay slippage on every contract, so trading more of them doesn’t shrink it. Bigger orders usually fill at even worse prices.' },
        { id: 'chay', text: 'Move to the main account, since some profit is left', why: 'What’s left is 0.05 points, less than one 0.1-point tick. If your assumption is off by a little more, you are losing money.' },
        { id: 'sua', right: true, text: 'Stop, backtest with 0.5 points, then decide', why: 'The gap is 0.35 points, more than the 0.3 the book allows (p. 140). The real profit is only 0.4 − 0.35 = 0.05 points per trade, so either the slippage has to come down or the idea needs more work.' },
      ],
    },
    {
      id: 'b39-sap-giua-lenh',
      text: 'Over 20 sessions the system was up 99.2% of the time, better than the book’s 99%. The missing 0.8% is a single 38-minute crash, and it happened while you were holding a [[vithe|position]]. Are you ready for the main account?',
      options: [
        { id: 'len', text: 'Yes, 99.2% is above the bar', why: 'The average hides the frightening part: for 38 minutes you held a position and nobody could cut the loss. You do need 99%, but it isn’t enough on its own.' },
        { id: 'chua', right: true, text: 'No, you need a way to close positions in a crash', why: 'With 100 contracts, a 5-point move against you in those 38 minutes costs 50 million VND. Build that first, then test again, and pull the plug on purpose at least once.' },
        { id: 'nua-von', text: 'Yes, but with half the capital to be safe', why: 'Half the capital cuts the loss in half and leaves the problem exactly where it was.' },
        { id: 'bo', text: 'Never. A system that crashed once will crash again', why: 'Every system goes down sooner or later. What you need is to know in advance what happens to your position when it does.' },
      ],
    },
  ],
};
