import { mang, theo, trong } from '../kiem.js';

const CHON = ['tat', 'dao', 'ghi', 'nho'];
const hop = theo({ chon: (x) => mang(x, (c) => trong(c, CHON), 7), nam: (x) => x === true });

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, CHON),
  kiemVan: (p) => !Array.isArray(p) && hop(p) && Object.keys(p).length > 0,
  tom: {
    y: 'Can thiệp vào thuật toán đang chạy chỉ vì linh cảm thường hại nhiều hơn lợi. Nghi ngờ nào đo được thì ghi lại để phát triển riêng, còn nếu chỉ là cảm giác thì để yên. Bạn chỉ dừng khi hệ thống hỏng thật hoặc chạm ngưỡng đã chốt từ trước.',
    choi: 'Trải qua một năm có bảy lần bạn muốn can thiệp vào thuật toán, mỗi lần tự chọn cách xử lý, rồi xem cách đó cho kết quả thế nào trong 1.000 năm khác.',
  },
  thuatNgu: {
    soytuong: ['Sổ ý tưởng (idea log)', 'Nơi ghi lại mọi nghi ngờ và ý tưởng nảy ra trong lúc thuật toán đang chạy. Cuối tuần bạn mở ra xem, dòng nào đo được thì đem đi backtest riêng.'],
  },
  cauHoi: [
    {
      id: 'b51-tam-muoi-hai',
      text: 'Trong nửa năm qua, đồng nghiệp của bạn đã 12 lần tự tay bỏ [[tinhieu|tín hiệu]] của thuật toán vì thấy bất an. Anh ấy ghi lại đầy đủ: 8 trong 12 lệnh đó đáng lẽ đã lỗ. Anh ấy nói mình có linh cảm tốt. Bạn trả lời thế nào?',
      options: [
        { id: 'viet-ra', right: true, text: 'Viết rõ khi nào thì thấy bất an, rồi backtest dấu hiệu đó', why: 'Tung đồng xu 12 lần cũng có 19% khả năng đúng ít nhất 8 lần, nên con số này chưa nói lên điều gì. Nếu linh cảm của anh ấy thật sự có thông tin, thì khi viết thành một dấu hiệu đo được, nó sẽ hiện ra trong backtest.' },
        { id: 'cu-bo', text: 'Cứ để anh ấy bỏ lệnh tiếp, vì đúng 67% là quá tốt rồi', why: 'Con số 67% chỉ đến từ 12 lần. Ít như vậy thì riêng may rủi cũng đủ tạo ra nó, và mỗi lần bỏ lệnh lại khiến kết quả của thuật toán khó đánh giá hơn.' },
        { id: 'cam', text: 'Khuyên anh ấy quên đi, vì linh cảm chẳng dùng được vào việc gì', why: 'Bỏ hẳn đi thì phí. Người theo dõi thị trường lâu năm có thể nhận ra những điều họ chưa diễn đạt được. Sách khuyên nên giữ lại ý tưởng đó, nhưng phát triển nó riêng, không đụng tới thuật toán đang chạy (tr. 203).' },
        { id: 'tang-co', text: 'Đề nghị anh ấy tăng khối lượng ở những lệnh thấy yên tâm', why: 'Như vậy vẫn là để cảm giác điều khiển thuật toán, chỉ đổi từ bỏ lệnh sang tăng khối lượng. Khi cảm giác sai thì lần này còn lỗ nhiều hơn.' },
      ],
    },
    {
      id: 'b51-nham-ma',
      text: 'Trưa nay bạn phát hiện thuật toán đang đọc giá của hợp đồng tháng sau, nhưng lại đặt lệnh vào hợp đồng tháng này. Ba lệnh sáng nay đều lãi. Bạn làm gì?',
      options: [
        { id: 'dung', right: true, text: 'Dừng theo quy trình sự cố, sửa xong mới bật lại', why: 'Đây là lỗi kỹ thuật, không liên quan gì tới việc bạn có tin chiến lược hay không. Ba lệnh lãi kia là nhờ may, vì hệ thống đang làm một việc chưa ai từng backtest.' },
        { id: 'yen', text: 'Để yên, vì bạn đã quyết sẽ không can thiệp khi đang chạy', why: 'Quyết định đó dành cho những lúc bạn nghi ngờ chiến lược. Nó không bắt bạn ngồi nhìn một lỗi kỹ thuật gửi lệnh bằng tiền thật.' },
        { id: 'het-ngay', text: 'Cho chạy hết ngày vì đang lãi, tối về sửa', why: 'Buổi sáng có lãi không nói lên điều gì về buổi chiều. Từ giờ tới cuối phiên, lệnh nào cũng dựa trên giá của một hợp đồng khác.' },
        { id: 'so', text: 'Ghi vào sổ ý tưởng, cuối tuần đem đi backtest', why: 'Sổ ý tưởng dành cho những điều chưa biết đúng hay sai. Ở đây bạn đã biết chắc là sai rồi, nên không có gì để backtest.' },
      ],
    },
    {
      id: 'b51-sap-cham',
      text: 'Trước khi chạy, bạn đã viết: drawdown 15% thì dừng. Hôm nay drawdown đang là 14%, và bạn gần như chắc nó sẽ chạm 15%. Làm gì mới đúng với luật mình đã viết?',
      options: [
        { id: 'cho', right: true, text: 'Để thuật toán chạy, chạm 15% thì dừng', why: 'Bạn đặt ngưỡng lúc còn bình tĩnh để hôm nay khỏi phải quyết định. Backtest của bạn cũng tính với ngưỡng 15%, nên dừng ở mức khác là chạy theo một luật chưa ai thử.' },
        { id: 'som', text: 'Dừng luôn ở 14%, đỡ mất thêm 1%', why: 'Hôm nay là 14%, lần sau sẽ là 13% rồi 11%. Khi đó ngưỡng dừng là do nỗi sợ quyết định, và một thuật toán còn tốt sẽ bị dừng oan thường xuyên hơn.' },
        { id: 'noi', text: 'Nới ngưỡng lên 20% để nó còn chỗ hồi lại', why: 'Nếu cứ sắp chạm là nới thì có ngưỡng cũng như không. Muốn đổi thì đổi lúc thuật toán đang nghỉ, và phải tính toán lại.' },
        { id: 'nguoc', text: 'Mở vị thế ngược lại ở cùng tài khoản để giữ mức 14%', why: 'Hai vị thế ngược nhau sẽ triệt tiêu, bạn phải trả thêm phí, và thuật toán không còn biết vị thế thật của nó là bao nhiêu.' },
      ],
    },
  ],
};
