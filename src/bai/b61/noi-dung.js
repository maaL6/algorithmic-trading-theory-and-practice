import { mang, nguyen, theo, trong } from '../kiem.js';

const vong = (v) => Array.isArray(v) && v.length === 4 && nguyen(v[0], 0, 6000) && trong(v[1], [1, -1]) && nguyen(v[2], 0, 6000) && nguyen(v[3], -1000, 1000);

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 12,
  kiemPhieu: (g) => trong(g, ['duyet', 'them', 'so', 'nho']),
  kiemVan: theo({
    chang: (x) => nguyen(x, 1, 3), n: (x) => trong(x, [2000, 500, 200, 20, 5]), thu: (x) => mang(x, (n) => trong(n, [2000, 500, 200, 20, 5]), 5),
    o: (x) => mang(x, (i) => nguyen(i, 0, 5), 6), cong: (x) => x === true, bo: (x) => trong(x, [0, 1, 2, 3, 4, 5]),
    lam: (x) => mang(x, (v) => trong(v, ['cho', 'mua', 'ban', 'giu', 'dong']), 7), qua: (x) => nguyen(x, 0, 7),
    ma: (x) => typeof x === 'string' && x.length < 20000, dat: (x) => x === true, truot: (x) => nguyen(x, 1, 3),
    cua: (x) => x !== null && typeof x === 'object' && nguyen(x.so, 0, 6000) && nguyen(x.trung, 0, 6000) && mang(x.vong, vong, 3) && Object.keys(x).length === 3,
  }),
  tom: {
    y: 'Thuật toán SMA mua khi giá cắt lên trên đường trung bình và bán khi giá cắt xuống dưới. Code tính SMA sai vẫn cho ra một đồ thị trông rất ổn, nên bạn phải thử nó với vài con số đã tự tính trước đáp án.',
    choi: 'Tìm lỗi của một hàm SMA khi chỉ thấy kết quả nó trả về, làm thay thuật toán trong 7 tick, rồi viết ba hàm Python cho tới khi đạt cả mười test.',
  },
  cauHoi: [
    {
      id: 'b61-hai-muoi-phien',
      text: 'Hàm tính [[khoiluong|khối lượng]] trung bình 20 phiên được viết là sum(volume[-21:]) / 20. Nhìn trên biểu đồ thì kết quả vẫn hợp lý. Cách nào giúp bạn tìm ra lỗi nhanh nhất?',
      options: [
        { id: 'hang-so', right: true, text: 'Cho hàm tính một dãy toàn số 100, xem có ra đúng 100 không', why: 'Hàm sẽ trả về 21 × 100 ÷ 20 = 105, nên bạn thấy ngay là nó cộng thừa một phiên. Với hàm trung bình nào thì một dãy toàn số giống nhau cũng là test đơn giản nhất, vì bạn biết trước đáp án.' },
        { id: 'mat', text: 'Đặt cạnh biểu đồ của công ty chứng khoán rồi so bằng mắt', why: 'Khối lượng giữa các phiên có thể chênh nhau gấp đôi, gấp ba, nên bạn khó nhận ra một phần lệch 5%. Nhìn bằng mắt thì hai đường trông na ná nhau.' },
        { id: 'to-len', text: 'Tăng lên 200 phiên để sai số chỉ còn nửa phần trăm', why: 'Lỗi vẫn còn nguyên, chỉ là khó thấy hơn. Đó cũng là lý do hàm SMA trong bài trông vẫn ổn khi N = 2.000.' },
        { id: 'chay-lau', text: 'Chạy thêm vài tháng dữ liệu xem Python có báo lỗi không', why: 'Python sẽ không báo gì, vì cộng 21 số rồi chia cho 20 là một phép tính hợp lệ. Chạy lâu hơn thì bạn chỉ có thêm nhiều con số sai.' },
      ],
    },
    {
      id: 'b61-khoi-dong',
      text: 'Hôm nay hệ thống trục trặc nên tới 10 giờ 30 bạn mới bật được thuật toán, và trong database không có giá nào trước giờ đó. Thuật toán dùng [[sma|SMA]] 2.000 tick, mỗi phút có khoảng 50 tick. Sớm nhất là mấy giờ thì nó có thể cho [[tinhieu|tín hiệu]] đúng luật?',
      options: [
        { id: 'muoi-mot-muoi', right: true, text: 'Khoảng 11 giờ 10', why: 'Phải mất 2.000 ÷ 50 = 40 phút mới đủ giá cho một SMA, rồi thêm một tick nữa mới so được tick trước với tick này. Nếu không muốn chờ thì bạn phải lưu các tick cũ và nạp lại khi khởi động.' },
        { id: 'ngay', text: 'Ngay 10 giờ 30, vì tick đầu tiên đã có giá để tính', why: 'Khi mới có một giá thì trung bình bằng chính giá đó, nên giá lúc nào cũng “chạm” SMA. Thuật toán sẽ mở vị thế dựa vào một đường SMA chưa hề có.' },
        { id: 'phut-dau', text: '10 giờ 31, khi có 50 giá thì chia cho 50', why: 'Như vậy là SMA 50 tick, một thuật toán khác hẳn. Giá sẽ cắt qua nó dày hơn nhiều, trong khi báo cáo của bạn là về SMA 2.000 tick.' },
        { id: 'chieu', text: '13 giờ, vì phải có đủ dữ liệu của cả buổi sáng', why: 'Luật chỉ cần 2.000 giá gần nhất chứ không cần trọn buổi sáng. Từ 11 giờ 10 tới giờ nghỉ trưa 11 giờ 30, tín hiệu nào cũng đúng luật mà bạn lại bỏ qua.' },
      ],
    },
    {
      id: 'b61-gia-tran',
      text: 'Giá đang là 1.040, và ở mức 1.040,1 có rất nhiều người chờ bán. Thuật toán gửi một [[lenhlo|limit order]] mua 1 [[hopdongtuonglai|hợp đồng]] ở giá trần 1.112. Nhiều khả năng bạn sẽ mua được ở giá nào?',
      options: [
        { id: 'gan', right: true, text: 'Khoảng 1.040,1', why: 'Giá ghi trong lệnh mua là mức cao nhất mà bạn chịu trả. Lệnh sẽ khớp với người bán rẻ nhất trước, nên đặt ở giá trần chỉ để chắc chắn khớp được ngay.' },
        { id: 'tran', text: 'Đúng 1.112, vì đặt giá nào thì trả giá đó', why: 'Nếu vậy thì chẳng ai dám đặt giá trần. Sàn cho lệnh của bạn khớp với giá bán thấp nhất đang chờ, và chỉ lên giá cao hơn khi ở dưới không còn ai bán.' },
        { id: 'cho', text: 'Chưa mua được, phải chờ giá lên tới 1.112', why: 'Lệnh chờ giá chạm một mức rồi mới có hiệu lực là conditional order. Còn limit order mua thì khớp được ở mọi giá từ 1.112 trở xuống, mà ở 1.040,1 đang có sẵn người bán.' },
        { id: 'giua', text: 'Khoảng 1.076, chính giữa giá thị trường và giá trần', why: 'Sàn không chia đôi khoảng cách khi khớp lệnh. Lệnh của bạn khớp từ người bán rẻ nhất trở lên, và người đó đang chào bán ở 1.040,1.' },
      ],
    },
  ],
};
