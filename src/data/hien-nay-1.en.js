// Trading rules and costs, checked on 23 December 2026. English edition of hien-nay-1.js.
// Same keys, same so, bai, url, ngayNguon and chac as the Vietnamese file. Only the wording and the book pages differ: trang is the page in the English edition.
export default {
  // ---------- Taxes and fees ----------
  'thue-ban-co-phieu': {
    chuDe: 'Tax on selling stocks',
    bai: [10, 18, 32, 41, 42, 55],
    sach: 'One combined figure of 0.35% covers taxes and two-way fees on stocks. The tax isn’t shown separately', trang: '31',
    nay: 'The seller pays a tax of 0.1% of the sale value, even when selling at a loss. The buyer pays nothing. New rules that apply from 1 July 2026 keep the same rate.',
    so: 0.001, // share of the sale value, sell side only
    nguon: 'Decree 253/2026/ND-CP, Article 54, Official Gazette no. 402', url: 'https://congbaocdn.chinhphu.vn/180507251028987904/2026/7/16/469959-1784171413_v1_1784174315_signed.pdf',
    ngayNguon: '2026-07-16', xem: '23 Dec 2026', chac: 'cao', ghiChu: '',
  },
  'thue-phai-sinh': {
    chuDe: 'Tax on trading futures contracts',
    bai: [10, 17, 32, 34, 38, 50, 55, 64],
    sach: 'One combined figure of 0.12% covers taxes and two-way fees on derivatives. The tax isn’t shown separately', trang: '31, 106',
    nay: 'You pay tax on every buy and every sell, whether you win or lose. The formula is 0.1% × price × 100,000 VND × margin rate ÷ 2. With a 17% margin rate, that is about 0.0085% of the contract value each way.',
    so: 0.000085, // share of the contract value, each way = 0.001 × 0.17 ÷ 2
    nguon: 'Tap chi Kinh te - Tai chinh, on Circular 87/2026/TT-BTC', url: 'https://thuehaiquan.tapchikinhtetaichinh.vn/chung-khoan-phai-sinh-chiu-thue-tncn-0-1-theo-tung-lan-chuyen-nhuong-161188.html',
    ngayNguon: '2026-07-08', xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'Based on the article and a summary by EY. The full text of the circular hasn’t been read. The example DNSE gives (2,000 points, 17,000 VND of tax each way) matches the formula with VSDC’s 17% rate. The 0.0085% is our own calculation and will change whenever VSDC changes the margin rate.',
  },
  'phi-hnx-phai-sinh': {
    chuDe: 'Exchange fee on the VN30 contract',
    bai: [10, 32, 34, 38, 50, 64],
    sach: 'Not shown separately. It is part of the 0.12% two-way figure', trang: '106',
    nay: '2,700 VND per contract each time you buy or sell.',
    so: 2700, // VND, one contract, one way
    nguon: 'SSI service price list', url: 'https://www.ssi.com.vn/khach-hang-ca-nhan/bieu-phi/bieu-gia-dich-vu-giao-dich-chu-dong',
    ngayNguon: '2025-10-10', xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'Read in the fee schedules of SSI, PHS, DNSE and VPS, and all four agree. The figure hasn’t been found in the text of Decision 1541/QD-BTC itself.',
  },
  'phi-vsdc-phai-sinh': {
    chuDe: 'Clearing fee on the VN30 contract, paid to the clearing house VSDC',
    bai: [10, 32, 34, 38, 50, 64],
    sach: 'Not shown separately. It is part of the 0.12% two-way figure', trang: '106',
    nay: '2,550 VND per contract each time you buy or sell. Before the market moved to the KRX system in 2025, this fee depended on how many contracts you held overnight.',
    so: 2550, // VND, one contract, one way
    nguon: 'DNSE guide to derivatives', url: 'https://hdsd.dnse.com.vn/san-pham-dich-vu/sp-giao-dich-chung-khoan-phai-sinh/faq-phai-sinh',
    ngayNguon: null, xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'The PHS fee schedule says the same. The figure hasn’t been found in the text of Decision 1541/QD-BTC itself.',
  },
  'phi-vsdc-quan-ly-ky-quy': {
    chuDe: 'Monthly fee the clearing house VSDC charges for holding your margin',
    bai: [32, 38, 50],
    sach: 'This fee isn’t mentioned', trang: '106',
    nay: '0.0024% a month on the accumulated margin balance, with a minimum of 100,000 VND and a maximum of 1,600,000 VND per account per month. On a small account, the 100,000 VND minimum can be more than the trading fees.',
    so: 100000, // VND a month, the minimum
    nguon: 'PHS derivatives fee schedule', url: 'https://www.phs.vn/san-pham-dich-vu/bieu-phi-giao-dich-chung-khoan-phai-sinh-27',
    ngayNguon: null, xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'It isn’t clear whether the minimum is charged in a month when you keep no margin at VSDC. Ask your broker before you put this fee into a simulation.',
  },
  'phi-ctck-phai-sinh': {
    chuDe: 'Brokerage fee on the VN30 contract',
    bai: [10, 29, 32, 34, 38, 50, 64],
    sach: 'Not shown separately. It is part of the 0.12% two-way figure', trang: '106',
    nay: 'SSI charges 2,000 VND per contract each way if you place your own orders online and trade fewer than 100 contracts a day. DNSE charges 1,000 VND.',
    so: 2000, // VND, one contract, one way (SSI online, fewer than 100 contracts a day)
    nguon: 'SSI service price list', url: 'https://www.ssi.com.vn/khach-hang-ca-nhan/bieu-phi/bieu-gia-dich-vu-giao-dich-chu-dong',
    ngayNguon: '2025-10-10', xem: '23 Dec 2026', chac: 'vua',
    ghiChu: 'Only a few brokers were checked, so this isn’t a market average. SSI drops to 1,500 VND for 100 to 300 contracts a day and to 500 VND above 300. The VPS schedule that applies from 21 November 2024 says 500 VND, and it isn’t clear whether that still holds.',
  },
  'tong-phi-phai-sinh-mot-vong': {
    chuDe: 'Total taxes and fees for one round trip in the VN30 contract',
    bai: [10, 17, 32, 34, 38, 50, 64],
    sach: 'Total transaction fees in both directions are about 0.12% of trading value, as of 3 June 2022', trang: '106',
    nay: 'With SSI, a round trip at 1,705 points costs about 43,500 VND per contract, or 0.43 points. That is 0.026% of the contract value, or 0.15% of the margin you put up. Slippage comes on top.',
    so: 0.43, // index points, both ways, before slippage
    nguon: 'Added up from SSI’s price list, the tax and the VSDC fee', url: 'https://www.ssi.com.vn/khach-hang-ca-nhan/bieu-phi/bieu-gia-dich-vu-giao-dich-chu-dong',
    ngayNguon: '2025-10-10', xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'The sum: 2 × (14,492.5 tax + 2,700 exchange + 2,550 VSDC + 2,000 SSI) = 43,485 VND. At another index level, the cost in points = 2 × (points × 0.000085 + 0.0725). The book’s 0.12% was most likely divided by the margin and not by the contract value. That is our inference: p. 107 equates 0.7 points with 0.25%, which only works if you divide by the margin.',
  },
  'phi-moi-gioi-co-phieu': {
    chuDe: 'Brokerage fee on stocks',
    bai: [10, 18, 29, 32, 41, 42],
    sach: 'Not shown separately. It is part of the 0.35% two-way figure, an undated estimate from brokers’ fee tables', trang: '31',
    nay: 'SSI charges 0.15% each way if you place your own orders online, and 0.25% to 0.35% if you order through its staff.',
    so: 0.0015, // share of the traded value, each way (SSI online)
    nguon: 'SSI service price list', url: 'https://www.ssi.com.vn/khach-hang-ca-nhan/bieu-phi/bieu-gia-dich-vu-giao-dich-chu-dong',
    ngayNguon: '2025-10-10', xem: '23 Dec 2026', chac: 'vua',
    ghiChu: 'Only SSI’s own schedule was read directly. The TCBS and VNDIRECT sites block automated reading, so the rate of about 0.1% often quoted online isn’t confirmed.',
  },
  'tong-phi-co-phieu-mot-vong': {
    chuDe: 'Total taxes and fees for one round trip in stocks',
    bai: [10, 18, 22, 32, 41, 42],
    sach: 'Taxes and two-way fees come to 0.35%', trang: '31',
    nay: 'About 0.40% if you place your own orders at SSI: a 0.15% fee when you buy, 0.15% when you sell, plus the 0.1% tax on the sale. Buy 10 million VND of stock, sell it at the same price, and you are still down about 40,000 VND.',
    so: 0.004, // share of the one-way value, full round trip, before slippage
    nguon: 'Added up from SSI’s price list and the 0.1% tax', url: 'https://www.ssi.com.vn/khach-hang-ca-nhan/bieu-phi/bieu-gia-dich-vu-giao-dich-chu-dong',
    ngayNguon: '2025-10-10', xem: '23 Dec 2026', chac: 'vua',
    ghiChu: 'At a broker that charges 0.1% each way, the total falls to 0.30%. The book’s 0.35% corresponds to a fee of 0.125% each way.',
  },

  // ---------- Settlement, same-day selling, short selling ----------
  'chu-ky-thanh-toan': {
    chuDe: 'How soon you can sell a stock you just bought',
    bai: [10, 17, 18],
    sach: 'You wait up to 1.5 days before you can sell a stock you just bought (T+1.5)', trang: '30–31',
    nay: 'Same as in the book, except that the official name is T+2. Stock you buy today arrives on the morning of the second business day after that, and you can sell it from that afternoon’s session.',
    so: 2, // business days
    nguon: 'VSDC, Clearing and Settlement page', url: 'https://vsdc.vn/vi/sd/XAz40d2Q-9j569TvBgLQaQ',
    ngayNguon: null, xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'The VSDC page confirms T+2 but gives no time of day. The “before 13:00” cutoff comes from 2022 press reports about the rules of that time. Those rules were replaced in 2023, and the new version hasn’t been read.',
  },
  'ban-trong-ngay': {
    chuDe: 'Buying and selling a stock on the same day',
    bai: [17, 18],
    sach: 'Stocks are tied to the T+1.5 rule, while derivatives trade T+0, within the same day', trang: '53',
    nay: 'Still not possible with stocks. In December 2026, the head of VSDC said that intraday trading, and selling shares that haven’t reached your account yet, were still only being considered. Futures contracts can be bought and sold within the day.',
    so: null,
    nguon: 'CafeF, quoting the chairman of VSDC', url: 'https://cafef.vn/chu-tich-vsdc-nghien-cuu-giao-dich-chung-khoan-xuyen-trua-188261218132845388.chn',
    ngayNguon: '2026-12-18', xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'Circular 120/2020/TT-BTC (Article 10) already has a framework for this but leaves the launch date to the State Securities Commission. In June 2026, the press quoted VSDC as saying the second half of 2027 or 2028 was most likely.',
  },
  'ban-khong': {
    chuDe: 'You can’t short stocks in Vietnam yet',
    bai: [5, 11, 12, 13, 14, 21, 25],
    sach: 'Describes a strategy of short-selling stocks that are falling', trang: '36',
    nay: 'You can’t short stocks in Vietnam yet. You can only sell shares that are already in your account. The regulations contain a framework for it, but it hasn’t been put into practice. To profit from falling prices, you have to sell futures contracts.',
    so: null,
    nguon: 'Consolidated text of Circular 120/2020/TT-BTC, Articles 7 and 11', url: 'https://hethongphapluat.com/van-ban-hop-nhat-44-vbhn-btc-dde8f2f2e3619556c294496cfd238420.html',
    ngayNguon: null, xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'The consolidated text that was read dates from 2025. That it isn’t in practice yet also rests on what the chairman of VSDC said on 18 December 2026 (CafeF).',
  },

  // ---------- Tick size, lots, price limits ----------
  'buoc-gia-hose': {
    chuDe: 'Tick size of stocks on the HOSE exchange',
    bai: [21, 42],
    sach: 'In the VIC example, prices just above 60,000 VND move in steps of 100 VND', trang: '153–154',
    nay: 'The tick size is 10 VND for stocks below 10,000 VND, 50 VND from 10,000 to 49,950 VND, and 100 VND from 50,000 VND up. The book’s example still holds.',
    so: 100, // VND, for prices from 50,000 VND
    nguon: 'HOSE trading rules (copy hosted by Vietstock)', url: 'https://static2.vietstock.vn/vietstock/2025/4/29/20250429_20250429___hose___quy_dinh_giao_dich_dang_website_hose.pdf',
    ngayNguon: '2025-04-26', xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'ETF certificates and covered warrants always use a 10 VND tick. HNX and UPCoM use 100 VND for stocks.',
  },
  'lo-chan': {
    chuDe: 'How many shares you can put in one HOSE order',
    bai: [8, 42, 54],
    sach: 'TWAP is widely used on Vietnamese blue chips, with volumes of fewer than 1,000 shares every 2 seconds', trang: '27',
    nay: 'A regular order must be a multiple of 100 shares, with a maximum of 500,000 shares per order. To trade between 1 and 99 shares, you place a separate odd-lot order.',
    so: 100, // shares
    nguon: 'HOSE trading rules (copy hosted by Vietstock)', url: 'https://static2.vietstock.vn/vietstock/2025/4/29/20250429_20250429___hose___quy_dinh_giao_dich_dang_website_hose.pdf',
    ngayNguon: '2025-04-26', xem: '23 Dec 2026', chac: 'cao', ghiChu: '',
  },
  'bien-do-hose': {
    chuDe: 'How far a HOSE stock can move in one day',
    bai: [16, 27, 49],
    sach: 'A stock on HOSE can rise or fall by at most 7% in a day', trang: '186',
    nay: 'Still ±7% from the reference price. On a stock’s first trading day, or when it returns after a suspension of at least 25 sessions, the limit is ±20%.',
    so: 0.07, // share of the reference price
    nguon: 'HOSE trading rules (copy hosted by Vietstock)', url: 'https://static2.vietstock.vn/vietstock/2025/4/29/20250429_20250429___hose___quy_dinh_giao_dich_dang_website_hose.pdf',
    ngayNguon: '2025-04-26', xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'When prices are rounded to the tick size, the ceiling is rounded down and the floor is rounded up.',
  },
  'bien-do-hnx': {
    chuDe: 'How far an HNX stock can move in one day',
    bai: [27],
    sach: 'Uses the ceiling and floor prices to catch bad data but gives no number', trang: '89',
    nay: 'It is ±10% through 23 December 2026. From 28 December 2026, HNX stocks move to HOSE and come under its ±7% limit. When you clean older data for these tickers, you still need ±10%.',
    so: 0.10, // share of the reference price, only for data up to 23 December 2026
    nguon: 'Dan tri', url: 'https://dantri.com.vn/kinh-doanh/gan-300-co-phieu-hnx-sang-hose-tu-2812-nhung-thay-doi-nha-dau-tu-can-biet-20261211213749278.htm',
    ngayNguon: '2026-12-12', xem: '23 Dec 2026', chac: 'cao', ghiChu: '',
  },
  'bien-do-upcom': {
    chuDe: 'How far a UPCoM stock can move in one day',
    bai: [27],
    sach: 'Uses the ceiling and floor prices to catch bad data but gives no number', trang: '89',
    nay: 'It is ±15% from the reference price.',
    so: 0.15, // share of the reference price
    nguon: 'QuantVN, overview of tick sizes and price limits', url: 'https://quantvn.com/blog/buoc-gia-bien-do-co-phieu-va-phai-sinh/',
    ngayNguon: '2026-12-20', xem: '23 Dec 2026', chac: 'vua',
    ghiChu: 'The source is an overview page that quotes brokers. The UPCoM rules themselves haven’t been read.',
  },
  'bien-do-phai-sinh': {
    chuDe: 'How far the VN30 contract can move in one day',
    bai: [27, 61, 63, 64],
    sach: 'Gives no number. It only says that buy orders go in at the ceiling and sell orders at the floor', trang: '232',
    nay: 'It is ±7% from the reference price, which is the previous session’s daily settlement price.',
    so: 0.07, // share of the reference price
    nguon: 'HNX, specifications of the VN30 index futures contract', url: 'https://hnx.vn/vi-vn/huong-dan/chi-tiet-thu-tuc-36-65.html',
    ngayNguon: null, xem: '23 Dec 2026', chac: 'cao', ghiChu: '',
  },
  'chuyen-san-hnx-hose': {
    chuDe: 'All HNX stocks are moving to the HOSE exchange',
    bai: [26, 27, 40],
    sach: 'The data depends on the exchange: 10 bid and ask price levels on HNX and UPCoM, and 3 otherwise', trang: '84',
    nay: '23 December 2026 is the last session for stocks on HNX. They skip the sessions of 24 and 25 December, then trade on HOSE from 28 December 2026. HNX keeps derivatives, bonds and UPCoM.',
    so: null,
    nguon: 'Thoi bao Tai chinh Viet Nam, on Decision 122/QD-SGDCKVN', url: 'https://thoibaotaichinhvietnam.vn/chuyen-niem-yet-co-phieu-tu-hnx-sang-hose-hoan-tat-giao-dich-tai-hnx-vao-ngay-23-12-2026-208886.html',
    ngayNguon: '2026-12-22', xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'What HNX keeps comes from CafeF, 7 October 2026. When this was checked, 28 December was still in the future, so look again to see whether the move went ahead on schedule.',
  },

  // ---------- Trading hours and order types ----------
  'gio-giao-dich-hose': {
    chuDe: 'Trading hours for stocks on HOSE',
    bai: [2, 28, 48, 59],
    sach: 'The intraday chart in Figure 27 runs from 9:00 to 14:30 and leaves out the lunch break, 11:30 to 13:00', trang: '223',
    nay: 'From 9:00 to 9:15 the exchange collects orders and fills them all at one price, in a call auction known as ATO. Trading is continuous from 9:15 to 11:30 and from 13:00 to 14:30, 225 minutes in total. From 14:30 to 14:45 a second auction, ATC, sets the closing price.',
    so: 225, // minutes of continuous trading; 255 minutes with both auctions
    nguon: 'HOSE trading rules (copy hosted by Vietstock)', url: 'https://static2.vietstock.vn/vietstock/2025/4/29/20250429_20250429___hose___quy_dinh_giao_dich_dang_website_hose.pdf',
    ngayNguon: '2025-04-26', xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'Put-through trades run until 15:00. Trading through lunch is still only being studied (CafeF, 18 December 2026). DSC’s timetable from September 2026 still shows these hours.',
  },
  'gio-giao-dich-phai-sinh': {
    chuDe: 'Trading hours for the VN30 contract',
    bai: [2, 28, 34, 39, 48, 59, 63],
    sach: 'The sample code only accepts a start time between 09:00:00 and 14:30:00', trang: '238',
    nay: 'VN30 futures start 15 minutes before stocks. The opening auction (ATO) runs from 8:45 to 9:00, continuous trading from 9:00 to 11:30 and from 13:00 to 14:30, and the closing auction (ATC) from 14:30 to 14:45. Continuous trading adds up to 240 minutes.',
    so: 240, // minutes of continuous trading; 270 minutes with ATO and ATC
    nguon: 'VPBankS, rules for VN30 futures contracts', url: 'https://hdsd.vpbanks.com.vn/phai-sinh/quy-dinh-giao-dich-phai-sinh/quy-dinh-ve-hdtl-chi-so-vn30',
    ngayNguon: null, xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'The HNX site confirms that derivatives start 15 minutes before stocks and finish at the same time. DNSE and Shinhan give the same hours.',
  },
  'loai-lenh-co-so': {
    chuDe: 'Order types for stocks on HOSE',
    bai: [8, 9, 42, 54],
    sach: 'Suggests algorithms such as VWAP, TWAP or POV instead of market orders, to limit slippage', trang: '29',
    nay: 'An LO (limit order) names a price. ATO and ATC orders only work in the opening and closing auctions. The old market order, MP, has become MTL: it fills as much as it can, and whatever is left turns into an LO.',
    so: null,
    nguon: 'DNSE, FAQ on the KRX system for stocks', url: 'https://hdsd.dnse.com.vn/master/nhung-thay-doi-quan-trong-cua-he-thong-krx/faq-krx-thi-truong-co-so',
    ngayNguon: null, xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'Since KRX went live, ATO and ATC orders no longer go ahead of limit orders that entered the order book earlier to buy at the ceiling or sell at the floor.',
  },
  'loai-lenh-phai-sinh': {
    chuDe: 'Order types for the VN30 contract',
    bai: [34, 61, 63],
    sach: 'Enters with a limit order (LO) the moment a signal appears, priced at the ceiling to buy and at the floor to sell', trang: '232',
    nay: 'You can use LO, ATO, ATC and three kinds of market order: MTL (the unfilled part becomes an LO), MOK (fill everything or cancel everything) and MAK (fill what you can and cancel the rest). During the ATO and ATC auctions, you can’t change or cancel orders.',
    so: null,
    nguon: 'Shinhan Securities, derivatives trading rules', url: 'https://shinhansec.com.vn/uploads/notification/5__Quy_dinh_giao_dich_chung_khoan_phai_sinh_VI.pdf',
    ngayNguon: null, xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'ATO and ATC orders go ahead of limit orders, except for limit orders placed earlier to buy at the ceiling or sell at the floor.',
  },
  'lenh-atc-som': {
    chuDe: 'Whether an ATC order sent before 14:30 is accepted',
    bai: [63],
    sach: 'The sample code sends its ATC order from 14:29:50 on', trang: '244–245',
    nay: 'No reliable source found. Brokers all say that ATC orders belong to the 14:30 to 14:45 auction, but none of them says whether an order sent 10 seconds early is accepted or rejected. You would have to test it on a small account or ask your broker.',
    so: null,
    nguon: 'Shinhan Securities, derivatives trading rules', url: 'https://shinhansec.com.vn/uploads/notification/5__Quy_dinh_giao_dich_chung_khoan_phai_sinh_VI.pdf',
    ngayNguon: null, xem: '23 Dec 2026', chac: 'thap',
    ghiChu: 'This source only confirms the 14:30 to 14:45 window. It doesn’t answer the main question.',
  },
  'do-sau-so-lenh': {
    chuDe: 'How many price levels of the order book you can see',
    bai: [26, 36],
    sach: 'Market data shows 3 bid and ask price levels, or 10 on HNX and UPCoM', trang: '84',
    nay: 'No reliable source found. Documents about the KRX system only say that during the ATO and ATC auctions the price board shows the 3 best price levels. Nothing clear turned up about continuous trading.',
    so: null,
    nguon: 'Shinhan Securities, the old system compared with KRX', url: 'https://shinhansec.com.vn/uploads/notification/SSV_-_THE_DIFFERENCES_BETWEEN_THE_CURRENT_SYSTEM_AND_THE_KRX_SYSTEM__VN___28042025.pdf',
    ngayNguon: '2025-04-28', xem: '23 Dec 2026', chac: 'thap', ghiChu: 'Check the technical data documentation from the exchange or from the broker you use.',
  },

  // ---------- Futures contracts ----------
  'he-so-nhan-vn30': {
    chuDe: 'What one VN30 point is worth',
    bai: [13, 39, 48, 58, 64],
    sach: 'The example implies that one point of the VN30 contract is worth 100,000 VND', trang: '40',
    nay: 'It is indeed 100,000 VND per point. The newer VN100 contract uses the same multiplier.',
    so: 100000, // VND per index point, one contract
    nguon: 'HNX, specifications of the VN30 index futures contract', url: 'https://hnx.vn/vi-vn/huong-dan/chi-tiet-thu-tuc-36-65.html',
    ngayNguon: null, xem: '23 Dec 2026', chac: 'cao', ghiChu: '',
  },
  'buoc-gia-phai-sinh': {
    chuDe: 'Tick size of the VN30 contract',
    bai: [32, 39, 64],
    sach: 'Uses a gap of 0.3 points between the actual and the expected fill price as a warning level, without giving the tick size', trang: '140',
    nay: 'The tick size is 0.1 points, or 10,000 VND per contract. That makes the book’s 0.3 points equal to 3 ticks.',
    so: 0.1, // index points
    nguon: 'HNX, specifications of the VN30 index futures contract', url: 'https://hnx.vn/vi-vn/huong-dan/chi-tiet-thu-tuc-36-65.html',
    ngayNguon: null, xem: '23 Dec 2026', chac: 'cao', ghiChu: '',
  },
  'ky-quy-vn30': {
    chuDe: 'Initial margin rate for the VN30 contract',
    bai: [12, 13, 38, 45, 47, 60],
    sach: 'The example assumes a margin of 20% of the contract value', trang: '40',
    nay: 'VSDC, the market’s clearing house, requires 17% under its latest notice, in effect from 18 December 2026. On that figure alone, leverage tops out at about 5.9 times, but brokers usually ask for more margin.',
    so: 0.17, // share of the contract value
    nguon: 'VSDC, margin rate notice effective 18 December 2026', url: 'https://vsdc.vn/vi/ad/204054',
    ngayNguon: '2026-12-16', xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'The figure is in the Excel appendix attached to the notice. VSDC issues a new notice almost every month, so check again before you use it.',
  },
  'ky-quy-cong-ty': {
    chuDe: 'How much margin brokers ask for on the VN30 contract',
    bai: [13, 38, 45, 47, 60],
    sach: 'The default leverage on the Vietnamese derivatives market is 5', trang: '168',
    nay: 'Each broker sets its own rate. DNSE, for example, asks for 18.48%, more than VSDC’s 17%, which brings maximum leverage down to about 5.4 times.',
    so: 0.1848, // share of the contract value (DNSE)
    nguon: 'DNSE guide to derivatives', url: 'https://hdsd.dnse.com.vn/san-pham-dich-vu/sp-giao-dich-chung-khoan-phai-sinh/faq-phai-sinh',
    ngayNguon: null, xem: '23 Dec 2026', chac: 'vua',
    ghiChu: 'The rate comes from a worked example on DNSE’s site, on a page with no date. It differs from broker to broker and can change at any time.',
  },
  'tien-mo-mot-hop-dong': {
    chuDe: 'Money needed to open one VN30 contract',
    bai: [12, 13, 45, 60],
    sach: 'Advises depositing just enough to open one futures contract for the trial, without naming an amount', trang: '229',
    nay: 'The January 2027 contract closed at 1,705 points on 22 December 2026, so one contract was worth 170.5 million VND. A 17% margin is about 29 million VND. At DNSE it is about 31.5 million VND.',
    so: 28985000, // VND = 1,705 × 100,000 × 0.17
    nguon: 'Thoi bao Tai chinh Viet Nam, derivatives session of 22 December 2026', url: 'https://thoibaotaichinhvietnam.vn/chung-khoan-phai-sinh-ngay-22-12-chenh-lech-am-mo-rong-du-thi-truong-co-so-phuc-hoi-208869.html',
    ngayNguon: '2026-12-22', xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'The source gives the index level, and the amounts are our own calculation. If you deposit only the bare margin, even a small loss triggers a margin call, so ask your broker about its minimum before you open a position.',
  },
  'gioi-han-vi-the': {
    chuDe: 'Maximum number of VN30 contracts you can hold',
    bai: [46],
    sach: 'Explains how long and short positions offset each other in one account but gives no maximum', trang: '173',
    nay: 'An individual can hold up to 5,000 contracts, an organization 10,000, and a professional securities investor 20,000. A single order can’t exceed 500 contracts.',
    so: 5000, // contracts, individual investor
    nguon: 'MBS, trading rules for VN30 contracts', url: 'https://mbs.com.vn/files/uploads/2025/05/1.-Quy-dinh-giao-dich-hdtl-csvn30.pdf',
    ngayNguon: null, xem: '23 Dec 2026', chac: 'vua',
    ghiChu: 'The document is from May 2025, exact date unknown. SHS says the same, while BSC gives 20,000 for individuals. VSDC decides these limits, but no notice from 2026 was found.',
  },
  'hop-dong-moi-vn100': {
    chuDe: 'Which futures contracts Vietnam has today',
    bai: [57],
    sach: 'Treats the Vietnamese derivatives market as VN30F futures contracts and nothing else', trang: '30',
    nay: 'VN30 still has four contract months. There are now also futures on the VN100 index and on government bonds, but VN100 barely trades: 105 contracts a session in November 2026, against 215,369 for VN30.',
    so: 105, // VN100 contracts a session, November 2026 average
    nguon: 'Thoi bao Tai chinh Viet Nam', url: 'https://thoibaotaichinhvietnam.vn/giao-dich-hop-dong-tuong-lai-vn30-tang-hon-9-trong-thang-11-208100.html',
    ngayNguon: '2026-12-07', xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'According to news search results, VN100 futures started trading on 10 October 2025. The original page hasn’t been opened to confirm it.',
  },
  'ma-hop-dong': {
    chuDe: 'Ticker of the VN30 futures contract',
    bai: [34, 57, 61],
    sach: 'Uses the ticker VN30F1M for the nearest contract month', trang: '232',
    nay: 'Official tickers now follow a new format. The VN30 contract for January 2027, for example, is 41I1H1000. Many brokers still use VN30F1M as a short name, so before you call an API, check which ticker your broker accepts.',
    so: null,
    nguon: 'VSDC, appendix to the margin rate notice', url: 'https://vsdc.vn/vi/ad/204054',
    ngayNguon: '2026-12-16', xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'The tickers are in the Excel appendix. The ones for the March and June 2027 contract months don’t seem to follow the pattern, so take tickers from HNX or your broker.',
  },

  // ---------- Size of the market ----------
  'so-tai-khoan': {
    chuDe: 'Number of securities accounts in Vietnam',
    bai: [55],
    sach: '4.93 million brokerage accounts as of August 2022', trang: '209',
    nay: '14,666,355 accounts as of 30 November 2026, almost three times as many. One person can open several accounts, so the number of actual people is lower.',
    so: 14666355, // accounts
    nguon: 'Thoi bao Tai chinh Viet Nam, citing VSDC figures', url: 'https://thoibaotaichinhvietnam.vn/thi-truong-chung-khoan-co-hon-14-66-trieu-tai-khoan-giao-dich-208011.html',
    ngayNguon: '2026-12-04', xem: '23 Dec 2026', chac: 'cao', ghiChu: 'No figure was found for accounts that actually trade.',
  },
  'thanh-khoan-hose': {
    chuDe: 'Value of stocks traded per session on HOSE',
    bai: [59],
    sach: 'Divide one table of foreign trading thresholds by the other and you get about 25,000 billion VND a session, though the book doesn’t say what that number is', trang: '224',
    nay: 'In November 2026, HOSE averaged more than 15,054 billion VND a session. The figure swings a lot from month to month, so work out your thresholds again from the latest month.',
    so: 15054, // billion VND a session, HOSE, November 2026 average
    nguon: 'Bao Dau thau, HOSE figures', url: 'https://baodauthau.vn/hose-nha-dau-tu-nuoc-ngoai-ban-rong-hon-10267-ty-dong-trong-thang-11-post214662.html',
    ngayNguon: '2026-12-04', xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'The 25,000 billion VND is our inference from the two tables. The book doesn’t state it. In the same month, HNX added about 748 billion and UPCoM about 512 billion VND a session. No average for all of 2026 was found.',
  },
  'khoi-luong-vn30f': {
    chuDe: 'VN30 contracts traded per session',
    bai: [27, 32],
    sach: 'The average daily volume is around 200,000 contracts', trang: '89',
    nay: 'About the same today: 215,369 contracts a session in November 2026, and 227,663 a session over the first 11 months of the year.',
    so: 227663, // contracts a session, average over 11 months of 2026
    nguon: 'Thoi bao Tai chinh Viet Nam', url: 'https://thoibaotaichinhvietnam.vn/giao-dich-hop-dong-tuong-lai-vn30-tang-hon-9-trong-thang-11-208100.html',
    ngayNguon: '2026-12-07', xem: '23 Dec 2026', chac: 'cao', ghiChu: '',
  },
  'ty-trong-khoi-ngoai': {
    chuDe: 'How much of the trading comes from foreign investors',
    bai: [58, 59],
    sach: 'Foreign money is significant for a market of this size but makes up a small share of trading volume. No figures are given', trang: '218–219',
    nay: '12.46% of the value traded on HOSE in November 2026, counting both buys and sells. Foreign investors were net sellers that month, by more than 10,267 billion VND. In derivatives they made up only 3.45% of volume.',
    so: 0.1246, // share of the total value traded on HOSE, November 2026
    nguon: 'Sai Gon Giai Phong', url: 'https://www.sggp.org.vn/khoi-ngoai-ban-rong-hon-125500-ty-dong-can-be-do-von-noi-post885262.html',
    ngayNguon: '2026-12-05', xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'The 3.45% for derivatives comes from Thoi bao Tai chinh Viet Nam, 7 December 2026.',
  },
  'phan-loai-ftse': {
    chuDe: 'Frontier or emerging: how index provider FTSE Russell ranks Vietnam',
    bai: [58],
    sach: 'The market still has many technical barriers for foreign investors. Market classification isn’t mentioned', trang: '218–219',
    nay: 'FTSE Russell moved Vietnam up from frontier market to secondary emerging market on 21 September 2026. Vietnamese stocks are joining its indexes in stages: 10% in the first, with three more to follow in March, June and September 2027.',
    so: null,
    nguon: 'FTSE Russell, country classification update', url: 'https://www.lseg.com/content/dam/ftse-russell/en_us/documents/country-classification/ftse-country-classification-update-latest.pdf',
    ngayNguon: '2026-10-06', xem: '23 Dec 2026', chac: 'cao', ghiChu: '',
  },
  'phan-loai-msci': {
    chuDe: 'Frontier or emerging: how index provider MSCI ranks Vietnam',
    bai: [58],
    sach: 'The market still has many technical barriers for foreign investors. Market classification isn’t mentioned', trang: '218–219',
    nay: 'MSCI still classifies Vietnam as a frontier market. Its June 2026 review didn’t put the country on the watch list for an upgrade either.',
    so: null,
    nguon: 'VnExpress', url: 'https://vnexpress.net/viet-nam-khong-vao-danh-sach-theo-doi-nang-hang-cua-msci-5089220.html',
    ngayNguon: '2026-06-24', xem: '23 Dec 2026', chac: 'cao', ghiChu: '',
  },

  // ---------- Law ----------
  'quy-dinh-thuat-toan': {
    chuDe: 'Whether the law has rules for algorithmic trading',
    bai: [1, 40],
    sach: 'Laws and policies can change suddenly, and you then have to fine-tune the system', trang: '146',
    nay: 'No regulation written specifically for investors’ algorithmic trading was found. In October 2026, while reviewing amendments to the Securities Law, a National Assembly committee proposed putting this kind of trading under control and making sure a human can step in.',
    so: null,
    nguon: 'CafeF, on the review of the amended Securities Law', url: 'https://cafef.vn/bo-sung-quy-dinh-giao-dich-dien-tu-vao-luat-chung-khoan-188261017215710469.chn',
    ngayNguon: '2026-10-18', xem: '23 Dec 2026', chac: 'vua',
    ghiChu: 'Not finding one doesn’t prove there is none. Your broker may also set its own limits in the API terms, so read them before you run anything.',
  },
  'du-thao-api': {
    chuDe: 'Government rules on connecting to brokers’ APIs',
    bai: [4, 40, 62],
    sach: 'Laws and policies can change suddenly, and you then have to fine-tune the system', trang: '146',
    nay: 'Still only a draft. Since May 2026, the Ministry of Finance has been collecting comments on a circular about electronic trading. It covers the principles for opening APIs and the provider’s responsibilities. There is no news yet that the circular has been issued.',
    so: null,
    nguon: 'Thoi bao Tai chinh Viet Nam', url: 'https://thoibaotaichinhvietnam.vn/sua-quy-dinh-giao-dich-dien-tu-chung-khoan-de-bat-nhip-chuyen-doi-so-197542.html',
    ngayNguon: '2026-05-18', xem: '23 Dec 2026', chac: 'vua',
    ghiChu: 'The draft is meant to replace Circular 134/2017/TT-BTC. No source confirms where it stood in December 2026.',
  },
  'luat-chung-khoan-2026': {
    chuDe: 'The Securities Law as amended in 2026',
    bai: [40],
    sach: 'Laws and policies can change suddenly, and you then have to fine-tune the system', trang: '146',
    nay: 'The National Assembly passed the amended law on 13 November 2026, but it only takes effect on 1 March 2027. It leaves the rules on electronic trading to the Ministry of Finance and allows controlled trials of new technology.',
    so: null,
    nguon: 'Luat Nguyen, text of Law 26/2026/QH16', url: 'https://luatnguyen.vn/van-ban-phap-luat/luat-sua-doi-bo-sung-mot-so-dieu-cua-luat-chung-khoan-co-hieu-luc-tu-01-3-2027-4452.html',
    ngayNguon: null, xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'The dates of passage and effect match the Government Portal. The text that was read looks like the draft submitted for the vote and hasn’t been compared with the Official Gazette.',
  },
  'giay-phep-tu-van': {
    chuDe: 'Who is allowed to sell investment advice',
    bai: [52],
    sach: 'Scammers draw people into private Zalo or Telegram groups to collect “service fees”', trang: '198',
    nay: 'Only licensed securities companies and fund management companies may sell advice on buying and selling securities. Doing it without a license is prohibited. The State Securities Commission has fined a company for posting buy and sell recommendations on its website.',
    so: null,
    nguon: 'Tap chi Kinh te - Tai chinh, citing the State Securities Commission', url: 'https://tapchikinhtetaichinh.vn/canh-bao-tinh-trang-tu-van-chung-khoan-chui-tren-khong-gian-mang-154027.html',
    ngayNguon: '2026-04-18', xem: '23 Dec 2026', chac: 'cao',
    ghiChu: 'The legal basis is Article 12, Clause 4 of the 2019 Securities Law. Decree 155/2020 requires at least 10 billion VND of capital for the advisory business alone. Whether that amount was changed later hasn’t been checked.',
  },
  'quan-ly-tien-ho': {
    chuDe: 'Giving someone your money to trade',
    bai: [52],
    sach: 'Some scammers offer full “investment authorization,” and investors may never get their money back', trang: '198',
    nay: 'Under the Securities Law, managing an investment portfolio for clients is the business of a licensed fund management company. If someone offers to trade with your money, ask for that license first.',
    so: null,
    nguon: 'Securities Law 2019, Article 73', url: 'https://hethongphapluat.com/luat-chung-khoan-2019/chuong-6/muc-1',
    ngayNguon: null, xem: '23 Dec 2026', chac: 'vua',
    ghiChu: 'Read in the 2019 text on a legal reference site. Whether later amendments changed Article 73 hasn’t been checked.',
  },
};
