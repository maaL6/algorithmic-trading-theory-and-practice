// Every word of the desk. Same keys as chu.js; only the wording differs.
export const GT = {
  'quan-tinh': { ten: 'Price momentum',
    y: 'Once price has clearly moved to one side, it tends to keep going.',
    luat: 'Buy if yesterday’s price was above its N-day average by more than the threshold, sell if it was below by more than the threshold. Close everything at the end of the session.',
    so: ['N, the number of sessions in the average', 'the deviation needed to enter'], hopVoi: 'trending', ky: 'sideways' },
  'hoi-quy': { ten: 'Mean reversion',
    y: 'When price strays far from its average, it tends to come back.',
    luat: 'Buy if yesterday’s price was below its N-day average by more than the threshold, sell if it was above by more than the threshold. Close everything at the end of the session.',
    so: ['N, the number of sessions in the average', 'the deviation needed to enter'], hopVoi: 'sideways', ky: 'trending' },
  luoi: { ten: 'Grid',
    y: 'Price swings around a level, so buy a bit more on every step down and sell a bit on every step up.',
    luat: 'Center the grid on the N-day average. Every step down buys another third of the capital, every step up sells a third. Positions stay open overnight and there is no stop-loss.',
    so: ['N, the number of sessions that set the center', 'the size of each step'], hopVoi: 'sideways', ky: 'trending' },
};

export const DAT = {
  'mot-lan': { ten: 'Send the whole order at once', y: 'Fast, but it eats deep into the order book and fills at worse prices.' },
  chia: { ten: 'Slice it and spread it out', y: 'Fills closer to the average price, but takes longer.' },
  cho: { ten: 'Place limit orders at a good price and wait', y: 'You get nice prices, but about a quarter of your signals never fill.' },
};

export const TIEU_CHI = {
  4: 'profitable after costs, with at least 300 trades',
  5: 'a [[sharpe|Sharpe ratio]] no lower than in step 4',
  6: 'a yearly return at least half of step 5’s',
  7: 'drawdown still inside the stop threshold you locked in',
  8: 'stop threshold not hit, and real costs no more than 0.3 points above what you assumed',
};
export const TEN_BUOC = { 4: 'in-sample backtest', 5: 'optimization', 6: 'out-of-sample backtest', 7: 'paper trading', 8: 'small account test', 9: 'real trading' };

// Short names of the decisions that change the results, for the list of attempts.
export const NGAN = { giaThuyet: 'hypothesis', loi: 'data errors', doTre: 'latency', cachDat: 'order placement', phi: 'assumed cost', chinh: 'tuning', boiDung: 'stop threshold', leverage: 'leverage' };
export const CHUA_RO = 'Too early to tell';

export const QD = {
  mucTuDong: { ten: 'Degree of automation', hoi: 'How automated is your desk?', o: {
    het: ['The system places every order', 'Whatever you measure is the algorithm’s own result.'],
    duyet: ['The system proposes, a person approves', 'Log the algorithm’s signals and the person’s decisions separately, or you can’t judge the algorithm.'] } },
  chotVong: { ten: 'Order-loop limit', hoi: 'After how many orders a minute should the system lock itself?', o: {
    5: ['5 orders a minute', 'Stops a loop early, but may lock by mistake in a busy market.'],
    20: ['20 orders a minute', 'Fewer false alarms, but a loop runs longer before it is caught.'] } },
  chotLo: { ten: 'Daily loss limit', hoi: 'How much can you lose in a day before the system locks itself?', o: {
    0.02: ['2% of capital', 'Tight. An ordinary bad day can trigger it.'],
    0.03: ['3% of capital', 'Somewhere in between.'],
    0.05: ['5% of capital', 'Loose. It rarely triggers by mistake, but it lets a real problem cost you more first.'] } },
  cachDat: { ten: 'Order placement', hoi: 'When a signal arrives, how does your desk place the order?', o: Object.fromEntries(Object.entries(DAT).map(([k, x]) => [k, [x.ten, x.y]])) },
  boNeu: { ten: 'I will drop this idea if', hoi: 'Write it down in advance: what would make you drop this idea?', o: {
    phi: ['It stops making money after fees and slippage', 'You will know at step 4.'],
    'ngoai-mau': ['It loses more than half its yearly return out-of-sample', 'You will know at step 6.'],
    sut: ['Drawdown goes past 1.5 times what the backtest showed', 'You can check from step 7 onward.'] } },
  giaThuyet: { ten: 'Hypothesis', hoi: 'Pick the hypothesis you will take through all nine steps', o: {
    'quan-tinh': [GT['quan-tinh'].ten, `${GT['quan-tinh'].y} Weak in a sideways market.`],
    'hoi-quy': [GT['hoi-quy'].ten, `${GT['hoi-quy'].y} Weak in a long trend.`],
    luoi: [GT.luoi.ten, 'Buy more on every step down, sell some on every step up. Weak when price keeps going one way.'] } },
  aiTra: { ten: 'Who pays you', hoi: 'Who is on the other side of your trades, and why do they lose out?', o: {
    cham: ['People who react slowly to news', 'Fits price momentum: news sinks in gradually, so the move goes on for a while.'],
    'qua-da': ['People who panic or get carried away', 'Fits mean reversion and grid: they push the price too far and it comes back.'],
    'chua-biet': ['I can’t answer that yet', 'An honest answer is fine. You can change it once you know.'] } },
  loi: { ten: 'Data errors left in', hien: (v) => (v ? `${v} ${v === 1 ? 'error' : 'errors'} not caught` : 'none') },
  duPhong: { ten: 'Backup data source', hoi: 'What happens if your main data source drops out mid-session?', o: {
    co: ['Switch to a second source automatically', 'Costs more, but you never trade blind.'],
    dung: ['Open nothing new and hold current positions', 'Cheaper, but you will miss some signals.'] } },
  doTre: { ten: 'Data latency', hoi: 'How late do prices reach your desk?', o: {
    0.5: ['Half a second', 'A fast source. It costs more and needs a server close to the exchange.'],
    2: ['2 seconds', 'What most people get.'],
    5: ['5 seconds', 'A free source that often lags when the market is busy.'] } },
  phi: { ten: 'Assumed cost per round trip', hoi: 'In your backtest, how much do you deduct for each round trip (one buy and one sell)?', o: {
    0: ['Nothing', 'Gives you the prettiest equity curve.'],
    0.25: ['0.25 points', 'Taxes and fees only, at this desk’s estimate. Current fee schedules come to more, about 0.43 points.'],
    0.95: ['0.95 points', 'Taxes, fees and the 0.7 points of slippage the book uses.'],
    1.5: ['1.5 points', 'Leaves some room for surprises.'] } },
  chinh: { ten: 'Tuning method', hoi: 'How far do you tune the parameters?', khac: 'One pair you picked on the map', o: {
    vung: ['One pair, middle of a stable area', 'The pair whose neighbors do well too.'],
    dinh: ['One pair, the highest peak', 'The pair with the best Sharpe of all 175.'],
    thu: ['A separate pair for each weekday', 'Five pairs, each the most profitable for its day.'],
    muoi: ['A separate pair for each weekday and market regime', 'Ten pairs, the closest fit to the past.'] } },
  boiDung: { ten: 'Stop threshold', hoi: 'At what multiple of step 5’s maximum drawdown do you stop the algorithm?', o: {
    1: ['1x', 'Tight. A healthy algorithm can easily be stopped by mistake.'],
    1.5: ['1.5x', 'Somewhere in between.'],
    2: ['2x', 'Loose. If it really is broken, finding out costs you more.'] } },
  cachDungLai: { ten: 'Use of profits', hoi: 'When you make money, what do you do with it?', o: {
    rut: ['Withdraw it', 'Trading capital stays the same, and so does your risk in money terms.'],
    kep: ['Leave it in to compound', 'Capital grows over time, and drawdowns grow with it in money terms.'] } },
  doiChuan: { ten: 'Benchmark', hoi: 'What do you compare your desk with?', o: {
    'phi-rui-ro': ['The deposit rate (risk-free rate)', 'Fits an algorithm that opens and closes within the day, long and short.'],
    vnindex: ['VN-Index', 'Fits an algorithm that only buys and holds stocks.'] } },
  leverage: { ten: 'Leverage', hoi: 'How much leverage does step 9 run with?', hien: (v) => (v === 1 ? 'No leverage' : `${v}x`), o: {
    1: ['No leverage', 'Profits and losses are on your own capital only.'],
    1.09: ['1.09x', 'Half Kelly for the typical desk in lesson 45.'],
    2.17: ['2.17x', 'Full Kelly for the typical desk in lesson 45. Every drop is more than twice as deep too.'] } },
  vungBeta: { ten: 'Allowed beta range', hoi: 'With several algorithms running, how far may the combined beta drift?', o: {
    hep: ['0.8 to 1.2', 'The range the book recommends.'],
    rong: ['0.5 to 1.5', 'Acceptable to the book. Fewer signals get blocked, but a shock hits harder.'] } },
  luatNghiNgo: { ten: 'When you doubt the algorithm', hoi: 'Your gut says the algorithm is about to fail, but it hasn’t hit any threshold. What do you do?', o: {
    so: ['Write it in the idea log and let it run', 'Your doubt becomes a hypothesis for the next round of development.'],
    tay: ['Close part of the position by hand', 'From then on, the results are no longer the algorithm’s.'] } },
};
