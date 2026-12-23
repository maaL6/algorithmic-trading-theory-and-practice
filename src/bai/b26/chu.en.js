// Text for the trial run. Keep the structure of chu.js: mo-phong.js looks strings up by field name.
export const CHU_GOI = {
  TT: ['Market data', 'Sample: 09:20:05, filled at 1,251.8, volume 4 contracts, bid 1,251.7, ask 1,251.9'],
  BC: ['Financial statements', 'Sample: third quarter, revenue 820 billion VND, profit 64 billion, debt 310 billion'],
  CT: ['Dividends and bonus shares', 'Sample: ticker Q gives one bonus share for every share held, so the price halves on 1 October'],
  VM: ['Macroeconomic data', 'Sample: inflation, interest rates and exchange rates for September'],
  HH: ['Commodity prices', 'Sample: last night’s closing prices for oil, gold and coffee'],
  CS: ['Market indices', 'Sample: 14:00, VN-Index up 2.4% since yesterday'],
  NN: ['Foreign investor trades', 'Sample: yesterday foreign investors bought 120 billion VND more than they sold'],
  TH: ['Put-through trades', 'Sample: ticker S, 2 million shares, at a price the two sides agreed in private'],
  NB: ['Insider trades', 'Sample: a director of company R reports buying 500,000 shares'],
};

export const CHU_TT = {
  da: ['Momentum', 'Every minute, compare the VN30 futures price with its average over the last 20 minutes. Buy if it’s above the average, sell if it’s below, and close everything at 14:25.'],
  re: ['Low P/E', 'On the first day of each quarter, rank 100 stocks by [[pe|P/E]] and buy the 10 with the lowest. Hold them for three months.'],
  manh: ['Outperformers', 'At 14:00 every day, buy the stocks that are up more than the market as a whole. At the same time, [[vitheban|short]] VN30 futures to [[phongho|hedge]] the moves that the whole market shares.'],
};

export const KHONG = 'No data';
// Each row is [what the algorithm checks, the result]. thieu…, nham and xong are the closing remarks.
export const CHAY = {
  da: {
    gia: ['9:20. What is the VN30 futures price?', '1,251.8'],
    tb: ['What is the average of the last 20 minutes?', '1,250.4'],
    hon: ['The price is above the average', 'Buy 1 contract'],
    ra: ['It’s 14:25', 'Sell 1 contract to close the position'],
    thieuGia: 'Without prices the algorithm can’t work out the average, so it has no idea whether to buy or sell.',
    xong: 'All day long the algorithm asked the same question over and over: what’s the price now?',
  },
  re: {
    gia: ['What is Q’s price this morning?', '25,000 VND, down from 50,000 yesterday'],
    lai: ['How much does Q earn per share in a year?', '5,000 VND, from last quarter’s report'],
    peSai: ['Q’s P/E is 25,000 ÷ 5,000 = 5', 'Lowest of the 100 stocks'],
    muaQ: ['Order sent', 'Buy Q'],
    thuong: ['Is any stock giving out bonus shares today?', 'Q, one for every share held'],
    laiMoi: ['Q’s earnings per share, adjusted', '2,500 VND instead of 5,000'],
    peDung: ['Q’s P/E is 25,000 ÷ 2,500 = 10', 'Around the middle of the 100'],
    muaKhac: ['Order sent', 'Buy 10 stocks with a lower P/E than Q'],
    thieuGia: 'P/E is the price divided by the earnings. Without a price, there is nothing to divide.',
    thieuLai: 'P/E is the price divided by the earnings. Without the earnings the division can’t be done, and no price feed will tell you what a company earns.',
    nham: 'Nothing reported an error, yet the algorithm bought the wrong stock. Today every holder of one Q share received a second one for free, so the price was cut in half. Earnings per share should have been halved too, to 2,500 VND. The real P/E is still 10, and Q is no cheaper than it was yesterday.',
    xong: 'Q’s price halved only because there are now twice as many shares. The bonus share data told the algorithm so, and it didn’t fall for it.',
  },
  manh: {
    r: ['14:00. How much is R up since yesterday?', '+2.1%'],
    chiSo: ['How much is the whole market up?', '+2.4%'],
    boR: ['R trails the market by 0.3 percentage points', 'Skip R'],
    muaS: ['S is up 3.0%, ahead of the market by 0.6 points', 'Buy S, short VN30 futures'],
    thieuGia: 'Without prices for the individual stocks, there is nothing to compare.',
    thieuChiSo: 'R is up 2.1%, which looks strong. But if the whole market were up 3%, R would be one of the weak ones. With no index to compare against, the algorithm bought nothing.',
    xong: 'R rose 2.1% and was still turned down, because the market as a whole rose 2.4%. You can only see that if you have the index.',
  },
};
