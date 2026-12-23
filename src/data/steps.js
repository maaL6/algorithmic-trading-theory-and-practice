import { EN } from '../core/lang.js';
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

// 9 bước theo Hình 02 (tr. 17, bản tiếng Anh tr. 16). “gate” là bước hình thoi: có thể bị trả về bước 1.
export const STEPS = (EN ? [
  { n: 1, name: 'Form a hypothesis', pages: '15',
    decide: 'Why should the price do what you expect? Pick a hypothesis and turn it into trading rules.',
    later: 'The hypothesis you pick here becomes the algorithm you carry through the other eight steps.' },
  { n: 2, name: 'Collect data', pages: '15',
    decide: 'What data do you need, where does it come from, and how fast does it have to be?',
    later: 'Slow data ruins a scalper’s fills. An algorithm that holds for a whole session needs complete, correct data more than fast data.' },
  { n: 3, name: 'Process data', pages: '17',
    decide: 'Which rows are missing, duplicated, abnormal or out of sync? Fix them or drop them?',
    later: 'An error you miss here can look exactly like profit in step 4.' },
  { n: 4, name: 'In-sample backtesting', pages: '17',
    decide: 'After taxes, fees and [[truotgia|slippage]], is the algorithm still making money?',
    later: 'The book wants at least 300 trades before you trust the numbers from this step.' },
  { n: 5, name: 'Optimization', pages: '17–18',
    decide: 'Which parameters do you keep: the single highest peak, or an area where the neighbors do well too?',
    later: 'An overfitted algorithm looks superb here. The bill arrives in the later steps.' },
  { n: 6, name: 'Out-of-sample backtesting', pages: '18',
    decide: 'Open the 30% of data you set aside. Does the result still look like step 5?',
    later: 'You get one honest look. Keep coming back and this data turns [[trongmau|in-sample]] as well.' },
  { n: 7, name: 'Paper trading', pages: '18',
    decide: 'Set your stop threshold before you start. Once it runs, you can’t change it.',
    later: 'For the first time the algorithm meets data nobody has seen, including you.' },
  { n: 8, name: 'Small account test', pages: '18–19',
    decide: 'Real money, but not much of it. Do orders fill the way they did on paper?',
    later: 'The book suggests about 2 months: enough trades and enough time to judge stability.' },
  { n: 9, name: 'Real trading', pages: '19',
    decide: 'How do you slice orders, how much cost do you accept, and when do you switch it off?',
    later: 'Every decision from steps 1 to 8 ends up in this [[duongvon|equity curve]].' },
] : [
  { n: 1, name: 'Hình thành giả thuyết', pages: '16',
    decide: 'Vì sao giá sẽ đi như bạn nghĩ? Chọn một giả thuyết rồi viết nó thành luật mua bán.',
    later: 'Giả thuyết bạn chọn ở đây chính là thuật toán sẽ theo bạn qua tám bước còn lại.' },
  { n: 2, name: 'Thu thập dữ liệu', pages: '18',
    decide: 'Bạn cần dữ liệu gì, lấy từ đâu, và cần nhanh tới mức nào?',
    later: 'Scalping mà dùng nguồn chậm thì lệnh khớp ở giá xấu. Còn thuật toán giữ vị thế cả phiên thì cần dữ liệu đủ và đúng hơn là nhanh.' },
  { n: 3, name: 'Xử lý dữ liệu', pages: '18',
    decide: 'Dòng nào bị thiếu, bị trùng, bất thường hay lệch giờ? Nên sửa hay nên bỏ?',
    later: 'Lỗi nào bạn bỏ sót có thể trông y hệt lợi nhuận khi chạy backtest ở bước 4.' },
  { n: 4, name: 'Backtest in-sample', pages: '18–19',
    decide: 'Sau khi trừ hết thuế, phí và [[truotgia|slippage]], thuật toán có còn lãi không?',
    later: 'Sách yêu cầu ít nhất 300 giao dịch thì các con số ở bước này mới đáng tin.' },
  { n: 5, name: 'Optimization', pages: '19',
    decide: 'Nên chọn bộ tham số nào: đỉnh cao nhất, hay một vùng mà các bộ xung quanh cũng tốt?',
    later: 'Nếu bị overfit, kết quả ở bước này sẽ rất đẹp, còn các bước sau mới là lúc bạn trả giá.' },
  { n: 6, name: 'Backtest out-of-sample', pages: '19',
    decide: 'Mở 30% dữ liệu đã để riêng. Kết quả có còn giống bước 5 không?',
    later: 'Bạn chỉ nên mở phần này một lần. Xem đi xem lại nhiều lần thì nó cũng thành dữ liệu [[trongmau|in-sample]].' },
  { n: 7, name: 'Paper trading', pages: '20',
    decide: 'Đặt ngưỡng dừng trước khi chạy, vì chạy rồi thì không sửa được nữa.',
    later: 'Đây là lần đầu thuật toán gặp dữ liệu mà chưa ai từng thấy, kể cả bạn.' },
  { n: 8, name: 'Chạy tài khoản nhỏ', pages: '20',
    decide: 'Bắt đầu dùng tiền thật, nhưng ít thôi. Lệnh có khớp giống như lúc paper trading không?',
    later: 'Sách gợi ý chạy khoảng 2 tháng, để có đủ số lệnh và đủ thời gian xem thuật toán có ổn định không.' },
  { n: 9, name: 'Giao dịch thật', pages: '20',
    decide: 'Chia lệnh thế nào, chấp nhận chi phí bao nhiêu, và khi nào thì dừng thuật toán?',
    later: 'Mọi quyết định từ bước 1 tới bước 8 cuối cùng đều hiện ra trên [[duongvon|equity curve]] này.' },
]).map((s) => ({ ...s, ...{
  1: { chapter: 'II', lessons: range(7, 25) }, 2: { chapter: 'III', lessons: [26, 29, 30] }, 3: { chapter: 'III', lessons: [27, 28] },
  4: { chapter: 'IV', lessons: [31, 32, 33], gate: true }, 5: { chapter: 'V', lessons: [34, 35], gate: true }, 6: { chapter: 'V', lessons: [36], gate: true },
  7: { chapter: 'VI', lessons: [37, 38], gate: true }, 8: { chapter: 'VI', lessons: [39], gate: true }, 9: { chapter: 'VII', lessons: [40, 41, 42] },
}[s.n] }));

// Sáu chương không phải là một bước. Tên chương lấy ở CHUONG (lessons.js) để khớp với sách.
export const SIDE = [
  { chapter: 'I', when: EN ? 'Before step 1' : 'Trước bước 1', lessons: range(1, 6) },
  { chapter: 'VIII', when: EN ? 'Used in every step from 4 to 9' : 'Dùng từ bước 4 tới bước 9', lessons: range(43, 45) },
  { chapter: 'IX', when: EN ? 'After step 9' : 'Sau bước 9', lessons: range(46, 48) },
  { chapter: 'X', when: EN ? 'Lessons from real trading' : 'Kinh nghiệm khi làm thật', lessons: range(49, 56) },
  { chapter: 'XI', when: EN ? 'A tour of the tool' : 'Giới thiệu công cụ', lessons: range(57, 59) },
  { chapter: 'XII', when: EN ? 'Write your own Python' : 'Tự viết code Python', lessons: range(60, 64) },
];

// Chương nằm ở đâu so với chín bước: “Bước 2 và 3 trong 9 bước”, hoặc lời ghi của chương đi kèm.
export const viTriChuong = (so) => {
  const buoc = STEPS.filter((s) => s.chapter === so).map((s) => s.n);
  if (!buoc.length) return SIDE.find((c) => c.chapter === so).when;
  return EN ? `${buoc.length > 1 ? 'Steps' : 'Step'} ${buoc.join(' and ')} of the nine` : `Bước ${buoc.join(' và ')} trong 9 bước`;
};
