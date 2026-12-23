import { mang, theo, trong } from '../kiem.js';
import { ID_KH, ID_MA, PHAN } from './mo-phong.js';

const ds = (cho) => (x) => mang(x, (y) => trong(y, cho), cho.length) && new Set(x).size === x.length;
const hoac = (dung) => (x) => x === null || dung(x);

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 5,
  kiemPhieu: (g) => trong(g, ['dua', 'nua', 'tach', 'thoi']),
  // chon, nop: các dòng đang chọn và các dòng vừa đưa cho thuật toán ở ô thứ nhất; chonK, nopK: tương tự ở ô thứ hai.
  kiemVan: theo({ o: (x) => trong(x, [1, 2]), chon: ds(ID_MA), nop: hoac(ds(ID_MA)), chonK: ds(ID_KH), nopK: hoac(ds(ID_KH)), phan: (x) => trong(x, PHAN) }),
  tom: {
    y: 'Dữ liệu tính sẵn giúp bạn đỡ công, nhưng trong đó có cả lựa chọn của người tính. Muốn giao dịch hợp đồng VN30 theo khối ngoại thì phải lấy số của riêng rổ VN30, không lấy số của cả sàn.',
    choi: 'Tự chọn những dòng được cộng cho hai con số về khối ngoại, rồi xem thuật toán đặt lệnh gì với con số bạn đưa.',
  },
  cauHoi: [
    {
      id: 'b57-lai-quy',
      text: 'Thuật toán của bạn mua những cổ phiếu có lợi nhuận quý vừa tăng mạnh rồi giữ ba tháng. Cổng dữ liệu có bốn ô: bảng giá VN30 cập nhật từng giây, tám chỉ số thế giới, [[khoingoai|khối ngoại]] mua ròng [[luyke|lũy kế]] trong phiên, và số hợp đồng khối ngoại đang giữ. Phần chọn cổ phiếu cần lấy dữ liệu từ ô nào?',
      options: [
        { id: 'khong', right: true, text: 'Không ô nào, nó cần báo cáo tài chính có ghi ngày công bố', why: 'Luật dựa vào lợi nhuận quý, mà cả bốn ô đều không cho biết con số đó. Bạn còn phải có ngày công bố, vì trước ngày đó chưa ai biết lợi nhuận là bao nhiêu.' },
        { id: 'gia', text: 'Bảng giá từng giây, vì muốn mua thì phải biết giá', why: 'Giá chỉ cần lúc đặt lệnh, còn chọn mã nào là do lợi nhuận quý quyết định. Mà đã giữ ba tháng thì cũng không cần giá cập nhật từng giây.' },
        { id: 'ngoai', text: 'Khối ngoại trong phiên, vì họ mua mã nào thì mã đó tốt', why: 'Đó là một ý tưởng khác, chưa ai kiểm tra, và con số đó chỉ nói về một buổi. Luật của bạn dựa vào lợi nhuận quý và giữ ba tháng.' },
        { id: 'ca-bon', text: 'Cả bốn ô, vì càng nhiều dữ liệu thì chọn càng chuẩn', why: 'Luật không dùng tới dữ liệu nào thì nối thêm dữ liệu đó cũng không đổi được mã nào. Bạn chỉ có thêm bốn chỗ có thể hỏng.' },
      ],
    },
    {
      id: 'b57-chi-bao-ban-san',
      text: 'Một trang web bán [[chibao|indicator]] tên là “Sức mạnh khối ngoại”, chạy từ 0 tới 100, giá 2 triệu đồng một tháng, dành cho người giao dịch hợp đồng tương lai [[vn30|VN30]]. Trước khi trả tiền, bạn chỉ được hỏi một câu. Bạn hỏi gì?',
      options: [
        { id: 'cong-gi', right: true, text: 'Nó cộng những mã nào, và mấy giờ thì có số?', why: 'Một con số tính sẵn luôn mang theo lựa chọn của người tính. Nếu nó cộng cả sàn, hoặc tới sau giờ đóng cửa mới có, thì thuật toán của bạn không dùng được, dù thang điểm trông đẹp tới đâu.' },
        { id: 'khach', text: 'Đã có bao nhiêu người trả tiền để dùng nó rồi?', why: 'Đông người mua chỉ cho thấy trang web này bán hàng giỏi. Bạn vẫn chưa biết con số được tính từ cái gì.' },
        { id: 'tuong-quan', text: 'Đường của nó bám sát giá hợp đồng VN30 tới bao nhiêu phần trăm?', why: 'Bám sát giá trong cùng một ngày thì dễ, chỉ cần đợi giá chạy xong rồi mới tính. Bạn phải biết mấy giờ có số thì độ bám sát đó mới có ý nghĩa.' },
        { id: 'giam', text: 'Trả trước một năm thì có được giảm giá không?', why: 'Dù được giảm giá, nếu nó không đo đúng thứ bạn cần thì vẫn là mất tiền. Bạn nên hỏi giá sau khi đã biết nó đo cái gì.' },
      ],
    },
    {
      id: 'b57-bien-dong',
      text: 'Cổng dữ liệu có thêm ô [[vix|VN30-VIX]], đo mức biến động của VN30. Sáng nay con số này vọt từ 18 lên 35. Thuật toán của bạn đang [[vithemua|long]] một hợp đồng, với [[catlo|stop-loss]] cách giá vào 5 điểm. Ô đó cho bạn biết điều gì?',
      options: [
        { id: 'lac', right: true, text: 'Giá sắp dao động mạnh hơn, stop-loss 5 điểm dễ bị chạm hơn', why: 'Chỉ số này đo xem thị trường đang dự đoán giá sẽ dao động mạnh tới đâu, chứ không cho biết giá sẽ lên hay xuống. Việc nên làm là xem lại khối lượng lệnh và khoảng cách stop-loss.' },
        { id: 'giam', text: 'Giá sắp giảm, nên đóng vị thế long rồi chuyển sang short', why: 'Nhiều người gọi nó là “chỉ số sợ hãi” nên dễ hiểu thành giá sắp giảm. Con số 35 chỉ nói rằng giá sẽ dao động rộng, về cả hai phía.' },
        { id: 'tang', text: 'Thị trường sợ hãi quá mức, nên mua thêm một hợp đồng nữa', why: 'Đó là một giả thuyết phải kiểm tra riêng. Thêm hợp đồng đúng lúc giá dao động mạnh thì mỗi điểm đi ngược sẽ lấy của bạn gấp đôi tiền.' },
        { id: 'khong', text: 'Không cho biết gì, vì luật của thuật toán chỉ dùng giá', why: 'Luật vào lệnh có thể chỉ dùng giá. Nhưng mức stop-loss 5 điểm được đặt khi giá còn dao động nhẹ, và điều kiện đó vừa thay đổi.' },
      ],
    },
  ],
};
