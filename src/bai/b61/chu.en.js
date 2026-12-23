// Text inside the Python code and the tests. Same keys as chu.js.
// Function and variable names are identical in both versions. Only docstrings, comments and test names differ.
export const CODE = {
  sma: `Average of the n newest prices. prices[-1] is the newest.
    Return None if there are fewer than n prices.`,
  signal: 'Return "BUY", "SELL" or None for the newest price.',
  chuaViet: 'not written yet',
  dong: `True if the position has to be closed. side is "BUY" (long) or "SELL" (short).
    take_profit and stop_loss are both positive, in points.`,
  dungN: 'exactly n prices, the oldest is P(t-n+1)',
};

export const TEST = {
  sau: 'sma: six prices from 1040 to 1045, n = 5',
  dungYen: 'sma: price stays at 1040, n = 20',
  dungYenGoiY: 'If the price never changes, the average has to equal that price.',
  thieu: 'sma: 4 prices first, then 5 prices, n = 5',
  xuong: 'signal: price crosses from above to below',
  len: 'signal: price comes up from below and lands exactly on the SMA',
  lenGoiY: 'The buy rule says the price is greater than or equal to the SMA.',
  vanTren: 'signal: price falls but stays above the SMA',
  votThem: 'signal: price was already above the SMA and now jumps',
  votThemGoiY: 'Compare the previous price with the previous SMA, not with the current one.',
  chuaCo: 'signal: too few prices for an SMA on the previous tick',
  long: 'should_close: long from 1040, price at 1039, 1037, 1044',
  short: 'should_close: short from 1040, price at 1037, 1043, 1036',
  shortGoiY: 'When you are short, a falling price is a profit and a rising price is a loss.',
};
