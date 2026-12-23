import { mang, nguyen, trong } from '../kiem.js';

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 7,
  kiemPhieu: (g) => trong(g, ['lai', 'lenh', 'ca-hai', 'bam']),
  kiemVan: (p) => (p.den === undefined || nguyen(p.den, 2, 9)) && (p.giao === undefined || mang(p.giao, (x) => x && trong(x.n, ['lai', 'lenh']) && typeof x.c === 'boolean', 7))
    && (p.luat === undefined || mang(p.luat, (x) => trong(x, ['dat', 'lon', 're', 'chot']), 4)) && Object.keys(p).every((k) => ['den', 'giao', 'luat'].includes(k)),
  tom: {
    y: 'Đầu tư nào cũng có hai giai đoạn: quyết định mua bán gì, rồi đưa lệnh ra thị trường. Thuật toán cũng chia làm hai nhóm theo đó: nhóm tìm kiếm lợi nhuận và execution algorithm, tức nhóm lo đặt lệnh với giá tốt.',
    choi: 'Đọc tám email gửi tới desk, giao từng việc cho người làm chiến lược hoặc người đặt lệnh, rồi tìm một luật chia đúng cả tám.',
  },
  cauHoi: [
    {
      id: 'b07-vwap-khoe-lai',
      text: 'Một quỹ quảng cáo: “Thuật toán [[vwap|VWAP]] của chúng tôi lãi 3% trong năm nay.” Bạn nên hỏi thêm điều gì trước?',
      options: [
        { id: 'tach', right: true, text: 'Trong 3% đó, bao nhiêu là nhờ chọn đúng mã để mua?', why: 'VWAP chỉ nhận một quyết định đã có rồi mua bán sát giá trung bình trong ngày. Lãi đến từ việc chọn mã, nên phải tách hai phần ra thì mới biết 3% đó là nhờ đâu.' },
        { id: 'mua', text: 'VWAP đã chọn những mã nào, để mua theo?', why: 'VWAP không chọn mã. Nó chỉ chia một lệnh có sẵn theo giờ đông, giờ vắng. Quảng cáo này gộp kết quả của cả quỹ vào tên một thuật toán nên rất dễ gây nhầm.' },
        { id: 'chay-them', text: 'Sao không cho nó chạy nhiều lệnh hơn để lãi thêm?', why: 'Phần đặt lệnh có chạy nhiều hơn cũng không tự sinh ra lãi. Nếu phần chọn mã không có lợi thế thì thêm lệnh chỉ tốn thêm phí.' },
        { id: 'vo-dung', text: 'Đã không làm ra lãi thì dùng VWAP để làm gì?', why: 'Với lệnh lớn, mua đắt hơn 1% là mất 1% vốn thật. Giảm được khoản đó cũng là tiền, dù VWAP không tự sinh ra lãi.' },
      ],
    },
    {
      id: 'b07-von-nho',
      text: 'Bạn có 50 triệu đồng và một tín hiệu mua trên một cổ phiếu giá 25.000 đồng, mỗi ngày khớp 3 triệu cổ phiếu. Tuần này bạn chỉ đủ giờ làm một việc. Bạn chọn việc nào?',
      options: [
        { id: 'tin-hieu', right: true, text: 'Kiểm tra xem tín hiệu mua có thật sự sinh lãi không', why: '50 triệu mua được 2.000 cổ phiếu, chưa tới 0,1% khối lượng khớp trong một ngày. Lệnh cỡ này gần như không đẩy được giá, nên lãi hay lỗ là do tín hiệu.' },
        { id: 'chia', text: 'Viết code chia lệnh thành 20 phần để không đẩy giá lên', why: 'Mỗi phần chỉ có 100 cổ phiếu, trong khi mã này khớp 3 triệu cổ phiếu mỗi ngày. Bạn mất cả tuần để giảm một khoản chi phí gần bằng 0.' },
        { id: 'chia-doi', text: 'Mỗi phần làm một nửa, vì phần nào cũng cần', why: 'Về sau thì cần cả hai. Nhưng với số vốn này, bỏ nửa tuần vào phần đặt lệnh hầu như không làm kết quả thay đổi.' },
        { id: 'doi-ma', text: 'Tìm một mã ít người mua bán hơn để dễ có lãi', why: 'Với mã ít thanh khoản thì lệnh nhỏ cũng đẩy giá, tức là bạn tự thêm việc cho phần đặt lệnh, trong khi tín hiệu vẫn chưa được kiểm tra.' },
      ],
    },
    {
      id: 'b07-sua-phan-nao',
      text: 'Một thuật toán chạy như sau: khi giá thấp hơn trung bình 20 phiên từ 5% trở lên thì mua, và chia đều lệnh trong 30 phút. Sau một năm nó lỗ 12%. Lần nào giá mua cũng sát giá trung bình của 30 phút đó. Nên sửa phần nào trước?',
      options: [
        { id: 'dieu-kien', right: true, text: 'Điều kiện mua khi giá thấp hơn trung bình 5%', why: 'Phần đặt lệnh đã làm tốt việc của nó, vì giá mua luôn sát giá trung bình của khoảng thời gian được giao. Khoản lỗ 12% là do thuật toán mua những lúc không nên mua.' },
        { id: 'chia-lenh', text: 'Cách chia lệnh, rải trong 10 phút thay vì 30 phút', why: 'Giá mua đã sát trung bình rồi, nên rải nhanh hơn cũng chỉ thay đổi được vài phần nghìn. Khoản lỗ 12% không nằm ở chỗ này.' },
        { id: 'ca-hai', text: 'Cả hai phần cùng lúc, vì cả thuật toán đang lỗ', why: 'Sửa cả hai cùng lúc thì lần sau dù lãi hay lỗ, bạn cũng không biết là do phần nào. Ở đây số liệu đã cho thấy phần đặt lệnh không có lỗi.' },
        { id: 'khong-sua', text: 'Chưa sửa gì, tăng khối lượng mỗi lệnh để gỡ lại', why: 'Lệnh lớn hơn thì lỗ nhiều hơn, và còn bắt đầu đẩy giá. Khi điều kiện mua đã sai thì đặt lệnh khéo tới đâu cũng không cứu được.' },
      ],
    },
  ],
};
