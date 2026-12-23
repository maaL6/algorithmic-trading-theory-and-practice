import { banGhi, mang, nguyen, theo, trong } from '../kiem.js';

const THE = ['chinh', 'mai', 'sua', 'ket', 'nho', 'taikhoan', 'chong'];

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['het', 'nua', 'giay', 'bo']),
  kiemVan: theo({
    thu: (x) => mang(x, (k) => nguyen(k, 1, 9), 9) && x.length > 0,
    mo: (x) => typeof x === 'boolean',
    xep: (x) => banGhi(x, (k) => trong(k, THE), (v) => trong(v, ['trong', 'sach', 'toi', 'lo'])),
    cham: (x) => typeof x === 'boolean',
    lan: (x) => nguyen(x, 0, 9), // đã chấm thẻ mấy lần
  }),
  tom: {
    y: 'Kết quả out-of-sample đẹp có thể chỉ vì đoạn dữ liệu đó gặp đúng market regime thuận lợi. Forward test chạy trên giá chưa ai biết nên khách quan hơn, và bạn cần cả backtest lẫn forward test.',
    choi: 'Dời vạch chia mười năm dữ liệu để xem kết luận thay đổi ra sao, cho thuật toán chạy tiếp năm thứ 11, rồi xếp bảy đoạn dữ liệu vào đúng nhóm.',
  },
  cauHoi: [
    {
      id: 'b37-mua-du-lieu',
      text: 'Bạn có một thuật toán đã khóa luật từ tháng trước. Hôm nay bạn mua thêm bộ giá 2005–2011 mà bạn chưa từng xem. Chạy thuật toán trên bộ giá đó thì kết quả được tính là gì?',
      options: [
        { id: 'tuong-lai', text: 'Forward test, vì luật đã khóa trước khi có dữ liệu', why: 'Hôm nay bạn mới có dữ liệu, nhưng giá thì đã xảy ra từ lâu. Forward test cần giá mà chưa ai biết vào lúc thuật toán chạy.' },
        { id: 'ngoai-mau', right: true, text: 'Thêm một lần backtest out-of-sample', why: 'Bộ giá này chưa ảnh hưởng gì tới luật nên dùng để kiểm tra được. Nhưng nó vẫn là quá khứ, lại là một thị trường rất khác bây giờ, nên không thay được việc chạy trên giá sắp tới.' },
        { id: 'trong-mau', text: 'Kết quả in-sample, vì dữ liệu quá cũ', why: 'In-sample nghĩa là đã dùng để viết hoặc tối ưu luật. Dữ liệu cũ hay mới không quyết định chuyện đó.' },
        { id: 'vo-ich', text: 'Không tính được, dữ liệu mua sau khi khóa luật thì phải bỏ', why: 'Mua sau không làm hỏng dữ liệu. Dữ liệu chỉ mất giá trị khi bạn sửa luật sau lúc đã nhìn thấy nó.' },
      ],
    },
    {
      id: 'b37-cung-mua-len',
      text: 'Thuật toán lãi 25% mỗi năm khi chạy in-sample và 24% khi chạy out-of-sample. Cả hai đoạn đều rơi vào lúc thị trường tăng mạnh. Thuật toán chỉ mua, không short sell. Bạn còn thiếu thông tin nào nhất?',
      options: [
        { id: 'du', text: 'Không thiếu gì, hai đoạn cho kết quả giống nhau rồi', why: 'Kết quả giống nhau vì hai đoạn cùng gặp một market regime. Chúng chỉ trả lời được câu hỏi “lúc thị trường tăng thì sao”.' },
        { id: 'chinh-them', text: 'Một lần tối ưu nữa để hai con số bằng hẳn nhau', why: 'Chênh 1 điểm phần trăm không nói lên điều gì. Tối ưu thêm trên đoạn đã dùng để kiểm tra còn làm đoạn đó mất giá trị.' },
        { id: 'xau', right: true, text: 'Nó chạy ra sao khi thị trường giảm hoặc đi ngang', why: 'Có thuật toán chỉ lãi được lúc thị trường tăng (tr. 140). Khi chưa thấy nó chạy trong market regime khác, bạn chưa biết 24% là do thuật toán giỏi hay chỉ do thị trường tăng.' },
        { id: 'von', text: 'Số vốn lớn nhất nó chịu được trước khi lệnh khó khớp', why: 'Câu này cũng cần, nhưng để sau. Chưa biết thuật toán có trụ được qua thị trường xấu không thì bàn chuyện vốn lớn là quá sớm.' },
      ],
    },
    {
      id: 'b37-ba-thang-truoc',
      text: 'Đồng nghiệp muốn tiết kiệm thời gian: thay vì chờ ba tháng tới, anh ấy cho thuật toán chạy “paper trading” trên giá của ba tháng vừa rồi, tua nhanh trong một buổi chiều. Bạn trả lời thế nào?',
      options: [
        { id: 'duoc', text: 'Được, cũng là ba tháng giá thì giá trị như nhau', why: 'Ba tháng vừa rồi bạn đã trải qua. Bạn biết giá tăng hay giảm trước khi quyết định cho chạy, và có thể luật cũng đã được viết theo đoạn đó.' },
        { id: 'chi-tiet', text: 'Được, miễn là có giá chi tiết tới từng giây', why: 'Giá chi tiết giúp mô phỏng khớp lệnh sát hơn, nhưng không biến chuyện đã xảy ra thành chuyện chưa ai biết.' },
        { id: 'khong', right: true, text: 'Không, đó chỉ là thêm một lần backtest', why: 'Ba tháng tới đáng giá ở chỗ chưa ai biết giá sẽ ra sao, kể cả người viết luật. Tua nhanh quá khứ thì mất đúng điều đó, và bạn cũng không thấy được lệnh chạy theo thời gian thực.' },
      ],
    },
  ],
};
