import { BAI } from './bai.js';
import { EN } from '../core/lang.js';

// [id, tên, trang đầu, trang cuối trong sách tiếng Việt, tên tiếng Anh, trang đầu, trang cuối trong sách tiếng Anh]
const RAW = [
  [1, 'Giao dịch thuật toán là gì', 2, 4, 'What algorithmic trading is', 2, 4],
  [2, 'Lợi thế của giao dịch thuật toán', 5, 9, 'Advantages of algorithmic trading', 5, 8],
  [3, 'Rủi ro của giao dịch thuật toán', 10, 11, 'Algorithmic trading risks', 9, 10],
  [4, 'Các thành phần của một hệ thống', 12, 13, 'Core components of a trading system', 11, 12],
  [5, 'Giao dịch bán tự động', 14, 15, 'Semi-automated trading', 13, 14],
  [6, '9 bước phát triển một thuật toán', 16, 20, 'The nine steps to develop an algorithm', 15, 19],
  [7, 'Hai nhóm thuật toán', 22, 24, 'Two types of algorithms', 22, 23],
  [8, 'Execution algorithm', 25, 28, 'Execution algorithms', 24, 27],
  [9, '6 thành phần của một thuật toán', 29, 30, 'Six components of a complete algorithm', 28, 29],
  [10, 'Thị trường cơ sở và phái sinh', 31, 33, 'Equity and derivatives markets', 30, 32],
  [11, 'Cách hình thành giả thuyết', 34, 36, 'How to construct a hypothesis', 33, 35],
  [12, 'Tổng quan các chiến lược', 37, 39, 'Trading strategy overview', 36, 38],
  [13, 'Market-neutral', 40, 43, 'Market-neutral strategy', 39, 42],
  [14, 'Price momentum', 44, 46, 'Price momentum strategy', 43, 45],
  [15, 'Mean reversion', 47, 49, 'Mean-reversion strategy', 46, 48],
  [16, 'Event-driven', 50, 52, 'Event-driven strategy', 49, 51],
  [17, 'Market making', 53, 54, 'Market-making strategy', 52, 53],
  [18, 'Scalping', 55, 56, 'Scalping strategy', 54, 55],
  [19, 'ETF front-running', 57, 59, 'ETF front-running strategy', 56, 57],
  [20, 'Arbitrage', 60, 62, 'Arbitrage strategy', 58, 60],
  [21, 'Grid', 63, 65, 'Grid strategy', 61, 63],
  [22, 'Smart beta', 66, 69, 'Smart-beta strategy', 64, 67],
  [23, 'Sniffing', 70, 72, 'Sniffing strategy', 68, 69],
  [24, 'Giao dịch công nghệ cao', 73, 75, 'High-tech algorithmic trading', 70, 71],
  [25, 'Behavioral finance', 76, 85, 'Behavioral finance', 72, 81],
  [26, 'Dữ liệu chuẩn', 88, 91, 'Standard data', 84, 86],
  [27, 'Data cleaning', 92, 94, 'Data cleaning', 87, 89],
  [28, 'Quản lý dữ liệu', 95, 98, 'Data management', 90, 93],
  [29, 'API giao dịch tại Việt Nam', 99, 101, 'Trading APIs in Vietnam', 94, 96],
  [30, 'Tìm nguồn dữ liệu nhanh nhất', 102, 104, 'Finding the fastest data source', 97, 99],
  [31, 'Triết lý của backtest', 106, 109, 'The philosophy of backtesting', 102, 104],
  [32, 'Những lỗi nghiêm trọng khi backtest', 110, 113, 'Critical mistakes in backtesting', 105, 108],
  [33, 'Module backtest', 114, 117, 'The backtesting module', 109, 112],
  [34, 'Tối ưu thuật toán', 120, 126, 'Optimizing an algorithm', 114, 119],
  [35, 'Tránh overfitting', 127, 132, 'Avoiding overfitting', 120, 125],
  [36, 'Đánh giá sau optimization', 133, 137, 'Post-optimization assessment', 126, 130],
  [37, 'Vì sao cần forward test', 140, 142, 'Why forward testing matters', 132, 134],
  [38, 'Paper trading', 143, 146, 'Paper trading', 135, 138],
  [39, 'Chạy thử với tài khoản nhỏ', 147, 149, 'Small account test', 139, 141],
  [40, 'Vận hành trong môi trường thật', 152, 155, 'Running in the real environment', 144, 146],
  [41, 'So với TWAP và VWAP', 156, 159, 'Measuring against TWAP and VWAP', 147, 150],
  [42, 'Implementation shortfall', 160, 163, 'Implementation shortfall', 151, 155],
  [43, 'Đánh giá return', 166, 169, 'Return rate', 158, 160],
  [44, 'Maximum drawdown (MDD)', 170, 173, 'Maximum drawdown', 161, 164],
  [45, 'Kelly criterion', 174, 178, 'Kelly criterion', 165, 169],
  [46, 'Tối ưu vốn', 180, 183, 'Capital optimization', 172, 175],
  [47, 'Tối ưu beta', 184, 186, 'Beta optimization', 176, 178],
  [48, 'Tận dụng dữ liệu giao dịch của mình', 187, 190, 'Learning from your own transaction data', 179, 181],
  [49, 'Pattern hay ngẫu nhiên', 192, 196, 'Patterns and randomness', 184, 188],
  [50, 'Có phải zero-sum game?', 197, 200, 'Is it a zero-sum game?', 189, 192],
  [51, 'Khi bạn nghi ngờ thuật toán của mình', 201, 203, 'When you doubt your algorithm', 193, 195],
  [52, '7 dấu hiệu lừa đảo', 204, 207, 'Seven signs of a scam', 196, 199],
  [53, 'Phần mềm bên thứ ba', 208, 211, 'Third-party software', 200, 203],
  [54, 'Có hợp với mọi người không?', 212, 214, 'Is it right for every trader?', 204, 206],
  [55, 'Cần gì để bắt đầu', 215, 218, 'How to become an algorithmic trader', 207, 210],
  [56, 'Học lập trình thế nào', 219, 222, 'How to learn programming', 211, 214],
  [57, 'Tổng quan Intel Center', 224, 225, 'Intel Center overview', 216, 217],
  [58, 'Dữ liệu khối ngoại', 226, 231, 'Foreign trading data', 218, 222],
  [59, 'Giá trị lũy kế của khối ngoại', 232, 235, 'Cumulative foreign trading value', 223, 226],
  [60, 'Tổng quan Algotrade Lab', 238, 240, 'Algotrade Lab overview', 228, 230],
  [61, 'Thuật toán SMA', 241, 243, 'The SMA algorithm', 231, 233],
  [62, 'Đăng ký API', 244, 245, 'Registering for an API', 234, 235],
  [63, 'Chạy thử Algotrade Lab', 246, 255, 'Running Algotrade Lab', 236, 245],
  [64, 'Cấu hình và giám sát SMA', 256, 260, 'Configuring and monitoring SMA', 246, 250],
];
export const LESSONS = RAW.map(([id, vi, a, b, en, c, d]) => ({
  id, name: EN ? en : vi, from: EN ? c : a, to: EN ? d : b, ready: id in BAI, minutes: BAI[id]?.phut ?? 7,
}));
export const lessonById = Object.fromEntries(LESSONS.map((l) => [l.id, l]));
export const readyLessons = LESSONS.filter((l) => l.ready);
// Số trang sách, theo đúng ấn bản của từng thứ tiếng: “tr. 5–9”, “pp. 5–8”.
// \u00a0: khoảng trắng không ngắt, để “tr.” không đứng cuối dòng còn số trang rớt xuống dòng dưới.
export const trang = (n) => (EN ? `${/[–,]/.test(String(n)) ? 'pp.' : 'p.'}\u00a0${n}` : `tr.\u00a0${n}`);
export const giuTrang = (s) => s.replace(/\b(tr|pp?)\. (?=[\dT])/g, '$1.\u00a0');
export const pagesOf = (l) => trang(l.from === l.to ? l.from : `${l.from}–${l.to}`);

// 12 chương: số La Mã, tên, bài đầu, bài cuối. Cuối chương có một trận boss.
export const CHUONG = [['I', 'Tổng quan', 1, 6, 'Overview'], ['II', 'Hình thành giả thuyết', 7, 25, 'Forming hypotheses'], ['III', 'Dữ liệu', 26, 30, 'Data'], ['IV', 'Backtest', 31, 33, 'Backtesting'],
  ['V', 'Optimization', 34, 36, 'Optimization'], ['VI', 'Forward test', 37, 39, 'Forward testing'], ['VII', 'Giao dịch thật', 40, 42, 'Real trading'], ['VIII', 'Tiêu chí đánh giá', 43, 45, 'Evaluation criteria'],
  ['IX', 'Chạy nhiều thuật toán', 46, 48, 'Multi-algorithm trading'], ['X', 'Thực tiễn', 49, 56, 'Algorithmic trading in practice'], ['XI', 'Intel Center', 57, 59, 'Intel Center'], ['XII', 'Algotrade Lab', 60, 64, 'Algotrade Lab']]
  .map(([so, vi, tu, den, en], i) => ({ so, ten: EN ? en : vi, tu, den, boss: `boss-${i + 1}`, coBoss: `boss-${i + 1}` in BAI }));
export const chuongCua = (so) => CHUONG.find((c) => c.so === so);
export const baiCua = (c) => LESSONS.filter((l) => l.id >= c.tu && l.id <= c.den).map((l) => l.id);

// Thứ tự học: hết bài của một chương thì tới trận boss của chương đó.
export const DUONG = CHUONG.flatMap((c) => [...LESSONS.filter((l) => l.ready && l.id >= c.tu && l.id <= c.den).map((l) => String(l.id)), ...(c.coBoss ? [c.boss] : [])]);
export function tiepTheo(id, xong) {
  const at = DUONG.indexOf(String(id)), quay = [...DUONG.slice(at + 1), ...DUONG.slice(0, Math.max(at, 0))];
  const n = quay.find((x) => !xong[x]?.done);
  if (!n) return null;
  if (!n.startsWith('boss-')) return { href: `#/bai/${n}`, chu: EN ? `Start lesson ${n}: ${lessonById[n].name}` : `Học bài ${n}: ${lessonById[n].name}` };
  const c = CHUONG[+n.slice(5) - 1];
  return { href: `#/boss/${n.slice(5)}`, chu: EN ? `Take on the chapter ${c.so} boss: ${BAI[n].ten}` : `Đánh trận boss chương ${c.so}: ${BAI[n].ten}` };
}
