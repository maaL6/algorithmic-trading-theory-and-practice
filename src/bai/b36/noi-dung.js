import { mang, nguyen, theo, trong } from '../kiem.js';

const BANG_CHUNG = ['ve', 'sut', 'dao', 'kieu', 'ket', 'lydo'];

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 11,
  kiemPhieu: (g) => trong(g, ['nho', 'vua', 'lon']),
  kiemVan: theo({
    boi: (x) => trong(x, [1, 1.5, 3]),
    ho: (x) => mang(x, theo({
      xin: (c) => mang(c, (b) => trong(b, BANG_CHUNG), 3) && new Set(c).size === c.length,
      dau: (c) => trong(c, ['qua', 'chan']),
    }), 4) && x.every((h) => Array.isArray(h.xin)),
    k: (x) => nguyen(x, 1, 20),
    nam: (x) => trong(x, [1, 3]),
  }),
  tom: {
    y: 'Hai lần chạy cùng một mức lãi vẫn có thể khác hẳn nhau về rủi ro, nên phải so cả trading profile. Phần out-of-sample mở càng nhiều lần thì kết quả càng kém đáng tin.',
    choi: 'Duyệt bốn thuật toán. Với mỗi thuật toán, bạn được xem tối đa ba mục rồi quyết định cho sang paper trading hay chặn lại.',
  },
  thuatNgu: {
    hosogiaodich: ['Trading profile', 'Hồ sơ giao dịch, tức là toàn bộ kết quả của một thuật toán: equity curve, các đợt drawdown, thống kê lệnh thắng và lệnh thua.'],
  },
  cauHoi: [
    {
      id: 'b36-muoi-y-tuong',
      text: 'Bạn chấm 10 ý tưởng trên cùng một năm dữ liệu out-of-sample. Một ý tưởng đạt [[sharpe|Sharpe]] trên 1, chín ý tưởng còn lại không đạt. Sếp hỏi có nên rót 1 tỷ đồng vào ý tưởng đó không. Bạn trả lời thế nào?',
      options: [
        { id: 'rot', text: 'Nên, vì nó đã đạt trên dữ liệu chưa từng dùng để tối ưu', why: 'Đúng là dữ liệu này chưa dùng để tối ưu, nhưng nó đã bị mở mười lần. Bạn đang kể lại lần đẹp nhất và bỏ qua chín lần kia.' },
        { id: 'chua', right: true, text: 'Chưa, một ý tưởng đạt trong mười lần thử có thể chỉ do may', why: 'Một thuật toán vô giá trị vẫn có khoảng 16% khả năng đạt Sharpe trên 1 trong một năm. Thử mười thuật toán như vậy thì khả năng có ít nhất một cái đạt là 1 − 0,841^10, tức khoảng 82%. Bạn cần chấm lại trên dữ liệu mới.' },
        { id: 'bo-het', text: 'Không, chín ý tưởng không đạt chứng tỏ cả mười đều hỏng', why: 'Kết luận này lại đi quá xa theo hướng ngược lại. Trong mười ý tưởng vẫn có thể có một cái tốt thật, chỉ là với bằng chứng hiện có thì bạn chưa phân biệt được nó với may mắn.' },
        { id: 'chay-lai', text: 'Để tôi chạy lại ý tưởng đó trên đúng năm này vài lần cho chắc', why: 'Cùng luật, cùng dữ liệu thì kết quả sẽ y hệt như cũ. Chạy lại bao nhiêu lần cũng không có thêm bằng chứng nào.' },
      ],
    },
    {
      id: 'b36-di-ngang',
      text: 'Một thuật toán price momentum lỗ 4% khi chạy out-of-sample. Giai đoạn đó thị trường đi ngang. Xem lại in-sample thì những đoạn đi ngang nó cũng lỗ cỡ đó. Bạn làm gì tiếp theo?',
      options: [
        { id: 'loai', text: 'Loại luôn, vì lỗ khi chạy out-of-sample là không đạt', why: 'Loại ngay thì bạn mới chỉ đánh giá thị trường chứ chưa đánh giá thuật toán. Khi thị trường đi ngang, nó vẫn chạy y như lúc in-sample.' },
        { id: 'chinh', text: 'Tối ưu lại tham số cho tới khi giai đoạn này hết lỗ', why: 'Làm vậy thì phần out-of-sample biến thành in-sample. Bạn không còn dữ liệu sạch để chấm nữa, còn con số đẹp vừa có được thì không tin được.' },
        { id: 'them', right: true, text: 'Tìm thêm dữ liệu có cả xu hướng lẫn đi ngang rồi chấm lại', why: 'Trong từng market regime, thuật toán vẫn chạy như cũ, chỉ có tỷ lệ giữa các regime là khác đi (tr. 134). Phần out-of-sample này chưa đủ tiêu biểu để kết luận (tr. 133).' },
      ],
    },
    {
      id: 'b36-tren-giay',
      text: 'Tám thuật toán cùng chạy paper trading trong ba tháng. Giả sử cả tám đều vô giá trị, lãi lỗ hoàn toàn do may rủi, và chưa tính phí. Khoảng mấy thuật toán vẫn báo lãi?',
      options: [
        { id: 'khong', text: 'Không cái nào, paper trading sẽ loại hết', why: 'Paper trading chỉ ngăn được chuyện biết trước kết quả, chứ không ngăn được may mắn. Nếu lãi lỗ là ngẫu nhiên thì khoảng một nửa số lần vẫn ra lãi.' },
        { id: 'mot', text: 'Một cái', why: 'Một trên tám là 12,5%. Con số đó gần với khả năng đạt Sharpe trên 1 trong cả một năm, còn chỉ cần có lãi thì dễ hơn nhiều.' },
        { id: 'bon', right: true, text: 'Bốn cái', why: 'Mỗi thuật toán có khoảng một nửa cơ hội ra lãi. Vì vậy đạt ở paper trading chỉ làm khả năng bị overfit giảm đi chứ chưa về 0. Sách viết hơi quá ở tr. 136, và web đã ghi lại ở trang Đính chính.' },
        { id: 'tam', text: 'Cả tám, vì đã qua được out-of-sample thì phải tốt', why: 'Đề bài đã cho cả tám đều vô giá trị. Đạt ở bước trước không biến may mắn thành lợi thế được.' },
      ],
    },
  ],
};
