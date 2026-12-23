// Text for the seven products and eight proposals. mo-phong.js works with ids and positions only, so keep the shape of chu.js.
export const NHOM = {
  nn: ['You decide, you place the order', 'The software only gives you information.'],
  dl: ['You decide ahead of time, it places the order', 'You set the condition. It watches and acts.'],
  mn: ['It picks the trade, you approve', 'It comes up with an order and waits for your OK.'],
  mm: ['It decides, it places the order', 'It keeps going when you’re not there.'],
};
// The book’s categories, pp. 13–14.
export const LOAI = {
  loc: 'Stock filter', datlich: 'Open/close position schedule', dexuat: 'Trading recommendation',
  thamso: 'Parameter configuration', nhieulop: 'Multi-asset class trading', tudong: 'Fully automated',
};
export const MAY = {
  san: { ten: 'Stock Hunter', rao: 'Scans 1,600 tickers and never sleeps', chu: 'Stock Hunter. Emails you a list every evening: the stocks whose profit has grown three quarters in a row.', sang: 'Last night’s list of 12 stocks is still sitting in your inbox.' },
  chan: { ten: 'Shield', rao: 'Guards your money every second', chu: 'Shield. You set the level in advance: if the price falls 7% below what you paid, it sells everything.', sang: 'At 9:42 the price hit your 7% level. It sold 1,000 shares, just as you had told it to.' },
  van: { ten: 'Advisor', rao: 'Calls the buy point to the minute', chu: 'Advisor. Sends you “Buy 1 contract at 1,250. Tap OK.” If you don’t tap, nothing happens.', sang: 'Three messages were waiting for your OK. All three have expired.' },
  lai: { ten: 'At the Wheel', rao: 'You’re always in the driver’s seat', chu: 'At the Wheel. Trades on its own all day. A slider lets you move the stop-loss while it runs.', sang: 'It sent 14 orders with the default stop-loss, since nobody touched the slider.' },
  doi: { ten: 'Tandem', rao: 'Two markets, one machine', chu: 'Tandem. When VN30 futures cost more than the basket of VN30 stocks, it buys the basket and sells the futures at the same moment.', sang: 'The two prices drifted apart twice. Both times, the orders for the two markets went out within the same second.' },
  da: { ten: 'Iron Will', rao: 'Steel discipline, zero emotion', chu: 'Iron Will. Runs by itself. To change a single number you have to backtest again and install a new version.', sang: 'It sent 9 orders, the same as any other day.' },
  den: { ten: 'Yellow Light', rao: 'Catches breakouts in the blink of an eye', chu: 'Yellow Light. Highlights stocks on your price board when they pass their 52-week high.', sang: 'Six stocks lit up yellow on the board. Nobody was looking.' },
};
export const HUONG = { mua: 'Buy', ban: 'Sell' };
export const DE_XUAT = [
  ['Monday 9:40', 'No big news this morning.'],
  ['Monday 13:55', 'People on the forums are urging each other to buy.'],
  ['Tuesday 10:20', 'The price jumped yesterday.'],
  ['Tuesday 14:05', 'No fresh news. Advisor’s last two trades both lost money.'],
  ['Wednesday 9:35', 'The papers say the market is “overheated.”'],
  ['Wednesday 13:40', 'An interest-rate decision is due at 14:00 today. Advisor doesn’t read the news.'],
  ['Thursday 10:10', 'The price fell hard yesterday after the rate news.'],
  ['Friday 9:50', 'Nothing big in the news.'],
];
