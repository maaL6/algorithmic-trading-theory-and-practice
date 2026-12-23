// Part 3 of the lesson: reads the written hypothesis, catches words that can’t be measured and asks for numbers.
// These rules are for English. doc-phieu.js holds the Vietnamese ones and exports the same names.
export const TEN_HIEU = { mot: 'Up more than 1% today', hai: 'Up more than 2% today', dinh: 'Closed above all of the last 20 sessions', lien: 'Up three sessions in a row' };

const MO_HO = ['good', 'great', 'nice', 'bad', 'strong', 'strongly', 'weak', 'sharply', 'early', 'late', 'big', 'large', 'small', 'high', 'low', 'fast', 'quickly', 'slow', 'slowly', 'soon', 'cheap', 'expensive', 'a lot', 'a bit', 'a little', 'a while', 'too long', 'too much', 'too many', 'reasonable', 'attractive', 'favorable', 'suitable', 'disappointing', 'complete', 'full', 'unusual'];
const O_KHONG_DOI_SO = ['good', 'great', 'nice', 'bad', 'strong', 'reasonable', 'attractive', 'favorable', 'suitable', 'disappointing'];
const chuan = (s) => ` ${s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}%.,<>≥≤]+/gu, ' ').replace(/[.,](?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim()} `;
const NGAN = '(session|day|week|month|quarter|year|hour|minute|bar|candle)', KY = '(sessions?|days?|weeks?|months?|quarters?|years?|hours?|minutes?|bars?|candles?|trades?|times?)';
const SO = '\\d[\\d.,]*%?', CHU_SO = `(${SO}|one|two|three|four|five|six|seven|eight|nine|ten)`;
const re = (x, c) => new RegExp(x, c);
// The words around it can make a vague word exact: “20-session high”, “the low of the last 5 days”, “open, high, low, close”, “as soon as”.
const TRUOC = { high: re(`( ${NGAN}| ${NGAN} s| yesterday| yesterday s| previous| open)$`), low: re(`( ${NGAN}| ${NGAN} s| yesterday| yesterday s| previous| high)$`), soon: / as$/ };
const SAU = { high: re(`^ (low |(of|in|over) (the )?((last|past|previous|prior) )?${CHU_SO} ${KY} )`), low: re(`^ (close |(of|in|over) (the )?((last|past|previous|prior) )?${CHU_SO} ${KY} )`), fast: /^ (s?ma\d*|line|average) /, slow: /^ (s?ma\d*|line|average) /, large: /^ caps? /, small: /^ caps? /, 'a lot': /^ of \d/ };
export function chuMoHo(s, ds = MO_HO) {
  const t = chuan(s);
  return ds.filter((w) => { let i = -1; while ((i = t.indexOf(` ${w} `, i + 1)) >= 0) if (!TRUOC[w]?.test(t.slice(0, i)) && !SAU[w]?.test(t.slice(i + w.length + 1))) return true; return false; });
}
// A name such as VN30F1M contains digits but is not a threshold. Drop it before counting numbers.
const boMa = (t) => t.replace(/ vn\s?30\w*| vn100\w*| f1m/g, ' ticker');
const soLuong = (t) => (t.match(/\d+([.,]\d+)*/g) ?? []).length;
const SO_SANH = /( (more|less|higher|lower|highest|lowest|greater|fewer|above|below|over|under|past|beyond|than|at least|at most|reach|reaches|hits|passes|exceeds|breaks|crosses) )|[<>≥≤]/;
const NGUONG = re(` (up|down|rises?|rose|gains?|gained|falls?|fell|drops?|dropped|loses?|losing|lost|loss|profit|drawdown|makes?|minus) (\\S+ ){0,3}?${SO} | ${SO} (\\S+ )?(gain|rise|drop|fall|loss|profit|drawdown) `); // “up 1%”, “lose 10% of capital”, “a 5% loss”
const CHUOI = re(` ${CHU_SO} ((up|down|losing|winning|consecutive|straight) )+${KY} | ${CHU_SO} (\\S+ )?${KY} (in a row|straight|running) `); // “three sessions in a row”
const MOC = / (higher|lower|above|below|over|under|past) (\S+ ){0,4}?(yesterday|previous session|previous day|previous close|prior session|prior day|prior close|day before|session before|last week|the open|opening price) /; // “higher than yesterday”
const doDuoc = (t) => (soLuong(t) > 0 && SO_SANH.test(t)) || NGUONG.test(t) || CHUOI.test(t) || MOC.test(t);
// “1 contract” and “10% of capital” say how much to trade. They don’t count as an entry condition.
const boCo = (t) => t.replace(re(` ${CHU_SO} (ticker )?(contracts?|shares?|lots?|million)(?= )| ${CHU_SO} (of|in) ((my|the|your|total) )*(capital|account|portfolio|equity)(?= )`, 'g'), '');
const PHAN_TRAM = re(` (up|down|rises?|rose|gains?|falls?|fell|drops?|dropped|jumps?|climbs?) ((by|more than|less than|over|above|at least) )*\\d[\\d.,]*% `);
const LUC = / (sessions?|days?|yesterday|today|minutes?|hours?|weeks?|months?|years?|open|opening|opens|close|closes|closing|average|reference|s?ma\d*|high|low|vwap|since) /;
const THOI_GIAN = re(` (after|for|within|hold) ((at most|up to|exactly) )?(a |${CHU_SO} )${KY} | (at|by|before|until) \\d{1,2} \\d\\d | (at|by|before|until) \\d{1,2} ?(am|pm|a m|p m) | (end|close) of (the |each )?(session|day|week) | (at|before|by) the close `);
const HOI = { good: 'How much counts as good?', bad: 'How much counts as bad?', strong: 'Strong by what percentage?', strongly: 'By what percentage?', 'a lot': 'How much is a lot?', disappointing: 'Which number would disappoint you?', complete: 'Which columns, and how many years?', great: 'Say who loses out, and why.' };

// A reason doesn’t always come with “because”: “they fear bigger losses,” “small investors panic and sell.”
const LY_DO = / (because|since|so|must|have to|has to|need to|needs to|forced|due|to|out of|fears?|fearing|afraid|scared|panic|panics|panicking|panicked|hurry|hurrying|rush|rushing|slow|slowly|late|lack|lacking|miss|missed|greed|greedy|think|believe|haven t|don t know) /;

export const O_PHIEU = [
  { id: 'duLieu', ten: 'The data you have', goc: 'Complete market data', mau: 'Closing price and volume per session for 100 stocks, 5 years',
    doi: (t) => [!/ (prices?|volumes?|close|closes|ohlcv?|statements?|reports?|earnings|profits?|revenue|order book|ticks?) /.test(t) && 'You haven’t said what the data contains. Prices, volume, financial statements?',
      !re(` ${CHU_SO} ${KY} (?!ohlcv?)| (from|since) (\\S+ ){0,3}?(19|20)\\d\\d `).test(t) && 'You haven’t said how far back it goes, for example “3 years.”'] },
  { id: 'vao', ten: 'When to get in, and how much', goc: 'Buy VN30F when the market is good', mau: 'Buy when volume is above 3 times its 20-session average and the price is up more than 2% from the previous session, 10% of capital per stock',
    doi: (t) => { const dk = boCo(t); return [!doDuoc(dk) ? 'You need a condition that can be measured, such as “closes up more than 1% from the previous session.”' : PHAN_TRAM.test(dk) && !LUC.test(dk) && 'Up or down from what? The opening price, or the previous session?',
      !/ (buy|buys|sell|sells|long|short) /.test(t) && 'You haven’t said whether to buy or sell.', !/ (contracts?|shares?|lots?|capital|account|portfolio|equity|million) /.test(t) && 'You haven’t said how much per trade. How many contracts, or what share of your capital?']; } },
  { id: 'ra', ten: 'When to get out, win or lose', goc: 'Sell when I’m up a lot, get out if things look bad', mau: 'Sell at a 6% profit, at a 3% loss, or after 10 sessions',
    doi: (t) => [!THOI_GIAN.test(t) && soLuong(t) < (/ (both|either way|each way|each side) /.test(t) ? 1 : 2) && 'You need one number for a profit and one for a loss, or a time to get out, such as “after 5 sessions.”'] },
  { id: 'aiTra', ten: 'Who loses out so that you can profit, and why', goc: 'Because this is a great strategy', mau: 'People who sell in a hurry to lock in a profit when news comes out, because they haven’t read all of it yet', nhe: true,
    doi: (t) => [!/ (people|person|traders?|investors?|funds?|foreigners|company|companies|institutions?|brokers?|banks?|shareholders|holders|buyers?|sellers?|manipulators|they|those) /.test(t) && 'You haven’t said who is on the other side.', !LY_DO.test(t) && 'The checker can’t find a reason why they lose out. If you gave one, reword it with “because.”', t.trim().split(' ').length < 5 && 'Write a little more, enough to cover both who and why.'] },
  { id: 'boNeu', ten: 'I will drop this idea if', goc: 'The results are disappointing', mau: 'After 300 trades, the average profit per trade is below 0.3% after fees',
    doi: (t) => [!doDuoc(t) && !(soLuong(t) > 0 && / (still|losing|negative|unprofitable|in the red|no profit|not profitable|t made) /.test(t)) && 'You need a threshold with a number, such as “loses more than 10% of capital.”'] },
];
// In the “who loses out” box, “good news” and “bad news” are facts, not praise.
const boTin = (s) => chuan(s).replace(/ (good|great|bad) (news|earnings)(?= )/g, ' $2');
// The rules for one box. soi() is what the learner sees: it also handles an empty box and a copied sample.
export function soiLuat(id, chu) {
  const o = O_PHIEU.find((x) => x.id === id);
  const ra = (o.nhe ? chuMoHo(boTin(chu), O_KHONG_DOI_SO) : chuMoHo(chu)).map((w) => `“${w}” can’t be measured. ${HOI[w] ?? 'Use a number instead.'}`);
  return [...ra, ...o.doi(boMa(chuan(chu))).filter(Boolean)];
}
export function soi(id, chu) {
  if (!chu.trim()) return ['This box is empty.'];
  if (chuan(chu) === chuan(O_PHIEU.find((x) => x.id === id).mau)) return ['This is the sample from a different idea. Write one for the idea on this page.'];
  return soiLuat(id, chu);
}
