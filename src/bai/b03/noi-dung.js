import { mang, nguyen, so, theo, trong } from '../kiem.js';

const chot = theo({ vong: (x) => trong(x, [0, 5, 20]), lo: (x) => trong(x, [0, 0.02, 0.03, 0.05]) });
const laChot = (x) => x !== null && typeof x === 'object' && 'vong' in x && 'lo' in x && chot(x);

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: (g) => nguyen(g, 1, 120),
  kiemVan: theo({
    luot: (x) => nguyen(x, 1, 9999), che: (x) => trong(x, ['that', 'buoc']), oan: (x) => x === null || so(x, 0, 60),
    dung: (x) => x === null || (theo({ luot: (y) => nguyen(y, 1, 9999), t: (y) => so(y, 0, 200), giay: (y) => so(y, 0, 60) })(x) && 'giay' in x && 't' in x && 'luot' in x),
    cu: (x) => mang(x, (y) => so(y, 0, 60), 50),
    chot: laChot, chay2: (x) => x === null || (laChot(x)),
  }),
  tom: {
    y: 'Lỗi thì khó tránh hết, nhưng riêng lỗi ở khâu đặt lệnh có thể làm bay gần hết tài khoản chỉ trong vài phút. Người ngồi canh không phản ứng kịp, nên hệ thống phải có sẵn giới hạn để tự khóa.',
    choi: 'Ngồi canh một thuật toán sắp bị lỗi rồi bấm dừng nhanh nhất có thể, sau đó đặt giới hạn số lệnh và giới hạn lỗ để xem hệ thống tự khóa ra sao.',
  },
  cauHoi: [
    {
      id: 'b03-lenh-dang-cho',
      text: 'Hệ thống gửi lệnh bán để [[movithe|đóng]] 1 hợp đồng đang giữ, nhưng sàn chưa báo khớp. Hai giây sau có giá mới, nó thấy mình vẫn đang giữ nên gửi thêm một lệnh bán nữa, rồi cứ lặp lại như thế. Bạn sửa ở đâu?',
      options: [
        { id: 'xem-cho', right: true, text: 'Trước khi gửi, kiểm tra xem còn lệnh nào của mình đang chờ', why: 'Hệ thống chỉ nhìn vào số hợp đồng đang giữ mà quên mất lệnh đã gửi đi. Nếu tính cả lệnh đang chờ thì tới lần thứ hai nó sẽ không gửi nữa. Bỏ sót chỗ này là một cách rất dễ sinh ra vòng lặp.' },
        { id: 'doc-cham', text: 'Cho hệ thống đọc giá thưa hơn, 10 giây một lần', why: 'Đọc thưa chỉ làm các lệnh thừa ra chậm hơn. Chỉ cần sàn báo khớp sau 11 giây là lỗi lại xảy ra y như cũ.' },
        { id: 'thi-truong', text: 'Dùng market order để chắc chắn khớp ngay', why: 'Khớp nhanh hơn thì lỗi hiếm gặp hơn, nhưng vẫn có lúc tin báo khớp về muộn vì mạng. Như vậy bạn chỉ giấu lỗi đi, mà lại phải trả thêm slippage.' },
        { id: 'mua-lai', text: 'Cứ để bán thừa, tới cuối ngày thì mua lại đúng số đó cho cân', why: 'Bán thừa 5 lần nghĩa là bạn đang short 5 hợp đồng, tức là cược giá xuống, trong khi quy tắc không hề yêu cầu. Tới cuối ngày lãi hay lỗ chỉ là do may.' },
      ],
    },
    {
      id: 'b03-bon-thuat-toan',
      text: 'Bạn chạy bốn thuật toán trên cùng một hợp đồng VN30. Lúc 14:25, cả bốn đều bán hết số hợp đồng đang giữ bằng [[lenhthitruong|market order]]. Khi thử riêng từng thuật toán, giá khớp chỉ lệch 0,2 điểm. Tới ngày chạy chung thì chuyện gì dễ xảy ra?',
      options: [
        { id: 'an-lan', right: true, text: 'Bốn lệnh bán dồn vào cùng lúc, giá khớp lệch hơn 0,2 điểm', why: 'Số người đang chờ mua ở giá tốt là có hạn. Lệnh đầu tiên lấy hết phần đó, nên ba lệnh sau phải bán cho những người trả thấp hơn. Thử riêng từng thuật toán thì bạn không bao giờ thấy được chuyện này.' },
        { id: 'bu-tru', text: 'Rủi ro giảm, vì bốn thuật toán bù trừ lẫn nhau', why: 'Chỉ khi các thuật toán đi ngược chiều nhau thì chúng mới bù trừ. Lúc 14:25 cả bốn cùng bán một thứ, nên thực chất đó là một lệnh to gấp bốn.' },
        { id: 'nhu-thu', text: 'Vẫn lệch 0,2 điểm, vì khối lượng của từng lệnh không đổi', why: 'Từng lệnh thì không đổi, nhưng tổng khối lượng lên gấp bốn trong cùng một giây. Những người mua ở phía bên kia phải nhận cả tổng đó.' },
        { id: 'toc-do', text: 'Lệnh thứ tư tới sau nên không khớp, phải viết lại bằng C cho nhanh', why: 'Market order gần như lúc nào cũng khớp, vấn đề là khớp ở giá nào. Gửi nhanh hơn cũng không làm có thêm người mua.' },
      ],
    },
    {
      id: 'b03-dua-ma-moi',
      text: 'Tối nay bạn sửa xong hàm đặt lệnh, và mọi unit test đều đạt. Hệ thống chạy trên hai máy chủ. Sáng mai bạn đưa phiên bản mới vào chạy thế nào?',
      options: [
        { id: 'mot-hd', right: true, text: 'Cập nhật cả hai máy, chạy 1 hợp đồng, bật giới hạn tự khóa', why: 'Lỗi đặt lệnh thường chỉ lộ ra khi gặp sàn thật. Chạy khối lượng nhỏ và có giới hạn tự khóa thì lỗi đó chỉ gây ra một khoản lỗ nhỏ. Cập nhật đủ mọi máy thì tránh được cảnh hai phiên bản code cùng chạy.' },
        { id: 'mot-may', text: 'Cập nhật một máy, để bản cũ chạy song song trên máy kia', why: 'Nghe thì giống như có dự phòng. Nhưng để hai phiên bản code hiểu cùng một lệnh theo hai cách chính là chuyện đã xảy ra ở Knight Capital, khi một máy chủ bị sót bản mới.' },
        { id: 'du-khoi', text: 'Chạy đủ khối lượng ngay, vì mọi unit test đã đạt rồi', why: 'Unit test chỉ bắt được những lỗi bạn đã nghĩ tới. Nếu còn sót một lỗi, chạy đủ khối lượng là cách tốn tiền nhất để phát hiện ra nó.' },
        { id: 'nguoi-canh', text: 'Chạy đủ khối lượng, cử người ngồi canh cả buổi sáng', why: 'Người canh cần vài giây để nhận ra, rồi thêm vài giây nữa để bấm dừng. Với lỗi lặp lệnh thì chừng đó đã mất tiền, mà cũng không ai nhìn màn hình suốt ba tiếng được.' },
      ],
    },
  ],
};
