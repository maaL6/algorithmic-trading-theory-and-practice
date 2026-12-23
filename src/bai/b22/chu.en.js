// Text inside the Python code and the tests. Same keys as chu.js.
// Function and variable names are identical in both versions. Only docstrings, comments and test names differ.
export const CODE = {
  mau: 'pe is a dict {ticker: P/E}. Return a dict {ticker: weight}.',
  reDau: 'cheapest first',
  datDau: 'highest P/E first',
  diem: 'Score each stock from its own P/E only. A loss scores 0.',
  tienMat: 'every company has a loss: stay in cash',
};

export const TEST = {
  tong: 'The book’s table: the five weights add up',
  thuTu: 'The book’s table: a lower P/E gets a bigger weight',
  thuTuCan: 'five numbers in falling order from A to E',
  tinE: 'E’s P/E goes from 15 to 40: biggest change among A, B, C and D',
  tinECan: 'at most 0.1, which is 10 percentage points',
  loE: 'E has a loss and a P/E of -3: weight of E',
  loConLai: 'E has a loss: weights of the other four',
  loConLaiCan: 'none below zero, adding up to 1',
  loHet: 'All five companies have a loss: total weight',
  loHetGoiY: 'If nothing is worth buying, stay in cash. Every weight should be 0.',
};
