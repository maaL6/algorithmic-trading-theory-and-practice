import { mang, nguyen, theo, trong } from '../kiem.js';

const cat = (x) => trong(x, [0, 300, 100, 30]);

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 10,
  kiemPhieu: (x) => trong(x, ['giu', 'them', 'cat', 'tat']),
  kiemVan: theo({ t: (x) => nguyen(x, 0, 16), dong: (x) => nguyen(x, 0, 16), thu: (x) => mang(x, cat, 4), chieu: (x) => nguyen(x, 0, 10), chot: cat }),
  tom: {
    y: 'Grid rải sẵn lệnh bán ở trên và lệnh mua ở dưới, nên giá lên xuống quanh một mức là có lãi. Khi giá đi mãi một phía, các vị thế ngược chiều cứ chồng thêm và lỗ tăng rất nhanh, vì vậy phải chốt sẵn stop-loss.',
    choi: 'Theo dõi một grid đang short trong lúc giá đi lên và quyết định khi nào đóng, rồi thử các mức stop-loss trên 600 tháng mô phỏng để chọn một mức.',
  },
  thuatNgu: {
    buocluoi: ['Grid step', 'Khoảng cách giữa hai lệnh cạnh nhau, tiếng Việt gọi là bước lưới. Khoảng này có thể là một số cố định, ví dụ 10 điểm (arithmetic grid), hoặc một tỷ lệ cố định, ví dụ 0,5% (geometric grid).'],
  },
  cauHoi: [
    {
      id: 'b21-sau-bac',
      text: 'Một grid khác có [[buocluoi|grid step]] 5 điểm, mỗi bậc bán 1 [[hopdongtuonglai|hợp đồng]] VN30, lúc bắt đầu chưa có vị thế nào. Giá tăng thẳng 6 bậc rồi đứng ở bậc 6. Chưa tính phí, bạn đang lỗ bao nhiêu nếu tính theo giá lúc này?',
      options: [
        { id: '30', text: '3 triệu đồng', why: 'Đó là 30 điểm, tức là quãng đường giá đã đi, tính cho một hợp đồng. Còn bạn đang short sáu hợp đồng, bán ở sáu giá khác nhau.' },
        { id: '75', right: true, text: '7,5 triệu đồng', why: 'Sáu hợp đồng lỗ lần lượt 25, 20, 15, 10, 5 và 0 điểm, cộng lại là 75 điểm. Mỗi điểm trị giá 100.000 đồng.' },
        { id: '150', text: '15 triệu đồng', why: 'Con số này coi như cả sáu hợp đồng đều lỗ 25 điểm. Thật ra chỉ hợp đồng bán ở bậc 1 lỗ nhiều như vậy, còn các hợp đồng sau bán ở giá cao hơn nên lỗ ít hơn.' },
        { id: '0', text: 'Chưa lỗ, vì chưa đóng vị thế nào', why: 'Vị thế chưa đóng thì vẫn lỗ theo giá hiện tại. Với hợp đồng tương lai, khoản lỗ đó còn bị trừ vào tài khoản mỗi ngày.' },
      ],
    },
    {
      id: 'b21-buoc-nho',
      text: 'Trong một tháng đi ngang, grid có step 10 điểm chốt lời được 30 [[vonggiaodich|round trip]]. Có người khuyên bạn thu step còn 0,4 điểm để chốt lời được hàng trăm round trip. Phí mỗi round trip là 0,43 điểm. Chuyện gì sẽ xảy ra?',
      options: [
        { id: 'nhieu', text: 'Lãi hơn nhiều, vì số round trip tăng nhanh hơn mức giảm của lãi mỗi lần', why: 'Số round trip đúng là tăng rất nhanh. Nhưng mỗi lần chỉ được 0,4 điểm mà phải trả 0,43 điểm phí, nên càng nhiều lần thì càng lỗ.' },
        { id: 'nhu-cu', text: 'Lãi gần như cũ, vì tổng quãng đường giá đi không đổi', why: 'Quãng đường giá đi đúng là không đổi, nhưng phí được tính theo số round trip chứ không theo quãng đường.' },
        { id: 'lo-phi', right: true, text: 'Lỗ đều, vì lần nào cũng trả phí nhiều hơn số điểm kiếm được', why: '0,40 − 0,43 = −0,03 điểm mỗi round trip. Grid step phải rộng gấp nhiều lần phí thì mới còn lãi.' },
        { id: 'an-toan', text: 'Lãi ít hơn nhưng an toàn hơn, vì mỗi bậc chỉ lỗ 0,4 điểm', why: 'Mỗi bậc lỗ ít hơn, nhưng trên cùng quãng đường thì grid gom nhiều hợp đồng hơn hẳn. Hơn nữa, ở đây ngay cả một round trip thắng cũng đã lỗ vì phí.' },
      ],
    },
    {
      id: 'b21-co-phieu',
      text: 'Bảng mẫu ở tr. 63 là một grid trung lập cho [[cophieu|cổ phiếu]] FPT: mức giữa 87.200 đồng, grid step 800 đồng, ba bậc bán ở trên và ba bậc mua ở dưới. Bạn chép lại y nguyên. Tài khoản của bạn chỉ có tiền, chưa có cổ phiếu FPT nào, và hôm nay giá đi lên ngay. Grid làm được gì?',
      options: [
        { id: 'ban', text: 'Bán đủ ba bậc ở trên rồi chờ giá xuống để mua lại', why: 'Bán khi chưa có cổ phiếu là short sell, và ở Việt Nam hiện chưa short sell cổ phiếu được.' },
        { id: 'dung', right: true, text: 'Không khớp được lệnh nào, vì chỉ các bậc mua ở dưới mới chạy được', why: 'Chưa có cổ phiếu thì không bán được, nên nửa trên của grid không hoạt động. Muốn chạy đủ cả hai nửa, bạn phải có sẵn cổ phiếu hoặc dùng hợp đồng tương lai.' },
        { id: 'mua', text: 'Tự chuyển sang mua đuổi theo giá lên', why: 'Mua đuổi theo giá là price momentum, một chiến lược khác. Grid chỉ mua khi giá xuống.' },
        { id: 'vay', text: 'Vay margin của công ty chứng khoán để bán trước', why: 'Vay margin là vay tiền để mua thêm cổ phiếu, chứ không phải mượn cổ phiếu về để bán.' },
      ],
    },
  ],
};
