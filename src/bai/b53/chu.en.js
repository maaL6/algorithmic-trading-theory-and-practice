// Names of the four modules, and what each one takes with ready-made software (san) or your own code (py). Same keys as chu.js.
export const TEN_KHOI = {
  gia: { ten: 'Live prices', san: 'Buy a data package and plug it in', py: 'Connect to the API price stream yourself' },
  thu: { ten: 'Backtesting', san: 'Results within a few hours', py: 'Write your own backtesting module' },
  tin: { ten: 'Live signals', san: 'Reuse the formula you backtested', py: 'Rewrite the formula in Python' },
  lenh: { ten: 'Sending orders', san: 'Sends an order as soon as there is a signal', py: 'Reads the account, then sends the order' },
};
