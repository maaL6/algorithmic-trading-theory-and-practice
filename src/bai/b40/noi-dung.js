import { mang, nguyen, theo, trong } from '../kiem.js';

const tuan = (x) => nguyen(x, 1, 12);
const KIEU = ['khop', 'thang', 'khong'];
const hop = theo({
  suCo: (x) => trong(x, ['dong', 'cho', 'khoi']), loi: (x) => trong(x, ['sua', 'ke']),
  t: (x) => nguyen(x, 0, 12), nghi: (x) => mang(x, tuan, 12), qua: (x) => mang(x, tuan, 12), soi: (x) => nguyen(x, 0, 12),
  tat: (x) => x === null || nguyen(x, 5, 12), kieu: (x) => trong(x, KIEU), xem: (x) => mang(x, (k) => trong(k, KIEU), 3),
});

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, ['tuan', 'dung', 'khop', 'quy']),
  kiemVan: (p) => !Array.isArray(p) && hop(p) && Object.keys(p).length > 0,
  tom: {
    y: 'Lãi lỗ báo tin muộn. Với thuật toán dùng limit order, fill rate và số tín hiệu mỗi tuần thay đổi trước, còn ngưỡng dừng theo MDD thì bắt những kiểu hỏng bạn không nghĩ tới.',
    choi: 'Chọn một cảnh báo, chạy 12 tuần giao dịch thật, xử lý hai sự cố, rồi xem các cách báo đó hoạt động ra sao trên 2.000 desk khác.',
  },
  thuatNgu: {
    chibaosom: ['Leading indicator', 'Con số thay đổi trước khi lãi lỗ kịp thay đổi, tiếng Việt gọi là chỉ báo sớm, ví dụ số tín hiệu mỗi tuần hay fill rate. Nhờ nó, bạn biết thuật toán có vấn đề từ lúc tài khoản còn lãi.'],
  },
  cauHoi: [
    {
      id: 'b40-tin-hieu-can',
      text: 'Một thuật toán thường có 20 [[tinhieu|tín hiệu]] mỗi tuần. Ba tuần nay chỉ còn 7, 6 rồi 5. Fill rate vẫn quanh 60% và tài khoản vẫn lãi nhẹ. Bạn làm gì trước?',
      options: [
        { id: 'tim', right: true, text: 'Kiểm tra ngay dữ liệu đầu vào và luật tạo tín hiệu', why: 'Số tín hiệu mỗi tuần là một leading indicator, và nó đã lệch hẳn ba tuần liền. Có thể một nguồn dữ liệu bị đứt, một bộ lọc chặn nhầm, hoặc thị trường không còn kiểu cơ hội cũ. Tìm nguyên nhân lúc tài khoản còn lãi thì ít tốn kém nhất.' },
        { id: 'cho', text: 'Chờ tới khi có tuần lỗ rồi mới xem', why: 'Lãi lỗ là thứ thay đổi sau cùng. Năm tín hiệu với fill rate 60% thì mỗi tuần chỉ khớp ba lệnh, nên bạn phải chờ rất lâu mới thấy rõ là đang lỗ.' },
        { id: 'nhan', text: 'Tăng khối lượng mỗi lệnh lên gấp ba để bù số tín hiệu thiếu', why: 'Bạn đang dồn thêm tiền vào đúng thứ mình chưa hiểu vì sao thay đổi. Mỗi lệnh thua cũng lỗ gấp ba.' },
        { id: 'noi', text: 'Nới điều kiện vào lệnh cho đủ 20 tín hiệu', why: 'Con số 20 là kết quả của luật cũ. Nới luật cho đủ số thì có thêm lệnh, nhưng đó là những lệnh bạn chưa backtest bao giờ.' },
      ],
    },
    {
      id: 'b40-luat-doi',
      text: 'Một thuật toán kiếm lời nhờ đặt rồi hủy lệnh hàng chục lần mỗi giây. Giả sử có quy định mới: mỗi tài khoản chỉ được gửi một lệnh mỗi giây. Bạn nên xử lý thế nào?',
      options: [
        { id: 've-1', right: true, text: 'Dừng lại và quay về bước lập giả thuyết', why: 'Thuật toán có lãi nhờ đặt và hủy lệnh nhanh, mà lợi thế đó vừa mất. Với thay đổi lớn như vậy, sách khuyên cân nhắc làm hẳn một thuật toán mới (tr. 154).' },
        { id: 'chinh', text: 'Chỉnh tham số tới khi vài tuần gần nhất có lãi trở lại', why: 'Nếu chỉ chỉnh cho vừa vài tuần gần nhất thì gần như lúc nào cũng tìm được một bộ tham số đẹp. Khi ý tưởng gốc không còn đúng, tham số không cứu được.' },
        { id: 'ba-thang', text: 'Giữ nguyên cho đủ ba tháng theo dõi rồi mới kết luận', why: 'Ba tháng đầu là lúc phải theo dõi kỹ hơn, chứ không phải lúc ngồi chờ. Ở đây lý do hỏng đã rõ ngay từ ngày đầu.' },
        { id: 'tach', text: 'Mở thêm mười tài khoản để gửi đủ số lệnh như cũ', why: 'Đó là lách quy định, và mỗi tài khoản là thêm một chỗ có thể hỏng. Rủi ro pháp lý thì không backtest nào của bạn tính tới.' },
      ],
    },
    {
      id: 'b40-tang-von',
      text: 'Với 5 hợp đồng mỗi lệnh, một thuật toán dùng [[lenhlo|limit order]] có fill rate 60%, đúng như backtest. Bạn tăng lên 150 hợp đồng và giữ nguyên mọi tham số thì fill rate chỉ còn 30%. Lý do nào dễ xảy ra nhất?',
      options: [
        { id: 'to', right: true, text: 'Lệnh lớn hơn lượng người ta chịu bán ở giá đó', why: 'Khi vốn nhỏ, bạn giữ nguyên tham số được. Khi vốn lớn, chính lệnh của bạn làm thị trường khác đi, nên phải chỉnh lại cách đặt lệnh hoặc giảm khối lượng, rồi đo lại.' },
        { id: 'hong', text: 'Ý tưởng đã hỏng, nên dừng hẳn thuật toán', why: 'Với 5 hợp đồng, nó vẫn khớp đúng như backtest. Thứ vừa thay đổi là khối lượng lệnh, nên bạn hãy nghi khối lượng trước.' },
        { id: 'xui', text: 'Vài tuần xui, cứ để yên thì sẽ về lại 60%', why: 'Fill rate giảm một nửa ngay sau khi lệnh to lên gấp 30 lần thì khó là tình cờ. Chờ thêm chỉ tốn tiền để thấy lại điều đã thấy.' },
        { id: 'tham-so', text: 'Tham số đã cũ, cần tối ưu lại trên dữ liệu quá khứ', why: 'Trong dữ liệu quá khứ không có lệnh 150 hợp đồng nào của bạn, nên tối ưu lại cũng không cho biết gì về chuyện này.' },
      ],
    },
  ],
};
