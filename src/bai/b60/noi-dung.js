import { mang, nguyen, theo, trong } from '../kiem.js';

const nap = (x) => nguyen(x, 20, 150);

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 7,
  kiemPhieu: nap,
  kiemVan: theo({ nap, ngay: (x) => nguyen(x, 0, 5), lan: (x) => mang(x, nap, 200), chot: nap, tuan: (x) => trong(x, [1, 4, 12]) }),
  tom: {
    y: 'Algotrade Lab là dịch vụ cho bạn xem một thuật toán tự giao dịch bằng tiền thật, nay không còn vào được nữa. Khi chạy thử như vậy, bạn chỉ nên nạp đủ tiền cho một hợp đồng cộng thêm một khoản đệm, và coi lãi lỗ trong lúc thử là may rủi.',
    choi: 'Chọn số tiền nạp cho một tuần chạy thử, xem hệ thống bị lỗi thì mất bao nhiêu, rồi tìm số tiền hợp lý hơn.',
  },
  cauHoi: [
    {
      id: 'b60-tuan-dau-lai',
      text: 'Bạn chạy thử thuật toán [[sma|SMA]] trong 5 ngày với 1 [[hopdongtuonglai|hợp đồng]]. Sau 15 lệnh, bạn lãi 600.000 đồng. Chính nhóm viết ra thuật toán này nói rằng về lâu dài nó thường lỗ. Cộng sự của bạn muốn tuần sau chạy 5 hợp đồng. Bạn trả lời thế nào?',
      options: [
        { id: 'giu', right: true, text: 'Vẫn giữ 1 hợp đồng, vì 15 lệnh chưa nói lên được điều gì', why: 'Trong mô phỏng của bài này, thuật toán tính trung bình là lỗ, vậy mà sau tuần đầu vẫn có 57 trên 1.000 người lãi, và bạn có thể là một trong số đó. Chưa có bằng chứng gì mới thì chưa có lý do để tăng tiền.' },
        { id: 'hai', text: 'Tăng lên 2 hợp đồng cho an toàn, nếu ổn thì tăng tiếp', why: 'Tăng chậm hơn thì vẫn là tăng tiền chỉ vì một tuần gặp may. Tính trung bình thì mỗi lệnh của thuật toán này lỗ một ít, nên chạy 2 hợp đồng là lỗ gấp đôi.' },
        { id: 'nam', text: 'Tăng lên 5 hợp đồng, vì 600.000 đồng tiền lãi đã đủ bù rủi ro', why: 'Tiền lãi cũ không làm lệnh sau dễ thắng hơn. Với 5 hợp đồng, một lệnh thua mất 2 triệu đồng, tức là mất hết 600.000 đồng kia ngay từ lần thua đầu tiên.' },
        { id: 'them-tuan', text: 'Chạy thêm một tuần nữa, nếu vẫn lãi thì tăng lên 5 hợp đồng', why: 'Hai tuần mới có 30 lệnh, nên có lãi thì vẫn có thể là nhờ may. Sách yêu cầu ít nhất 300 giao dịch thì kết quả mới đáng tin (tr. 19), mà ở đây nhóm tác giả còn nói trước là nó thường lỗ.' },
      ],
    },
    {
      id: 'b60-khoan-dem',
      text: 'Ở một công ty chứng khoán khác, mỗi hợp đồng cần 30 triệu đồng tiền [[kyquy|margin]]. Mỗi lệnh thua mất 0,5 triệu, đã tính cả phí. Bạn muốn thuật toán chạy đủ 8 lệnh kể cả khi thua hết, nhưng không lúc nào có đủ tiền để mở hợp đồng thứ hai. Bạn nạp bao nhiêu?',
      options: [
        { id: 'ba-tu', right: true, text: '34 triệu đồng', why: 'Trước lệnh thứ tám, bạn có thể đã thua bảy lệnh, tức là mất 3,5 triệu, nên bạn cần ít nhất 33,5 triệu. Mức này còn cách xa 60 triệu, tức là số tiền đủ để mở hợp đồng thứ hai.' },
        { id: 'ba-muoi', text: '30 triệu đồng, vừa đủ một hợp đồng', why: 'Chỉ cần thua lệnh đầu là bạn còn 29,5 triệu, và công ty chứng khoán sẽ từ chối lệnh tiếp theo. Khi đó bạn chỉ thử được đúng một lệnh.' },
        { id: 'sau-muoi', text: '60 triệu đồng, gấp đôi cho thoải mái', why: 'Số này thừa sức chạy 8 lệnh, nhưng cũng vừa đủ cho hai hợp đồng. Nếu hệ thống lỡ gửi trùng lệnh thì công ty chứng khoán vẫn nhận lệnh thứ hai.' },
        { id: 'hai-tram-bon', text: '240 triệu đồng, vì có 8 lệnh, mỗi lệnh cần 30 triệu', why: 'Các lệnh chạy nối tiếp nhau: đóng xong lệnh trước thì bạn được trả lại tiền margin rồi mới mở lệnh sau. Lúc nào bạn cũng chỉ giữ một hợp đồng.' },
      ],
    },
    {
      id: 'b60-chon-thu',
      text: 'Bạn vừa viết xong hệ thống đặt lệnh, và tuần sau sẽ chạy lần đầu bằng tiền thật để tìm lỗi. Bạn cho thuật toán nào chạy trên hệ thống đó?',
      options: [
        { id: 'don-gian', right: true, text: 'Một luật đơn giản, tính tay được, dù biết trước là sẽ lỗ nhẹ', why: 'Bạn biết ở mỗi tick thuật toán phải làm gì, nên hệ thống làm khác đi là bạn thấy ngay. Khoản lỗ nhẹ đó là chi phí của lần thử, và bạn đã giới hạn nó từ đầu.' },
        { id: 'tot-nhat', text: 'Thuật toán lãi nhất của desk, để vừa thử vừa kiếm tiền', why: 'Khi thuật toán đó lỗ, bạn sẽ không biết là do hệ thống có lỗi, do thị trường hay do chính thuật toán. Ba nguyên nhân cùng nằm trong một con số thì bạn không tách ra được.' },
        { id: 'ngau-nhien', text: 'Một thuật toán đặt lệnh ngẫu nhiên, vì chỉ cần có lệnh để thử', why: 'Đúng là sẽ có lệnh, nhưng bạn không có gì để đối chiếu: hệ thống mua lúc 10 giờ 12 là đúng hay sai? Với một luật đơn giản thì ở tick nào bạn cũng biết câu trả lời.' },
        { id: 'khong-tien', text: 'Không cần thuật toán nào, đọc source code thật kỹ là đủ', why: 'Đọc code thì bạn không thấy được lệnh bị từ chối, tin khớp lệnh tới trễ hay tài khoản thiếu margin. Những chuyện đó chỉ lộ ra khi có lệnh thật gửi đi và có phản hồi về.' },
      ],
    },
  ],
};
