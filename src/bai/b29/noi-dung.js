import { banGhi, mang, nguyen, theo, trong } from '../kiem.js';
import { CACH, NGHI, TRA_LOI, VIEC } from './mo-phong.js';

const xep = (x) => banGhi(x, (k) => TRA_LOI.some((t) => t.id === k), (v) => VIEC.some((w) => w.id === v));
const muc = (x) => nguyen(x, 0, NGHI.length - 1);

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['gui-lai', 'hoi', 'thoi', 'huy-gui']),
  kiemVan: theo({ cach: (x) => x in CACH, xep, chay: xep, lan: (x) => nguyen(x, 0, 9999), nghi: muc, thu: (x) => mang(x, muc, NGHI.length) && new Set(x).size === x.length, day: (x) => typeof x === 'boolean' }),
  tom: {
    y: 'Gửi lệnh mà bị timeout thì bạn chưa biết lệnh đã tới nơi hay chưa, nên phải hỏi lại trước khi gửi tiếp. REST API chỉ trả lời khi bạn hỏi, còn FIX tự gửi dữ liệu sang mỗi khi có thay đổi.',
    choi: 'Quyết định chương trình làm gì sau khi một lệnh bị timeout, chạy thử 1.000 lần, rồi tìm cách theo dõi giá 30 mã mà không vượt hạn mức gọi API.',
  },
  thuatNgu: {
    matudat: ['Request ID', 'Mã do chương trình của bạn đặt cho mỗi lệnh trước khi gửi. Sau này chỉ cần hỏi theo mã đó là biết lệnh có tới nơi hay không.'],
    rest: ['REST', 'Kiểu API mà bạn phải hỏi thì mới có trả lời, giống như mở một trang web. Không hỏi thì bạn không biết là giá đã đổi.'],
    fix: ['FIX', 'Chuẩn gửi nhận tin nhắn riêng của ngành chứng khoán. Kết nối luôn mở, nên có tin mới là bên kia gửi sang ngay.'],
  },
  cauHoi: [
    {
      id: 'b29-tong-tai-san',
      text: 'Mỗi ngày một lần, lúc 15:30, chương trình của bạn cần đọc tổng tài sản của tài khoản để ghi lại. Bạn lấy con số này bằng cách nào?',
      options: [
        { id: 'hoi', right: true, text: 'Gọi API hỏi một lần, nhận về một câu trả lời', why: 'Mỗi ngày chỉ cần một con số thì hỏi một lần là đủ. Code ngắn nên ít chỗ hỏng, mà lỡ bị lỗi thì hỏi lại cũng không sao, vì đây chỉ là đọc dữ liệu.' },
        { id: 'day', text: 'Mở một kết nối streaming để lúc nào cũng có số mới', why: 'Bạn sẽ phải giữ kết nối cả ngày, lo bị đứt rồi lo kết nối lại, chỉ để lấy một con số vào buổi chiều. Streaming chỉ đáng công khi dữ liệu bạn cần thay đổi liên tục.' },
        { id: 'nhanh', text: 'Kiểu nào nhanh hơn thì dùng, vì giao dịch cần tốc độ', why: 'Lúc 15:30 thị trường đã đóng cửa rồi. Con số này có tới chậm hai giây thì cũng không ảnh hưởng gì.' },
        { id: 'day-hoi', text: 'Hỏi mỗi giây một lần từ 15:29 cho tới khi con số đổi', why: 'Chỉ cần chờ mười phút là đã tốn 600 lượt gọi, trong khi hỏi một lần lúc 15:30 là có. Cách hỏi liên tục như vậy chỉ hợp với dữ liệu thay đổi từng giây.' },
      ],
    },
    {
      id: 'b29-chon-cong-ty',
      text: 'Bạn sắp viết thuật toán đầu tiên. Công ty A có phí rẻ nhất, nhưng tài liệu API không nói cách tra lại một lệnh theo [[matudat|request ID]]. Công ty B phí cao hơn, nhưng tài liệu đầy đủ và có môi trường chạy thử miễn phí. Bạn chọn công ty nào?',
      options: [
        { id: 'b', right: true, text: 'Công ty B', why: 'Nếu không tra lại lệnh được thì mỗi lần bị timeout, chương trình chỉ còn cách đoán. Người mới cần API ổn định và có người hỗ trợ hơn là cần phí thấp (tr. 100). Với vài chục lệnh đầu tiên, tiền phí cũng chưa đáng kể.' },
        { id: 'a', text: 'Công ty A, vì phí thấp thì lãi được nhiều hơn', why: 'Phí chỉ thành chuyện lớn khi bạn giao dịch khối lượng lớn. Lúc mới viết, chỉ một lệnh bị gửi hai lần cũng có thể làm bạn mất bằng tiền phí của cả tháng.' },
        { id: 'a-tu-do', text: 'Công ty A, rồi tự viết phần dò xem lệnh nào bị lạc', why: 'Không hỏi lại được thì bạn lấy gì để dò? Chỉ còn cách cuối ngày ngồi đối chiếu bằng tay với sao kê, mà lúc đó thì chuyện đã xảy ra rồi.' },
      ],
    },
    {
      id: 'b29-khoa',
      text: 'Bạn push code lên một repo public để nhờ người khác góp ý. Mười phút sau bạn mới nhớ ra trong đó có [[khoaapi|API key]] của tài khoản thật. Bạn làm gì đầu tiên?',
      options: [
        { id: 'huy', right: true, text: 'Hủy key đó ở công ty chứng khoán rồi tạo key mới', why: 'Mười phút là quá đủ cho những chương trình chuyên quét repo public để tìm key. Key đã lộ thì phải coi như người khác đã có. Hủy key xong rồi hãy dọn repo.' },
        { id: 'xoa-dong', text: 'Xóa dòng chứa key rồi push bản mới lên', why: 'Bản cũ vẫn nằm trong lịch sử commit, ai cũng mở ra xem được. Trong lúc đó, key vẫn dùng để đặt lệnh được.' },
        { id: 'rieng', text: 'Chuyển repo sang private ngay lập tức', why: 'Làm vậy thì người mới không vào xem được nữa, nhưng ai đã copy trong mười phút vừa rồi thì vẫn giữ key. Việc này nên làm, nhưng để sau.' },
        { id: 'cho', text: 'Kiểm tra xem tài khoản có lệnh lạ không, chưa có thì thôi', why: 'Chưa thấy lệnh lạ không có nghĩa là chưa ai lấy key. Đợi tới lúc thấy thì tiền đã mất rồi.' },
      ],
    },
  ],
};
