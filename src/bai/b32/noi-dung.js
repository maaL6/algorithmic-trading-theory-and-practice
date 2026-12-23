import { theo, trong } from '../kiem.js';

const bat = (x) => typeof x === 'boolean';
const loi = (x) => trong(x, ['khop', 'thanh', 'nhin', 'toc']);

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, ['con25', 'con20', 'am5', 'am30']),
  // chang 1: chỉ có phí và trượt giá. chang 2: báo cáo thứ hai, dau là dòng được sửa đầu tiên.
  // Sáu công tắc: phi, truot, thanh, toc bật là đã tính vào; nhin, khop bật là còn lỗi. q: số hợp đồng. mau: phần trăm chia cho tiền cọc hay cả hợp đồng.
  kiemVan: theo({ chang: (x) => trong(x, [1, 2]), phi: bat, truot: bat, nhin: bat, khop: bat, thanh: bat, toc: bat, q: (x) => trong(x, [1, 100, 500]), mau: (x) => trong(x, ['coc', 'hop']), dau: (x) => x === null || loi(x), xong: bat, chamPhi: bat }),
  tom: {
    y: 'Năm lỗi hay gặp khiến báo cáo backtest đẹp hơn thực tế: overfitting, quên phí, quên slippage, coi như mua bao nhiêu cũng khớp và coi như máy mình nhanh nhất.',
    choi: 'Trừ dần phí và slippage vào một báo cáo lãi 25%, rồi tìm dòng code tạo ra nhiều lãi ảo nhất trong báo cáo thứ hai.',
  },
  cauHoi: [
    {
      id: 'b32-it-vong',
      text: 'Thuật toán P làm 40 round trip một năm, mỗi lần lãi 0,30% khi chưa trừ gì. Thuật toán T làm 400 round trip, mỗi lần lãi 0,15%. [[chiphihaichieu|Chi phí một round trip]] là 0,20%. Bạn cho thuật toán nào chạy?',
      options: [
        { id: 'p', right: true, text: 'P, cuối năm còn lãi khoảng 4%', why: 'Mỗi round trip của P còn 0,30 − 0,20 = 0,10%, nhân 40 lần là 4%. Với T thì mỗi round trip lỗ 0,05%, nhân 400 lần là lỗ 20%.' },
        { id: 't', text: 'T, vì 400 × 0,15% là 60%, còn P chỉ được 12%', why: '60% mới là lãi gộp. Làm 400 round trip thì phải trả 400 × 0,20% = 80% chi phí, nên cuối năm T lỗ 20%.' },
        { id: 't-them', text: 'T, và tăng lên 800 round trip để chia mỏng chi phí', why: 'Round trip nào cũng phải trả đủ chi phí nên không chia mỏng ra được. Mỗi lần đã lỗ sẵn thì làm gấp đôi số lần là lỗ gấp đôi.' },
        { id: 'khong', text: 'Không chạy cái nào, vì chi phí ăn hết lãi của cả hai', why: 'Điều này đúng với T. Còn với P, lãi mỗi round trip vẫn cao hơn chi phí 0,10%, nên cuối năm vẫn còn lãi dù khá mỏng.' },
      ],
    },
    {
      id: 'b32-gia-dong-cua',
      text: 'Có người gửi cho bạn code [[kiemthu|backtest]] chạy trên dữ liệu ngày: “nếu close[t] > close[t-1] thì mua ở open[t], bán ở close[t]”. Phí và [[truotgia|slippage]] đã trừ đủ mà [[duongvon|equity curve]] vẫn dốc đứng. Bạn sửa chỗ nào?',
      options: [
        { id: 'ke-tiep', right: true, text: 'Mua ở open[t+1], bán ở close[t+1]', why: 'Phải tới cuối ngày t mới có giá đóng cửa, mà lúc đó giá mở cửa của ngày t đã qua từ sáng. Code này mua vào buổi sáng nhờ biết trước giá buổi chiều. Dời sang ngày kế tiếp thì lúc đặt lệnh mới có đủ thông tin.' },
        { id: 'phi-gap', text: 'Tăng phí lên gấp ba cho an toàn', why: 'Phí cao hơn thì equity curve bớt dốc, nhưng thuật toán vẫn biết trước giá cuối ngày. Chỗ sai nằm ở thời điểm lấy giá.' },
        { id: 'day', text: 'Mua ở low[t] cho sát thực tế hơn', why: 'Lúc giá chạm đáy thì chưa ai biết đó là đáy của ngày. Sửa như vậy còn bị look-ahead bias nặng hơn code cũ.' },
        { id: 'them-nam', text: 'Giữ nguyên code, chạy thêm vài năm dữ liệu', why: 'Thêm dữ liệu có ích khi bạn nghi kết quả là do may. Còn ở đây ngày nào thuật toán cũng gian lận, nên chạy càng nhiều năm thì lãi ảo càng lớn.' },
      ],
    },
    {
      id: 'b32-khong-ai-ban',
      text: 'Một bản backtest mua 5 tỷ đồng một cổ phiếu chỉ trong một phút, trong khi cả ngày mã đó chỉ khớp 2 tỷ. Báo cáo vẫn ghi mua đủ ở một giá và lãi 30% một năm. Bạn xử lý thế nào?',
      options: [
        { id: 'chan', right: true, text: 'Giới hạn cỡ lệnh theo khối lượng khớp thật rồi chạy lại', why: 'Không có đủ người bán 5 tỷ, nên lệnh này chỉ tồn tại trong code. Con số 30% không dùng được cho số vốn đó. Vốn nhỏ hơn nhiều thì có thể khác, nhưng phải chạy lại mới biết.' },
        { id: 'tru-them', text: 'Trừ thêm 1% slippage là dùng được con số đó', why: 'Slippage là khi bạn vẫn mua được, chỉ là với giá đắt hơn. Ở đây phần lớn lệnh không mua được, nên dù trừ thêm mấy phần trăm thì bạn vẫn đang tính lãi cho số cổ phiếu mình không hề có.' },
        { id: 'bo', text: 'Bỏ thuật toán, vì ý tưởng đã sai từ gốc', why: 'Chưa đủ căn cứ để bỏ. Lỗi này nằm ở cỡ lệnh, còn với 50 triệu đồng thì cùng ý tưởng đó có thể vẫn chạy được.' },
        { id: 'ca-ngay', text: 'Rải lệnh ra cả ngày để mua cho đủ 5 tỷ', why: 'Cả ngày, tất cả mọi người cộng lại mới khớp được 2 tỷ. Bạn rải lệnh kiểu gì cũng không gom nổi 5 tỷ, chưa kể chính lệnh của bạn sẽ đẩy giá lên.' },
      ],
    },
  ],
};
