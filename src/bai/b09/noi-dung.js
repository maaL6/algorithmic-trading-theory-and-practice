import { mang, trong } from '../kiem.js';

const cauHinh = (x) => x && trong(x.cat, [0, 4, 10]) && trong(x.hd, [1, 2, 3]) && trong(x.dat, ['ngay', 'cho']) && typeof x.mo === 'boolean';
// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['gop', 'cat-lo', 'hoi', 'cho']),
  kiemVan: (p) => Object.keys(p).every((k) => ['phieu', 'lan', 'xem'].includes(k)) && (p.phieu === undefined || cauHinh(p.phieu)) && (p.lan === undefined || mang(p.lan, cauHinh, 30)) && (p.xem === undefined || trong(p.xem, [0, 20, 300])),
  tom: {
    y: 'Một thuật toán đầy đủ có sáu thành phần: điểm mở vị thế, take-profit, stop-loss, thị trường mục tiêu, tỷ trọng vị thế và cách đặt lệnh. Thiếu stop-loss thì win rate cao vẫn có thể thua lỗ.',
    choi: 'Chạy tiếp một thuật toán vừa thắng 19 trong 20 lệnh, rồi sửa từng thành phần xem có cứu được không.',
  },
  cauHoi: [
    {
      id: 'b09-a-hay-b',
      text: 'Thuật toán A có win rate 40%, mỗi lệnh thắng được 5 điểm, mỗi lệnh thua mất 2 điểm. Thuật toán B có win rate 90%, thắng được 1 điểm, thua mất 12 điểm. Chưa tính phí thì bạn chọn thuật toán nào?',
      options: [
        { id: 'a', right: true, text: 'A, vì trung bình mỗi lệnh lãi 0,8 điểm', why: '0,4 × 5 − 0,6 × 2 = +0,8 điểm, còn B là 0,9 × 1 − 0,1 × 12 = −0,3 điểm. Thua sáu trên mười lệnh vẫn có thể lãi, miễn là mỗi lần thua nhỏ.' },
        { id: 'b', text: 'B, vì win rate 90% thì hiếm khi bị lỗ', why: 'Đúng là hiếm, nhưng mỗi lần lỗ lấy mất 12 lần thắng. Thắng nhiều thì dễ chịu nên ta hay quên hỏi mỗi lần thua mất bao nhiêu.' },
        { id: 'nhau', text: 'Như nhau, vì B thắng nhiều bù cho lần thua lớn', why: 'Phải tính ra mới biết có bù nổi không. Cứ mười lệnh thì chín lệnh thắng của B được 9 điểm, còn một lệnh thua mất 12 điểm.' },
        { id: 'b-cat', text: 'B, nhưng đặt thêm stop-loss 2 điểm là ổn', why: 'Với stop-loss 2 điểm, nhiều lệnh đang tạm lỗ rồi mới quay lại có lãi sẽ bị đóng sớm, nên win rate cũng không còn 90%. Lúc đó B thành một thuật toán khác mà chưa ai backtest.' },
      ],
    },
    {
      id: 'b09-hai-cai-mot-vi',
      text: 'Hai thuật toán chạy chung một tài khoản 100 triệu, không vay margin. Thuật toán nào khi vào lệnh cũng dùng hết 100% vốn. Sáng nay cả hai cùng có tín hiệu mua. Chuyện gì sẽ xảy ra?',
      options: [
        { id: 'het-tien', right: true, text: 'Lệnh của thuật toán chậm hơn bị từ chối vì hết tiền', why: 'Thuật toán vào trước đã dùng hết 100 triệu. Từ giờ kết quả phụ thuộc vào việc bên nào nhanh hơn vài giây, không còn giống lúc backtest riêng từng cái. Muốn chạy chung thì phải chia tỷ trọng trước.' },
        { id: 'chia-doi', text: 'Mỗi thuật toán tự nhận một nửa, tức 50 triệu', why: 'Không ai viết luật chia đó. Máy chỉ làm đúng những gì đã được viết, mà cả hai đều được viết là dùng hết vốn.' },
        { id: 'gap-doi', text: 'Cả hai cùng mua được, nên lãi hay lỗ đều gấp đôi', why: 'Chuyện này chỉ xảy ra khi tài khoản được vay thêm. Ở đây không vay nên lệnh thứ hai không có tiền để mua.' },
        { id: 'cho', text: 'Thuật toán vào sau tự chờ tới khi bên kia bán xong', why: 'Lệnh thiếu tiền thì bị từ chối chứ không tự xếp hàng. Muốn nó chờ thì bạn phải viết thêm luật chờ.' },
      ],
    },
    {
      id: 'b09-thieu-o-nao',
      text: 'Một bản mô tả thuật toán ghi: “Khi FPT đóng cửa cao hơn trung bình 20 phiên thì mua bằng 25% vốn, lãi 8% thì bán, dùng [[lenhlo|limit order]].” Bản này còn thiếu gì?',
      options: [
        { id: 'cat-lo', right: true, text: 'Luật thoát ra khi giá đi ngược', why: 'Nếu mua rồi mà giá không bao giờ lên được 8% thì sao? Không có luật nào trả lời, nên 25% vốn có thể nằm đó mãi. Thứ còn thiếu là stop-loss.' },
        { id: 'thi-truong', text: 'Giao dịch mã nào, trên thị trường nào', why: 'Có rồi: mã FPT. Đọc lướt thì dễ bỏ sót vì nó nằm ngay đầu câu.' },
        { id: 'ty-trong', text: 'Mỗi lần mua dùng bao nhiêu phần vốn', why: 'Có rồi: 25% vốn. Với tỷ trọng này, FPT giảm 10% thì cả tài khoản chỉ giảm 2,5%.' },
        { id: 'dat-lenh', text: 'Mua bán bằng loại lệnh nào', why: 'Có rồi: limit order. Cách này giữ được giá mua, đổi lại có hôm bạn không mua được.' },
      ],
    },
  ],
};
