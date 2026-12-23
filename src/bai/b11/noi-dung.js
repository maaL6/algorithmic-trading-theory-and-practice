import { banGhi, mang, nguyen, theo, trong } from '../kiem.js';

const MUC = [24, 16, 12, 8, 6, 4, 3, 2, 1], bool = (x) => typeof x === 'boolean';
// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, [24, 16, 8, 1]),
  kiemVan: theo({ n: (x) => trong(x, MUC), nam: (x) => mang(x, (y) => y && trong(y.n, MUC) && nguyen(y.s, 1, 999), 60), mo: bool, hieu: bool, doc: bool,
    phieu: (x) => banGhi(x, (k) => trong(k, ['duLieu', 'vao', 'ra', 'aiTra', 'boNeu']), (v) => typeof v === 'string' && v.length <= 240) }),
  tom: {
    y: 'Nghĩ ra một ý tưởng chỉ mất vài phút, còn thử nó cho tử tế thì mất nhiều tuần. Tìm hiểu kỹ và viết ý tưởng thành những con số đo được trước khi backtest thì bạn đỡ tốn công và dễ tìm được ý tưởng tốt hơn.',
    choi: 'Chia 48 tuần cho việc tìm hiểu và việc thử, xem một câu mơ hồ bị hiểu thành mấy thuật toán, rồi tự sửa một giả thuyết viết vội cho máy hiểu được.',
  },
  cauHoi: [
    {
      id: 'b11-thieu-ly-do',
      text: 'Một giả thuyết viết thế này: “VN30F1M mở cửa thấp hơn giá đóng cửa hôm trước từ 1% thì mua 1 hợp đồng, bán khi lãi 8 điểm, lỗ 8 điểm, hoặc lúc 14:25.” Trước khi bỏ ra hai tuần để backtest, nên bổ sung gì?',
      options: [
        { id: 'ly-do', right: true, text: 'Vì sao người bán lúc mở cửa lại chịu thiệt', why: 'Quy tắc đã đủ rõ để máy chạy, chỉ còn thiếu lý do. Ai đang bán rẻ cho bạn, có phải họ hoảng vì tin qua đêm không? Biết lý do thì bạn mới đoán được khi nào nó hết tác dụng, và mới phân biệt được với may mắn.' },
        { id: 'so-le', text: 'Con số chính xác hơn 1%, ví dụ 1,07%', why: 'Chưa có dữ liệu mà đã chọn tới số lẻ thì chỉ là đoán. Tìm con số là việc của bước optimization, và số quá lẻ còn dễ bị overfit.' },
        { id: 'chi-bao', text: 'Thêm ba indicator (chỉ báo) nữa để lọc tín hiệu xấu', why: 'Indicator là con số tính ra từ dữ liệu giá. Chưa có lý do mà thêm điều kiện thì chỉ tăng thêm khả năng đạt backtest nhờ may. Ý tưởng càng ít điều kiện càng dễ kiểm tra.' },
        { id: 'khong', text: 'Không cần gì, quy tắc rõ rồi thì backtest luôn', why: 'Máy chạy được, nhưng nếu ra lãi thì bạn không biết là ý tưởng tốt thật hay chỉ nhờ may. Nếu tìm hiểu “vì sao” trước, bạn loại được nhiều ý tưởng dở mà khỏi tốn hai tuần backtest cho mỗi cái.' },
      ],
    },
    {
      id: 'b11-chiu-lo',
      text: 'Bạn biết mình cứ lỗ quá 5% là mất ngủ. Chiến lược bạn định chạy thì hay lỗ tới 25% rồi mới lãi lại. Mọi lệnh đều do máy tự đặt. Điều gì dễ xảy ra nhất?',
      options: [
        { id: 'tat', right: true, text: 'Bạn dừng thuật toán giữa lúc lỗ và bỏ lỡ đoạn hồi', why: 'Máy không biết sợ, nhưng người có quyền dừng nó là bạn. Dừng đúng đáy thì bạn chịu đủ phần lỗ mà mất phần lãi, nên kết quả thật sẽ tệ hơn backtest nhiều.' },
        { id: 'khong-sao', text: 'Không sao, vì máy đặt lệnh chứ có phải bạn đâu', why: 'Máy chỉ bỏ được cảm xúc ở lúc đặt lệnh. Cho nó chạy tiếp hay dừng vẫn do bạn quyết định, mà lại đúng vào lúc bạn đang mất ngủ.' },
        { id: 'quen', text: 'Vài tuần đầu khó chịu, rồi bạn sẽ quen dần', why: 'Có người quen được, nhưng ít ai quen ngay trong lần drawdown đầu tiên. Chọn một chiến lược hợp với mức lỗ mình chịu được thì chắc hơn.' },
        { id: 'von-them', text: 'Bạn nạp thêm vốn để kéo mức lỗ xuống dưới 5%', why: 'Nạp thêm tiền thì phần trăm nhỏ đi, nhưng số tiền đã lỗ vẫn nguyên và còn có thể tăng. Người mất ngủ vì lỗ 5% hiếm khi làm vậy.' },
      ],
    },
    {
      id: 'b11-cong-khai',
      text: 'Bạn đọc thấy một chiến lược công khai chạy tốt ở Mỹ nhiều năm: mua những cổ phiếu tăng mạnh nhất, đồng thời [[bankhong|short sell]] những cổ phiếu giảm mạnh nhất. Bước tiếp theo nào hợp lý?',
      options: [
        { id: 'vi-sao', right: true, text: 'Tìm hiểu vì sao nó có lãi, và ở Việt Nam làm được phần nào', why: 'Chiến lược đã được chứng minh là điểm bắt đầu đáng tin. Nhưng ở Việt Nam chưa short sell được cổ phiếu, mua xong phải chờ cổ phiếu về, và phí cũng khác. Khi đã mất một nửa chiến lược thì phần còn lại là một giả thuyết mới.' },
        { id: 'chep', text: 'Chép đúng tham số bên Mỹ sang, vì đã chạy tốt nhiều năm', why: 'Các tham số ấy hợp với phí, quy định và nhà đầu tư bên Mỹ. Riêng phần short sell đã không làm được ở đây.' },
        { id: 'bo', text: 'Bỏ qua, vì cái gì đã công khai thì hết lãi rồi', why: 'Khi nhiều người cùng biết thì lãi có thể mỏng đi, nhưng chưa chắc đã hết. So với một ý tưởng chưa ai thử, nó vẫn dễ thành công hơn.' },
        { id: 'thu-24', text: 'Gom thêm 23 chiến lược khác rồi thử hết một lượt', why: 'Thử hàng loạt mà không hiểu cái nào thì phần lớn những cái đạt backtest là nhờ may, như bạn vừa thấy trong mô phỏng.' },
      ],
    },
  ],
};
