import { mang, theo, trong } from '../kiem.js';

const VIEC = ['tt', 'kho', 'api', 'gia', 'so'];
const thuTu = (x) => mang(x, (y) => trong(y, [...VIEC, 'deu']), 5) && new Set(x).size === x.length && (!x.includes('deu') || x.length === 1);

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 8,
  kiemPhieu: (g) => trong(g, ['api', 'kho', 'tt', 'deu']),
  kiemVan: theo({ xong: (x) => mang(x, thuTu, 50), dang: thuTu }),
  tom: {
    y: 'Mọi phần còn lại, từ database tới API và giá thời gian thực, đều phải làm theo thuật toán, nên bạn phải nghĩ rõ về thuật toán trước. Database và log lệnh ít ảnh hưởng tới hôm nay, nhưng muốn đi đường dài thì không thể thiếu.',
    choi: 'Bạn có 26 tuần và năm việc phải làm một mình. Hãy xếp thứ tự, quyết định có bỏ bớt việc nào không, rồi xem hai năm sau lãi lỗ ra sao.',
  },
  cauHoi: [
    {
      id: 'b04-gia-dau',
      text: 'Thuật toán của bạn mua bán hợp đồng VN30 trong ngày, dựa vào giá dầu thế giới. API của công ty chứng khoán chỉ có giá trong nước. Bạn cần tìm thứ gì trước?',
      options: [
        { id: 'nguon-dau', right: true, text: 'Nguồn giá dầu có cả quá khứ lẫn thời gian thực, cùng múi giờ', why: 'Công ty chứng khoán không có loại dữ liệu này nên bạn phải lấy ở ngoài. Bạn cần giá quá khứ để backtest và giá thời gian thực để chạy. Giờ của hai bên phải khớp nhau, nếu không thì trong backtest, thuật toán sẽ “biết trước” giá dầu.' },
        { id: 'them-api', text: 'Một công ty chứng khoán có API nhanh hơn', why: 'API nhanh hơn thì vẫn chỉ có giá trong nước. Thứ mà thuật toán cần và bạn chưa có là giá dầu.' },
        { id: 'ami', text: 'AmiBroker, vì phần mềm này lo sẵn phần dữ liệu', why: 'AmiBroker chỉ vẽ biểu đồ và backtest trên dữ liệu mà bạn nạp vào. Bạn vẫn phải tự tìm nguồn giá dầu cho nó.' },
        { id: 'chay-truoc', text: 'Chưa cần gì, cứ backtest không có giá dầu rồi thêm sau', why: 'Bỏ giá dầu ra thì bạn đang backtest một thuật toán khác. Kết quả của nó không nói lên điều gì về ý tưởng ban đầu.' },
      ],
    },
    {
      id: 'b04-ban-chua-lap-trinh',
      text: 'Một người bạn chưa biết lập trình muốn biết quy tắc “mua khi giá cắt lên đường trung bình động [[sma|SMA]] 20 ngày” trên hợp đồng VN30 có đáng theo không. Bạn khuyên người đó làm gì?',
      options: [
        { id: 'tu-xay', text: 'Học Python rồi xây đủ database, API và log lệnh', why: 'Như vậy là bỏ ra vài tháng cho một câu hỏi có thể trả lời trong vài ngày. Nếu quy tắc hỏng ngay từ lần backtest đầu tiên thì cả hệ thống thành thừa.' },
        { id: 'co-san', right: true, text: 'Dùng phần mềm vẽ biểu đồ và backtest có sẵn, chưa xây gì cả', why: 'Quy tắc này chỉ dùng giá, thuộc về phân tích kỹ thuật, và AmiBroker hay MetaTrader đã làm sẵn phần đó (tr. 12). Khi nào thấy đáng theo thì mới tính chuyện tự xây.' },
        { id: 'goi-dat', text: 'Mua gói dữ liệu đắt nhất để kết quả backtest đáng tin', why: 'SMA 20 ngày chỉ cần giá cuối ngày, loại dữ liệu gần như miễn phí. Gói đắt tiền bán độ chi tiết mà quy tắc này không dùng tới.' },
        { id: 'tien-that', text: 'Mở tài khoản rồi tự tay giao dịch vài tuần bằng tiền thật cho nhanh biết', why: 'Mỗi tháng quy tắc này chỉ cho chừng một hai tín hiệu mua. Vài tuần thì mới có vài lệnh, lãi hay lỗ đều có thể do may rủi. Người đó có thể mất tiền mà vẫn chưa có câu trả lời.' },
      ],
    },
    {
      id: 'b04-mua-du-lieu',
      text: 'Thuật toán của bạn cứ 5 phút mới quyết định một lần. Bạn nên trả 3 triệu đồng mỗi tháng cho nguồn giá nhanh hơn 0,2 giây, hay dùng giá đi kèm API của công ty chứng khoán?',
      options: [
        { id: 'mua', text: 'Mua ngay, vì dữ liệu nhanh thì lúc nào cũng có lợi hơn dữ liệu chậm', why: 'So với 300 giây giữa hai lần quyết định, 0,2 giây gần như không làm thay đổi quyết định nào. Còn 36 triệu mỗi năm thì chắc chắn mất.' },
        { id: 'ca-hai', text: 'Mua để đối chiếu, vì cần ít nhất ba nguồn giá', why: 'Người ta so nhiều nguồn để phát hiện lúc giá bị sai, và nguồn dự phòng có thể là nguồn miễn phí. Nhanh hơn 0,2 giây không giúp gì cho việc đối chiếu.' },
        { id: 'kem-api', right: true, text: 'Dùng giá kèm API, ghi lại latency rồi mới tính tiếp', why: 'Giá kèm API thường miễn phí, coverage cao (ít bị mất dữ liệu) và latency thấp (giá tới nhanh) (tr. 13). Bạn cứ ghi lại latency thật. Nếu sau này thấy nó làm mình mất tiền thì lúc đó bạn đã có số liệu để quyết định.' },
        { id: 'viet-c', text: 'Dùng giá kèm API nhưng viết lại toàn bộ bằng C để bù', why: 'Viết bằng C chỉ đáng công khi bạn cạnh tranh từng phần nghìn giây. Thuật toán 5 phút mới quyết định một lần thì Python đã thừa nhanh.' },
      ],
    },
  ],
};
