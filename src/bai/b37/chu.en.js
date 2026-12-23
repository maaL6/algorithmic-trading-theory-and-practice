// Words of the simulation: market regimes, the four kinds of data and the seven cards. Same keys as chu.js.
export const TEN = { len: 'rising', xuong: 'falling', ngang: 'sideways' };
export const NGAN = { len: 'up', xuong: 'down', ngang: 'flat' }; // labels under the bars, very narrow on a phone
export const NHOM = {
  trong: ['In-sample', 'Used to write and tune the rules'],
  sach: ['Out-of-sample past', 'Already happened, but had no say in the rules'],
  toi: ['Future data', 'Hadn’t happened yet when the rules were locked'],
  lo: ['Looks clean, but leaked', 'The rules were written with the answer in hand'],
};
export const THE = {
  chinh: ['Prices from years 1 to 7, used to pick the number of days in the average', 'Data you tuned on only tells you how well the rules fit the past.'],
  mai: ['Prices from tomorrow morning on, with the rules locked tonight', 'Tonight nobody knows these prices, and neither do you.'],
  sua: ['The last three weeks of paper trading, except that this morning you changed 12 days to 10', 'You changed the rules after seeing those three weeks, so they are in-sample now. For a real forward test, start counting again from today.'],
  ket: ['Prices from years 8 to 10, set aside at the start and never opened', 'This is the best test the past can give you, but you only have one, and it is only good for one look.'],
  nho: ['Prices from years 8 to 10, never backtested, but you remember the crash in year 9 and added a rule to dodge it', 'The algorithm hasn’t seen year 9. You have, so the rule was still written with the answer in hand.'],
  taikhoan: ['The next two months of a small account trading one contract, with the rules unchanged', 'Real money or paper, it is future data as long as the rules were locked beforehand.'],
  chong: ['The second half of year 7, which sits in both the in-sample and the out-of-sample part', 'When the two parts overlap, the test already contains answers from the tuning.'],
};
