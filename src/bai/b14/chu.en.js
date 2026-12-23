// Words and date format for the candlestick chart. Lessons 15 and 16 use nen.jsx too, so they also read these.
const THANG = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export default {
  phien: (ngay) => ngay,
  mo: 'open', cao: 'high', thap: 'low', dong: 'close',
  // Takes '28/3' and returns '28 Mar'. Anything else comes back unchanged.
  ngay: (d) => String(d).replace(/^(\d+)\/(\d+)$/, (_, n, t) => `${n} ${THANG[t - 1]}`),
};
