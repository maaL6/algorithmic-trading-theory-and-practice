import { so, trong, mang, theo } from '../kiem.js';

const co = (x) => typeof x === 'boolean';

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 8,
  kiemPhieu: (g) => trong(g, ['mot', 'hai', 'ca-hai', 'khong']),
  kiemVan: theo({ chay: (x) => mang(x, (q) => trong(q, ['mot', 'hai']), 2), tre: (x) => so(x, 0.5, 60), cham: co, nhanh: co, quen: co, daRut: co }),
  tom: {
    y: 'Giao dịch thuật toán là để máy tự mua bán theo một bộ luật viết sẵn. Máy nhanh, không bỏ sót và lần nào cũng làm giống nhau, nhưng nếu quy tắc dở thì nó chỉ thua lỗ tự động.',
    choi: 'Cho máy chạy lại hai quy tắc mà hôm qua bạn bấm tay đều lỗ, kéo thời điểm mua để tìm nguyên nhân, rồi bỏ thử một biến khỏi vòng lặp của hệ thống.',
  },
  cauHoi: [
    {
      id: 'b01-may-chu-moi',
      text: 'Một nhóm mua máy chủ mới, nhờ đó thời gian từ lúc có [[tinhieu|tín hiệu]] tới lúc đặt lệnh giảm từ 3 giây xuống 0,5 giây. Trước đây thuật toán của họ lỗ trung bình 0,4 điểm mỗi lệnh, kể cả khi mua được đúng giá lúc có tín hiệu. Tháng sau nhiều khả năng sẽ thế nào?',
      options: [
        { id: 'van-lo', right: true, text: 'Trung bình vẫn lỗ, có khi tổng lỗ còn lớn hơn', why: 'Mua đúng giá mà vẫn lỗ thì vấn đề nằm ở quy tắc. Máy nhanh hơn còn kịp đặt thêm những lệnh trước đây bị lỡ, và mỗi lệnh thêm đó lại lỗ trung bình 0,4 điểm.' },
        { id: 'hoa', text: 'Về quanh mức hòa vốn, vì không còn thiệt do đặt lệnh trễ', why: 'Đề bài cho biết thuật toán lỗ 0,4 điểm ngay cả khi mua đúng giá, tức là khoản lỗ này không đến từ chuyện đặt lệnh trễ. Vì vậy có nhanh hơn cũng không bớt được.' },
        { id: 'lai', text: 'Bắt đầu có lãi, vì đặt lệnh trước phần lớn người khác', why: 'Vào lệnh trước người khác chỉ có ích khi tín hiệu báo đúng. Ở đây mua đúng giá lúc có tín hiệu mà vẫn lỗ, nên vào sớm hơn cũng không thành lãi.' },
        { id: 'nhu-cu', text: 'Y như cũ, vì 2,5 giây quá ngắn để thay đổi được gì', why: 'Với loại tín hiệu mà giá chạy hết trong vài giây thì 2,5 giây là nhiều. Ở đây kết quả vẫn xấu vì một lý do khác: quy tắc lỗ ngay cả khi mua đúng giá.' },
      ],
    },
    {
      id: 'b01-khong-khop',
      text: 'Hệ thống gửi một [[lenhlo|limit order]] mua 1 hợp đồng ở giá 1.250,0. Giá vọt lên 1.252,3 nên lệnh không [[khoplenh|khớp]]. Theo vòng lặp của một hệ thống giao dịch thuật toán, bước kế tiếp là gì?',
      options: [
        { id: 'doc-lai', right: true, text: 'Đọc dữ liệu mới rồi quyết định lại từ đầu', why: 'Lệnh không khớp thì vòng lặp quay về bước xử lý dữ liệu (tr. 3). Ở giá 1.252,3 có thể tín hiệu đã hết, cũng có thể vẫn còn, nên hệ thống phải chạy lại quy tắc chứ không được đoán.' },
        { id: 'duoi', text: 'Nâng giá lên 1.252,3 để chắc chắn mua được', why: 'Đuổi theo giá là một quyết định mới, mua đắt hơn 2,3 điểm. Quy tắc phải cho phép thì hệ thống mới được làm, còn bước đặt lệnh không được tự quyết.' },
        { id: 'ghi-giu', text: 'Ghi vào danh mục là đang giữ 1 hợp đồng', why: 'Chỉ lệnh đã khớp mới thành vị thế. Nếu ghi nhầm ở đây, tới lần quyết định sau hệ thống có thể đi bán một hợp đồng mà nó không có.' },
        { id: 'cho-khop', text: 'Chờ tới khi lệnh khớp rồi mới đọc giá tiếp', why: 'Người mới lập trình hay viết như vậy cho gọn. Nhưng trong lúc đứng chờ, hệ thống không biết thị trường đang ra sao và cũng không biết khi nào nên hủy lệnh.' },
      ],
    },
    {
      id: 'b01-du-ro',
      text: 'Bốn người gửi quy tắc cho bạn viết thành thuật toán, cả bốn đều dùng [[lenhthitruong|market order]]. Quy tắc nào lập trình được ngay mà không phải hỏi lại?',
      options: [
        { id: 'ro', right: true, text: 'Giá vượt mức cao nhất của 20 phiên trước thì mua 1 hợp đồng, 14:25 bán hết', why: 'Mua gì, lúc nào, bao nhiêu và lúc nào bán đều có câu trả lời rõ ràng. Quy tắc rõ chưa chắc đã có lãi, nhưng phải rõ thì mới đo được.' },
        { id: 'khoe', text: 'Sáng nào đầu phiên thị trường khỏe thì mua 1 hợp đồng, 14:25 bán hết', why: 'Quy tắc này có giờ, có số lượng nên trông rất rõ. Nhưng “khỏe” là tăng mấy điểm, và đo lúc mấy giờ? Hai người lập trình sẽ viết ra hai thuật toán khác nhau.' },
        { id: 'hoi-lai', text: 'Giá giảm 3 điểm từ đỉnh trong ngày thì bán 1 hợp đồng, trừ khi sắp hồi lại', why: 'Phần đầu thì lập trình được. Còn “sắp hồi lại” thì không ai biết trước, nên không có điều kiện nào để đưa vào code. Phần “trừ khi” này thật ra là linh cảm của người viết.' },
        { id: 'kha', text: 'Giá vượt mức cao nhất của 20 phiên trước thì mua 1 hợp đồng, lãi kha khá thì bán', why: 'Lúc mua thì rõ, lúc bán thì không. “Kha khá” hôm nay là 3 điểm, hôm sau lại thành 10 điểm, nên kết quả đo được không nói lên điều gì về quy tắc.' },
      ],
    },
  ],
};
