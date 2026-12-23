// Text inside the simulation and the Python code. Same keys as chu.js.
// Function names, variables and dict keys are identical in both versions. Only docstrings, comments and test names differ.
export const TEN_CHO = { vang: 'Quiet stock', dong: 'Busy futures' };

export const CODE = {
  mau: `The simulated broker calls this every time a new price arrives.

    order: {"side": "BUY" or "SELL", "price": 1199.5, "remaining": 3, "placed_at": 100}
    tick: {"price": 1199.4, "volume": 10, "time": 104}

    Return the number of contracts filled on this tick, or 0 if there is no fill.
    Canceled orders are never passed in.`,
  coTruoc: 'this price came before the order',
  chiCham: 'only a touch, our turn may not have come',
};

export const TEST = {
  xuyen: 'Buy at 1199.5, price drops to 1199.4',
  cham: 'Buy at 1199.5, price only touches 1199.5',
  chamGoiY: 'At exactly that price, the people ahead of you in the queue get filled first.',
  motPhan: 'Price drops to 1199.3, but only 2 contracts trade on this tick',
  giaCu: 'Price 1198.0 is from second 99, the order is from second 100',
  giaCuGoiY: 'An order can’t be filled at a price from the past.',
  cungGiay: 'Price 1198.0 is from second 100, the same second as the order',
  cungGiayGoiY: 'You can’t tell whether this price came before or after the order, so it doesn’t count.',
  ban: 'Sell at 1199.5, price rises to 1199.6',
  banChuaToi: 'Sell at 1199.5, price is 1199.5, then 1199.2',
};
