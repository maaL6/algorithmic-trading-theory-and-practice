// Text inside the Python code and the tests. Same keys as chu.js.
// Class, function and variable names are identical in both versions. Only comments, printed text and test names differ.
export const CODE = {
  n: 'how many prices to average',
  nho: 'the bot’s own memory',
  boQua: 'No price this step, skipping',
  chuaDu: 'too few prices for an average',
  hoi: 'ask the exchange, don’t rely on memory',
};

// Python’s str.format fills the braces.
export const SAN_NOI = {
  quaHan: 'No price after {timeout} seconds',
  lenhSai: 'send() needs "BUY" or "SELL", and at least 1 contract',
};

export const TEST = {
  treo: 'hung at step {n}',
  dung: 'stopped at step {n} by {loi}',
  songDu: 'survived all 26 steps, holding {giu}',
  bo: ', left with a position of {giu}',
  caNgay: 'all {n} steps, position between {a} and {b}',
  som: 'Only 19 prices so far: number of orders sent',
  somGoiY: 'With fewer than 20 prices there is no 20-price average, so the bot has nothing to decide on yet.',
  trungBinh: 'Price 200, then 100 nineteen times, then 101 and 90: position after the last two steps',
  trungBinhGoiY: 'Average exactly the last 20 prices, including the one you just got. At 101 the average is 100.05, so the bot has to buy. At 90 it has to sell.',
  mang: 'Network down from step 21 to 25, price 101 at step 26',
  mangGoiY: 'If there is no price, skip the step. Don’t crash and don’t wait forever. Carry on once prices come back.',
  tuChoi: 'The buy order at step 21 is rejected, then the price falls to 90: position over the last three steps',
  tuChoiGoiY: 'If the buy didn’t go through, there is nothing to sell. Selling anyway opens a short position nobody asked for.',
  chayLai: 'The whole {n}-step day you just watched',
};
