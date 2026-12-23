import { nguyen, theo, trong } from '../kiem.js';
import { DUNG, lenhHop } from './mo-phong.js';

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 12,
  kiemPhieu: (g) => trong(g, ['A', 'B', 'C', 'D']),
  // toi: nhịp đã phát lại tới. ma: nháp code Python. dat: đã đạt mọi test. truot: số lần chạy chưa đạt, đếm tới 3. cua: các lệnh bot của người học gửi trong ngày. xem: bot đang xem.
  kiemVan: theo({ toi: (x) => x === 0 || trong(x, DUNG), ma: (x) => typeof x === 'string' && x.length <= 8000, dat: (x) => x === true, truot: (x) => nguyen(x, 1, 3), cua: lenhHop, xem: (x) => trong(x, ['goc', 'b', 'ban']) }),
  tom: {
    y: 'Khi học lập trình, tư duy lập trình quan trọng hơn việc chọn ngôn ngữ nào. Với một con bot, tư duy đó là luôn hỏi trước: nếu thiếu dữ liệu, mạng đứt hay lệnh bị từ chối thì sao?',
    choi: 'Tìm dòng gây lỗi trong một con bot mười tám dòng, xem nó chạy hết một ngày, rồi sửa nó bằng Python cho tới khi đạt cả năm test.',
  },
  cauHoi: [
    {
      id: 'b56-dung-giay',
      text: 'Bot của bạn phải bán hết trước giờ đóng cửa. Nó chạy vài phút một nhịp, và trong code có đoạn: if now == 14:29:00 thì đóng hết vị thế. Hôm nay hai nhịp liên tiếp rơi vào 14:28:58 và 14:31:10. Chuyện gì sẽ xảy ra?',
      options: [
        { id: 'khong-dong', right: true, text: 'Bot không đóng gì cả, và cũng không có lỗi nào hiện ra', why: 'Không nhịp nào rơi đúng 14:29:00 nên điều kiện không bao giờ đúng. Bạn nên viết là “đã qua 14:29 mà còn vị thế thì đóng”, và cho bot chạy dày hơn trong mấy phút cuối phiên.' },
        { id: 'dong-tre', text: 'Bot đóng trễ hai phút, ở nhịp 14:31:10', why: 'Muốn vậy thì điều kiện phải là “từ 14:29 trở đi”. Dấu == chỉ đúng khi có nhịp rơi vào đúng giây đó.' },
        { id: 'bao-loi', text: 'Python báo lỗi vì không có nhịp nào trùng với mốc giờ', why: 'Khi hai giá trị khác nhau, phép so sánh chỉ trả về False chứ không báo lỗi. Vì vậy lỗi kiểu này rất khó phát hiện lúc chạy thử.' },
        { id: 'tu-cho', text: 'Bot tự chờ tới 14:29:00 rồi mới đóng', why: 'Mỗi nhịp, câu if chỉ được xét đúng một lần chứ không đứng đợi. Muốn bot chờ tới giờ thì bạn phải tự viết phần hẹn giờ.' },
      ],
    },
    {
      id: 'b56-nuot-loi',
      text: 'Vì sợ bot chết giữa phiên, bạn bọc cả hàm step trong một khối try, rồi gặp lỗi nào cũng except và pass. Ba tuần sau, bạn thấy bot vẫn chạy suốt ngày mà không đặt lệnh nào. Khả năng nào cao nhất?',
      options: [
        { id: 'an-loi', right: true, text: 'Nhịp nào cũng gặp lỗi, và pass đã giấu hết các lỗi đó', why: 'Có thể sàn đã đổi tên một trường dữ liệu, và từ hôm đó nhịp nào cũng hỏng ngay ở dòng đầu. Bạn chỉ nên bắt những loại lỗi mà mình biết cách xử lý. Các lỗi còn lại thì ghi vào log và báo cho người trực.' },
        { id: 'thi-truong', text: 'Ba tuần đó thị trường không có tín hiệu nào', why: 'Cũng có thể, nhưng một luật vẫn mua bán vài lần mỗi ngày mà im lặng suốt ba tuần thì rất lạ. Muốn biết chắc thì phải có log, mà pass thì không ghi lại gì.' },
        { id: 'bot-treo', text: 'Bot bị treo ở một chỗ chờ mạng', why: 'Bot treo thì cũng im lặng, nhưng nó đứng yên một chỗ. Ở đây bot vẫn chạy đều từng nhịp, chỉ là nhịp nào cũng rơi vào except.' },
        { id: 'het-nho', text: 'List giá dài quá nên máy hết bộ nhớ', why: 'Mỗi ngày vài trăm giá thì ba tuần chưa tới mười nghìn số, máy nào cũng chứa được.' },
      ],
    },
    {
      id: 'b56-sau-tuan',
      text: 'Bạn thạo Python, vẫn đi làm, và có thể học thêm vào buổi tối trong sáu tuần tới. Khâu yếu nhất trên desk của bạn là đối chiếu lệnh với tài khoản. Học gì thì có lợi nhất?',
      options: [
        { id: 'du-an', right: true, text: 'Tự viết phần đối chiếu đó cho desk, hạn là sáu tuần', why: 'Mục tiêu này nhỏ, có hạn, và nhắm đúng khâu mà desk đang yếu. Gặp lỗi nào bạn đọc tài liệu về lỗi đó, nên cũng nhớ lâu hơn.' },
        { id: 'c-cong-cong', text: 'C++, vì nó cho thấy rõ hơn máy tính làm việc ra sao', why: 'Sách có nói vài khái niệm lập trình thể hiện rõ hơn trong C hay C++, nhưng học chúng là khoản đầu tư dài hơi. Trong sáu tuần tới, biết thêm một ngôn ngữ không giúp desk đối chiếu tốt hơn.' },
        { id: 'khoa-dai', text: 'Một khóa data science trọn bộ, học xong rồi mới làm', why: 'Khóa trọn bộ thường dài hơn sáu tuần, và phần lớn nội dung không đụng tới lệnh hay tài khoản. Hết sáu tuần thì khâu đối chiếu vẫn yếu như cũ.' },
        { id: 'bai-tap', text: 'Mỗi tối giải ba bài trên một trang luyện code', why: 'Cách này giúp bạn giữ tay nghề. Nhưng bài tập kiểu đó luôn có dữ liệu đầu vào sạch và mạng không bao giờ đứt, còn chỗ bạn yếu là lúc chạy thật.' },
      ],
    },
  ],
};
