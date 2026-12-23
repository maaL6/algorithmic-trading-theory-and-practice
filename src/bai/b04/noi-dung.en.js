import { mang, theo, trong } from '../kiem.js';

const VIEC = ['tt', 'kho', 'api', 'gia', 'so'];
const thuTu = (x) => mang(x, (y) => trong(y, [...VIEC, 'deu']), 5) && new Set(x).size === x.length && (!x.includes('deu') || x.length === 1);

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 8,
  kiemPhieu: (g) => trong(g, ['api', 'kho', 'tt', 'deu']),
  kiemVan: theo({ xong: (x) => mang(x, thuTu, 50), dang: thuTu }),
  tom: {
    y: 'The algorithm decides what every other part looks like, from the database to the API and real-time prices, so define it first. The database and the order log hardly matter today, but you can’t keep growing without them.',
    choi: 'You have 26 weeks and five jobs to do on your own. Put them in order, decide whether to skip any, then see where you stand two years later.',
  },
  cauHoi: [
    {
      id: 'b04-gia-dau',
      text: 'Your algorithm day-trades VN30 futures based on world oil prices. Your broker’s API only carries domestic prices. What do you look for first?',
      options: [
        { id: 'nguon-dau', right: true, text: 'An oil price source with past and real-time data in one time zone', why: 'Brokers don’t have this kind of data, so you have to get it elsewhere. You need past prices to backtest and real-time prices to trade. The clocks on both sides have to match, or your backtest will “know” the oil price in advance.' },
        { id: 'them-api', text: 'A broker with a faster API', why: 'A faster API still only carries domestic prices. What the algorithm needs and you don’t have is the oil price.' },
        { id: 'ami', text: 'Charting software such as AmiBroker, which takes care of the data for you', why: 'AmiBroker charts and backtests whatever data you load into it. You’d still have to find it a source of oil prices.' },
        { id: 'chay-truoc', text: 'Nothing yet. Backtest without oil prices and add them later', why: 'Without oil prices you are backtesting a different algorithm. Its results say nothing about your original idea.' },
      ],
    },
    {
      id: 'b04-ban-chua-lap-trinh',
      text: 'A friend who can’t code wants to know whether “buy when the price crosses above its 20-day [[sma|moving average]]” is worth following on VN30 futures. What do you suggest?',
      options: [
        { id: 'tu-xay', text: 'Learn Python, then build the database, the API connection and the order log', why: 'That is months of work for a question you can answer in days. If the rule fails its first backtest, the whole system was for nothing.' },
        { id: 'co-san', right: true, text: 'Use ready-made charting and backtesting software, and build nothing yet', why: 'The rule only uses prices. That is technical analysis, which AmiBroker and MetaTrader already handle (p. 11). Building your own can wait until the rule looks worth following.' },
        { id: 'goi-dat', text: 'Buy the most expensive data package so the backtest can be trusted', why: 'A 20-day moving average only needs closing prices, which are close to free. The expensive package sells detail this rule never uses.' },
        { id: 'tien-that', text: 'Open an account and trade it by hand for a few weeks with real money to find out fast', why: 'The rule gives only one or two buy signals a month. A few weeks means a few trades, and luck alone could explain a win or a loss. Your friend could lose money and still have no answer.' },
      ],
    },
    {
      id: 'b04-mua-du-lieu',
      text: 'Your algorithm makes a decision every 5 minutes. Should you pay 3 million VND a month for a price feed that is 0.2 seconds faster, or use the prices that come with your broker’s API?',
      options: [
        { id: 'mua', text: 'Buy it now, because faster data always beats slower data', why: 'With 300 seconds between decisions, 0.2 seconds will hardly ever change one. The 36 million VND a year is gone for certain.' },
        { id: 'ca-hai', text: 'Buy it for cross-checking, because you need at least three price sources', why: 'You compare sources to catch bad prices, and the backup can be a free one. Being 0.2 seconds faster does nothing for that.' },
        { id: 'kem-api', right: true, text: 'Use the prices from the API, log the latency, then decide', why: 'Prices from a broker’s API are normally free, with wide coverage and low latency (p. 12). Log the real latency. If it ever starts costing you money, you’ll have the numbers to decide with.' },
        { id: 'viet-c', text: 'Use the prices from the API, but rewrite everything in C to make up for it', why: 'C is worth the effort when you compete in milliseconds. For one decision every 5 minutes, Python is more than fast enough.' },
      ],
    },
  ],
};
