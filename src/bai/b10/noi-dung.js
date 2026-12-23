import { mang, nguyen, so, theo, trong } from '../kiem.js';

const CHO = ['cs', 'ps', 'bo'];
const xep = (x) => x && ['a', 'b', 'c'].every((k) => trong(x[k], CHO));
// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['ca-ba', 'ab', 'b', 'a-cs']),
  kiemVan: theo({ xep, lan: (x) => mang(x, xep, 27), ban: (x) => mang(x, (i) => nguyen(i, 5, 9), 2), hut: (x) => x === null || nguyen(x, 0, 9), quay: (x) => nguyen(x, 0, 10),
    v: (x) => nguyen(x, 50, 1000), l: (x) => so(x, 0.04, 0.3), cuu: (x) => typeof x === 'boolean' }),
  tom: {
    y: 'Cổ phiếu và phái sinh khác nhau ở ba chỗ: thời gian chờ để bán được, dữ liệu cần có và thuế phí. Mỗi round trip phái sinh rẻ hơn, nhưng giao dịch càng nhiều thì tổng phí càng lớn.',
    choi: 'Xếp ba thuật toán vào hai thị trường, tự thử một tuần xem làm được mấy round trip, rồi tìm cách cứu một thuật toán đang lỗ.',
  },
  cauHoi: [
    {
      id: 'b10-trong-ngay',
      text: 'Thuật toán của bạn mua lúc 9:30 và phải thoát trước 14:30 cùng ngày. Bạn muốn chạy nó trên một cổ phiếu mà tài khoản chưa có cổ phiếu nào. Có được không?',
      options: [
        { id: 'khong', right: true, text: 'Không, cổ phiếu mua hôm nay chưa về để bán', why: 'Mua thứ Hai thì chiều thứ Tư mới có cổ phiếu để bán. Ý tưởng này phải chạy trên hợp đồng tương lai, hoặc tài khoản phải có sẵn cổ phiếu từ trước.' },
        { id: 'nhanh', text: 'Được, miễn là hệ thống đặt lệnh đủ nhanh', why: 'Nhanh tới đâu cũng vướng quy định thanh toán. Lệnh bán bị từ chối vì tài khoản chưa có cổ phiếu, chứ không phải vì đặt chậm.' },
        { id: 'phi', text: 'Được, chỉ là phí mỗi lần cao hơn phái sinh', why: 'Đúng là phí cao hơn, nhưng chưa cần tính tới phí thì lệnh bán trong ngày đã không đặt được rồi.' },
        { id: 'chieu', text: 'Được, nếu dời giờ bán sang cuối buổi chiều', why: 'Cuối buổi chiều cùng ngày thì cổ phiếu vẫn chưa về. Sớm nhất là chiều của phiên thứ hai sau ngày mua.' },
      ],
    },
    {
      id: 'b10-ai-tra-nhieu',
      text: 'Hai người cùng có 100 triệu. X giao dịch cổ phiếu, một năm 40 round trip, mỗi lần tốn 0,35% thuế phí. Y giao dịch hợp đồng tương lai, một năm 200 round trip, mỗi lần tốn 0,12% số tiền margin. Ai trả thuế phí nhiều hơn?',
      options: [
        { id: 'y', right: true, text: 'Y, khoảng 24 triệu so với 14 triệu của X', why: '200 × 0,12% = 24% của 100 triệu, còn 40 × 0,35% = 14%. Phí mỗi lần của Y chỉ bằng khoảng một phần ba, nhưng Y giao dịch gấp năm lần.' },
        { id: 'x', text: 'X, vì mỗi round trip cổ phiếu đắt gần gấp ba', why: 'Đúng là đắt gần gấp ba, nhưng đó mới là một round trip. Cả năm thì phải nhân với số lần, mà Y giao dịch gấp năm lần X.' },
        { id: 'nhau', text: 'Gần bằng nhau, vì Y làm nhiều hơn nhưng phí rẻ hơn', why: 'Muốn bằng nhau thì Y chỉ được làm khoảng 117 round trip, vì 14% ÷ 0,12% ≈ 117. Y làm tới 200.' },
        { id: 'chua', text: 'Chưa biết được, vì còn tùy ai lãi, ai lỗ', why: 'Thuế phí thu trên từng round trip, lãi hay lỗ đều phải trả, nên chỉ cần biết số round trip là tính được.' },
      ],
    },
    {
      id: 'b10-du-lieu',
      text: 'Bạn chỉ có giá và khối lượng của hợp đồng [[vn30f1m|VN30F1M]] trong ba năm qua, nhưng lại thích ý tưởng mua những công ty đang rẻ so với lợi nhuận. Bạn đi tiếp thế nào?',
      options: [
        { id: 'chon-lai', right: true, text: 'Tìm thêm báo cáo tài chính, hoặc chọn ý tưởng chỉ cần giá', why: 'Muốn biết công ty rẻ hay đắt thì phải có lợi nhuận của từng công ty. Chưa có dữ liệu đó thì bạn chưa kiểm tra được ý tưởng này, nên phải tìm thêm dữ liệu hoặc chọn ý tưởng khác hợp với thứ đang có.' },
        { id: 'suy-ra', text: 'Coi như đang rẻ khi giá VN30F1M thấp hơn trung bình', why: 'Đó là giá của cả rổ 30 mã, không nói gì về lợi nhuận của từng công ty. Làm vậy là bạn đã đổi sang một ý tưởng khác mà vẫn gọi bằng tên cũ.' },
        { id: 'them-vong', text: 'Cứ chạy trên VN30F1M, giao dịch thật nhiều lần cho đủ số liệu', why: 'Giao dịch nhiều không bù được dữ liệu còn thiếu. Với VN30F1M, bạn cũng không mua riêng được công ty nào.' },
        { id: 'xin', text: 'Dùng tạm danh sách cổ phiếu rẻ mà người khác đăng', why: 'Bạn không biết họ tính thế nào và lập danh sách từ hôm nào, nên không backtest lại được.' },
      ],
    },
  ],
};
