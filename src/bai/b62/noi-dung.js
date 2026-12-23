import { mang, nguyen, theo, trong } from '../kiem.js';
import { TEP, VIEC } from './mo-phong.js';

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 8,
  kiemPhieu: (g) => trong(g, ['ca', 'bo-secret', 'tu-xoa', 'mau']),
  kiemVan: theo({
    chang: (x) => nguyen(x, 1, 3), viec: (x) => mang(x, (k) => typeof k === 'string' && Object.hasOwn(VIEC, k), 7),
    gui: (x) => mang(x, (k) => trong(k, TEP.map((d) => d.id)), 9), cham: (x) => typeof x === 'boolean', lan: (x) => nguyen(x, 0, 999),
  }),
  tom: {
    y: 'Ai có API key được quyền đặt lệnh thì có thể làm bạn mất tiền mà không cần rút đồng nào. Vì vậy, bạn nên để key riêng khỏi file tham số và chỉ cấp cho mỗi chương trình đúng quyền mà nó cần.',
    choi: 'Quyết định gửi gì khi cộng tác viên xin file config, xử lý chuyện xảy ra sau đó, rồi soạn lại file cho an toàn.',
  },
  thuatNgu: {
    otp: ['OTP', 'Mã dùng một lần, do công ty chứng khoán gửi về điện thoại của bạn hoặc hiện trong app. Sau vài chục giây thì mã cũ hết hiệu lực.'],
  },
  cauHoi: [
    {
      id: 'b62-chi-can-gia',
      text: 'Tháng này bạn chỉ chạy [[kiemthu|backtest]] trên giá của ba năm qua. Một chương trình tự tải giá về mỗi đêm. Bạn tạo cho nó API key có quyền gì?',
      options: [
        { id: 'chi-gia', right: true, text: 'Một key riêng, chỉ có quyền tải giá', why: 'Nếu key này bị lộ, người ta chỉ tải được giá chứ không đụng được tới tiền của bạn. Đã dùng key riêng thì khi cần cũng dễ hủy, vì không ảnh hưởng tới chương trình nào khác.' },
        { id: 'ca-hai', text: 'Thêm cả quyền đặt lệnh, để sau này khỏi phải sửa code', why: 'Làm vậy là bạn mở quyền đặt lệnh trước khi cần tới nó vài tháng. Sửa code chỉ mất vài phút, còn key có quyền đặt lệnh mà bị lộ thì mất tiền thật.' },
        { id: 'chung', text: 'Dùng chung key với hệ thống đang chạy tiền thật cho gọn', why: 'Hai chương trình dùng chung một key thì lộ ở đâu cũng là lộ cả hai. Tới lúc phải hủy key, hệ thống đang giữ vị thế cũng mất kết nối theo.' },
        { id: 'giao-dich', text: 'Chỉ quyền giao dịch, vì có mua bán thì mới có giá', why: 'Phần giao dịch dùng để đặt lệnh và xem tài khoản của bạn. Giá quá khứ và giá trực tiếp đều nằm ở phần dữ liệu.' },
      ],
    },
    {
      id: 'b62-dan-khoa',
      text: 'Một dịch vụ “chạy bot hộ” bảo bạn dán API secret và mã OTP vào trang web của họ, địa chỉ bắt đầu bằng http. Họ nói: “Bên em không rút được tiền đâu nên anh cứ yên tâm.” Điều gì đáng lo nhất?',
      options: [
        { id: 'trao-quyen', right: true, text: 'Họ đặt được lệnh thay bạn, và key được gửi đi mà không mã hóa', why: 'Họ không cần rút tiền. Chỉ cần bắt tài khoản của bạn mua giá cao, bán giá thấp cho một tài khoản khác của họ là tiền đã đổi chủ. Trang http còn để lộ key cho bất cứ ai nghe lén được trên đường truyền.' },
        { id: 'cham', text: 'Lệnh đi vòng qua server của họ nên tới sàn chậm hơn vài trăm mili giây', why: 'Đúng là lệnh chậm hơn và bạn mất thêm chút slippage. Nhưng để người khác có quyền đặt lệnh trên tài khoản của mình thì nguy hiểm hơn nhiều.' },
        { id: 'khong-sao', text: 'Không có gì, vì tiền chỉ rút được về tài khoản đứng tên bạn', why: 'Nói về chuyện rút tiền thì đúng, nhưng bạn vẫn có thể mất tiền theo cách khác. Mỗi lệnh mua đắt, bán rẻ đều chuyển tiền của bạn sang người ở phía bên kia.' },
        { id: 'phi', text: 'Họ có thể lén thu phí trong từng lệnh', why: 'Chuyện này có thể xảy ra và cũng nên hỏi. Nhưng phí thì còn thấy được trên sao kê, còn có quyền đặt lệnh thì họ làm được những việc tệ hơn thế nhiều.' },
      ],
    },
    {
      id: 'b62-nghi-viec',
      text: 'Một cộng sự vừa nghỉ việc. Trước đây anh ấy từng chạy thử trên laptop riêng bằng API key của desk. Lịch sử lệnh không có gì lạ, và hệ thống của desk vẫn đang chạy bằng chính key đó. Bạn làm gì?',
      options: [
        { id: 'thay', right: true, text: 'Tạo key mới, chuyển hệ thống sang key mới, rồi hủy key cũ', why: 'Làm theo thứ tự này thì hệ thống không bị ngắt lúc nào, còn bản copy trên laptop kia trở thành vô dụng. Key nào không ai cần nữa thì nên hủy, kể cả khi người giữ nó rất tử tế.' },
        { id: 'xin-xoa', text: 'Nhắn anh ấy xóa file đi, vì người quen thì tin được', why: 'Có thể anh ấy xóa thật. Nhưng còn bản backup, thùng rác, rồi chiếc laptop sau này đem bán lại thì sao? Dù tin anh ấy, bạn vẫn không biết key đang nằm ở những đâu.' },
        { id: 'theo-doi', text: 'Theo dõi lịch sử lệnh thêm một tháng, thấy có gì lạ thì hủy key', why: 'Tới khi thấy lệnh lạ thì bạn đã mất tiền rồi. Đổi key chỉ mất vài phút, nên bạn không cần chờ có bằng chứng mới làm.' },
        { id: 'xoa-ngay', text: 'Hủy key ngay bây giờ, hết giờ giao dịch mới tạo key mới', why: 'Hệ thống đang chạy bằng key đó. Nếu hủy trước, nó sẽ mất kết nối giữa phiên và không ai đóng vị thế đang mở. Chỉ khi key đang bị kẻ khác dùng thì mới phải hủy ngay.' },
      ],
    },
  ],
};
