// Text inside the Python code and the tests. Same keys as chu.js.
// Class, method and variable names are identical in both versions. Only docstrings, comments and test names differ.
export const CODE = {
  lop: `The part of the code on pp. 241-245 that keeps track of the position, shortened.
    side: "BUY" when long, "SELL" when short, None with no position.
    qty: number of contracts held.
    pending: contracts ordered but not yet filled.`,
  gia: 'Runs on every tick.',
  khop: `Runs each time the exchange reports a fill. qty is the number just filled.
        A large order can be filled in several parts.`,
  cho: 'still waiting for a fill',
  dong: 'fill of a closing order',
  mo: 'fill of an opening order',
};

export const TEST = {
  mot: 'a buy signal sends exactly one order',
  motGoiY: 'How many arguments do the calls to send_order pass, and how many does it need?',
  hai: 'opening order not filled yet, signal still there: send nothing more',
  ba: 'stop-loss order not filled yet, price keeps falling: send nothing more',
  baGoiY: 'The code has to know that an order is still waiting.',
  bon: 'open 3 contracts, filled as 1 and then 2',
  bonGoiY: 'abs(0 - 1) is 1, and then abs(1 - 2) is 1 again.',
  nam: 'close 3 contracts, only 1 filled so far',
  namGoiY: 'You are still long 2 contracts, and profit still counts from the old entry price.',
  sau: 'short from 1040, price falls to 1036: buy back to close',
  buoi: 'a whole session with 3 contracts',
  buoiGoiY: 'mismatched_ticks counts the ticks where the code and the exchange disagree about the position.',
};
