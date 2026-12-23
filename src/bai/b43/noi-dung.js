import { banGhi, nguyen, theo, trong } from '../kiem.js';

const ten = (x) => trong(x, ['A', 'B', 'C', 'D']);
const co = (x) => typeof x === 'boolean';

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: ten,
  kiemVan: (p) => !Array.isArray(p) && Object.keys(p).length > 0 && theo({
    mo: (x) => nguyen(x, 1, 3), thuoc: (x) => banGhi(x, ten, (v) => trong(v, ['index', 'rf'])), cham: co,
    d: co, c: co, xu: (x) => trong(x, [10, 100, 340]), chot: ten,
  })(p),
  tom: {
    y: 'Chỉ nhìn return thì chưa biết thuật toán tốt hay kém. Phải so với đúng benchmark, xem mức lãi đó phải đổi bằng bao nhiêu rủi ro (Sharpe ratio), rồi xem có đủ nhiều lệnh để loại trừ may mắn hay không.',
    choi: 'Xét bốn hồ sơ xin vốn qua ba câu hỏi, rồi quyết định giao 1 tỷ đồng cho hồ sơ nào.',
  },
  cauHoi: [
    {
      id: 'b43-nam-xau',
      text: 'Một thuật toán [[trunglap|market-neutral]] lỗ 1% trong năm VN-Index giảm 30%. Người bán khoe: “Hơn thị trường tới 29 điểm.” Năm đó gửi tiền ngân hàng được 5%. Bạn đánh giá thuật toán này thế nào?',
      options: [
        { id: 'thua-6', right: true, text: 'Thua benchmark 6 điểm, vì phải so với tiền gửi', why: 'Thuật toán này được làm ra để không phụ thuộc vào thị trường, nên không thể lấy việc thị trường giảm 30% ra để khen nó. Benchmark đúng là mức lãi bạn nhận được mà không cần mạo hiểm: −1% − 5% = −6 điểm.' },
        { id: 'hon-29', text: 'Hơn benchmark 29 điểm, năm xấu mà giữ được vốn là giỏi', why: 'Giả sử cũng thuật toán này lãi 9% trong năm thị trường tăng 34%, liệu người bán có chịu nhận là mình thua 25 điểm không? Benchmark phải chọn theo cách thuật toán kiếm tiền, và phải giữ nguyên trong cả năm tốt lẫn năm xấu.' },
        { id: 'ngang', text: 'Ngang benchmark, vì lỗ 1% gần như bằng không', why: 'Nói vậy là bạn đang lấy tiền cất trong tủ làm benchmark, vì chỉ có số tiền đó mới sinh lãi 0%. Cũng trong năm ấy, tiền gửi ngân hàng đã sinh ra 5%.' },
        { id: 'bo', text: 'Loại luôn, vì đã là market-neutral thì không được lỗ', why: 'Market-neutral nghĩa là không ăn theo thị trường, chứ không bảo đảm năm nào cũng có lãi. Thua benchmark 6 điểm trong một năm là dấu hiệu đáng lo, nhưng muốn loại thì nên xem thêm độ dao động và số lệnh.' },
      ],
    },
    {
      id: 'b43-toi-uu-xong',
      text: 'Sau khi [[toiuu|tối ưu]], thuật toán lãi 24% mỗi năm thay vì 15%, nhưng độ dao động cũng tăng từ 6% lên 14%. Risk-free rate là 3%. Bạn cần đạt mức lãi 24% mỗi năm. Bạn chọn bộ tham số nào?',
      options: [
        { id: 'cu-vay', right: true, text: 'Bộ cũ, chạy với leverage 1,75 lần', why: 'Sharpe của bộ cũ là (15 − 3) ÷ 6 = 2,0, còn của bộ mới là (24 − 3) ÷ 14 = 1,5. Chạy bộ cũ với leverage 1,75 lần thì cũng lãi 24%, mà độ dao động chỉ 10,5% thay vì 14%. Phép tính này giả định vay được ở mức 3%.' },
        { id: 'moi', text: 'Bộ mới, vì lãi thêm hẳn 9 điểm mà không phải vay', why: 'Phần lãi thêm đó cũng có giá của nó, chỉ khác là bạn trả bằng rủi ro thay vì trả lãi vay. Độ dao động tăng hơn gấp đôi, trong khi phần lãi cao hơn risk-free rate chưa tăng tới gấp đôi.' },
        { id: 'moi-nguong', text: 'Bộ mới, vì Sharpe 1,5 vẫn nằm trong nhóm khá tốt', why: 'Qua được một ngưỡng không có nghĩa là hơn phương án bạn đang có trong tay. Bộ cũ đang đạt Sharpe 2,0.' },
        { id: 'trung-binh', text: 'Lấy điểm giữa của hai bộ cho cân bằng', why: 'Điểm giữa của hai bộ là một bộ tham số thứ ba, và chưa ai chạy backtest cho nó. Không có gì bảo đảm return và độ dao động của nó sẽ nằm giữa hai bộ kia.' },
      ],
    },
    {
      id: 'b43-sharpe-ngay',
      text: 'Một thư viện backtest in ra “Sharpe = 0,10”. Đọc code thì bạn thấy nó lấy trung bình mỗi ngày của phần lãi cao hơn [[laiphiruiro|risk-free rate]], rồi chia cho độ lệch chuẩn mỗi ngày. Một năm có 250 ngày giao dịch. Sách xếp Sharpe dưới 1 là không tốt, từ 1 là khá tốt, từ 2 là tốt và từ 3 là rất tốt. Con số 0,10 này thuộc nhóm nào?',
      options: [
        { id: 'can', right: true, text: 'Khá tốt, vì quy ra năm là khoảng 1,6', why: 'Lãi cộng dồn theo số ngày, còn độ dao động chỉ tăng theo căn bậc hai của số ngày. Vì vậy muốn quy ra năm thì nhân với √250: 0,10 × 15,8 ≈ 1,6. Các ngưỡng 1, 2, 3 chỉ dùng được cho Sharpe tính theo năm.' },
        { id: 'te', text: 'Không tốt, vì 0,10 còn cách mốc 1 rất xa', why: 'Bạn đang đem một số tính theo ngày so với bảng dành cho số tính theo năm. Lỗi này rất dễ mắc, vì nhiều thư viện không ghi là Sharpe tính theo ngày hay theo năm.' },
        { id: 'nhan-250', text: 'Rất tốt, vì nhân với 250 ngày thì được 25', why: 'Chỉ có lãi là nhân với 250. Độ dao động cũng lớn lên theo thời gian nên phải chia bớt đi, cuối cùng chỉ còn nhân với √250. Sharpe theo năm mà ra 25 thì gần như chắc chắn là tính sai.' },
        { id: 'khong-so', text: 'Chưa so được, phải chạy lại backtest trên dữ liệu theo năm', why: 'Một năm có 250 con số thì quý hơn nhiều so với chỉ có một con số. Bạn chỉ cần đổi đơn vị chứ không phải chạy lại.' },
      ],
    },
  ],
};
