// Names of the five jobs, the two algorithms and why work gets redone. The weeks live in mo-phong.js. Same keys as chu.js.
export const CHU_VIEC = {
  tt: { ten: 'Define the algorithm', y: 'What it trades, which data it uses and how often it decides.' },
  kho: { ten: 'Build the database', y: 'Past prices, volume and financial statements, all cleaned.' },
  api: { ten: 'Connect the trading API', y: 'So the system can place orders, cancel them and check your balance.' },
  gia: { ten: 'Get real-time prices', y: 'So new prices reach the system during the trading session.' },
  so: { ten: 'Keep an order log', y: 'Every order, its fill price and the reason behind it.' },
};
export const CHU_KIEU = {
  ps: { ten: 'Short-term futures', y: 'It trades VN30 futures a few times a day and holds each position for only a few minutes.',
    vi: { kho: 'You stored end-of-day stock prices, but this algorithm needs every single trade in the VN30 contract.', api: 'You connected a stock account, and now you need a derivatives account as well.', gia: 'Your prices arrive once a minute, but it needs every single trade.' } },
  quy: { ten: 'Quarterly stock picks', y: 'Every quarter it picks the 20 stocks with the best profit growth and holds them until the next one.',
    vi: { kho: 'You stored prices, but this algorithm needs years of financial statements from about a thousand companies.', api: 'You connected a derivatives account, and now you have to switch to a stock account.', gia: 'It decides once every three months, so it has no use for second-by-second prices.' } },
};
