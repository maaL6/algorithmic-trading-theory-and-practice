import { nguyen, theo, trong } from '../kiem.js';
import { SAN } from './mo-phong.js';

const bat = (x) => typeof x === 'boolean';

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 6,
  kiemPhieu: (g) => trong(g, ['dong', 'dao', 'giu', 'cho']),
  // thuoc: đang xem theo thang của sách; daThuoc, daChay: đã bấm hai nút ở hình đầu; buoc: số bước đã kiểm tra; lenh: quyết định đã chọn; luc: quyết định khi đã qua mấy bước; san: cả sàn giao dịch bao nhiêu tỷ.
  kiemVan: theo({ thuoc: bat, daThuoc: bat, daChay: bat, buoc: (x) => nguyen(x, 0, 3), lenh: (x) => trong(x, [null, 'mua', 'ngoai', 'ban']), luc: (x) => nguyen(x, 0, 3), san: (x) => trong(x, SAN) }),
  tom: {
    y: 'Con số mua bán của khối ngoại chỉ đáng để ý khi nó đủ lớn so với cả thị trường. Muốn đọc đúng, bạn phải bỏ giao dịch thỏa thuận ra, so với giá trị giao dịch cả sàn, rồi cộng thêm phần hợp đồng tương lai.',
    choi: 'Xem một cú rơi của khối ngoại theo thang ngưỡng của sách, rồi kiểm tra một bản tin mua ròng trước khi quyết định long, short hay đứng ngoài.',
  },
  cauHoi: [
    {
      id: 'b59-phien-vang',
      text: 'Hôm nay thị trường vắng, cả sàn chỉ giao dịch 10.000 tỷ đồng. [[khoingoai|Khối ngoại]] [[muarong|mua ròng]] 150 tỷ trên VN30, đã bỏ giao dịch thỏa thuận ra. Trong bảng tính bằng tiền, 100–200 tỷ là xu hướng yếu. Trong bảng phần trăm, 0,8–2% của cả sàn là xu hướng tốt trong ngắn hạn. Bạn xếp phiên này vào mức nào?',
      options: [
        { id: 'tot', right: true, text: 'Tốt trong ngắn hạn, vì 150 tỷ là 1,5% cả sàn', why: '150 ÷ 10.000 = 1,5%. Bảng tính bằng tiền chỉ khớp với bảng phần trăm khi cả sàn giao dịch khoảng 25.000 tỷ. Khi thị trường nhỏ đi thì cùng số tiền đó có ảnh hưởng lớn hơn.' },
        { id: 'yeu', text: 'Yếu, vì tiền thì nên đo bằng tiền, không cần đổi ra phần trăm', why: 'Đo bằng tiền thì dễ đọc, nhưng ngưỡng 200 tỷ được đặt ra cho một thị trường lớn gấp hai lần rưỡi hôm nay.' },
        { id: 'cho-khop', text: 'Chưa xếp vội, chờ hôm nào hai bảng cho ra cùng một mức', why: 'Hai bảng lệch nhau là chuyện bình thường khi quy mô thị trường thay đổi. Chờ chúng khớp nhau tức là chờ thị trường quay lại đúng quy mô lúc sách được viết.' },
        { id: 'rat-manh', text: 'Rất mạnh, vì 150 trên 10.000 là 15%', why: '150 ÷ 10.000 là 1,5%. Chỉ cần đặt sai dấu phẩy là bạn đã nhảy lên hai mức trong bảng.' },
      ],
    },
    {
      id: 'b59-hai-cho',
      text: 'VN30 ở 1.600 điểm, mỗi điểm trị giá 100.000 đồng. Khối ngoại bán ròng 240 tỷ cổ phiếu VN30, nhưng cùng lúc đó lại mua ròng 4.500 [[hopdongtuonglai|hợp đồng tương lai]] VN30. Cộng cả hai thị trường thì họ đang nghiêng về phía nào?',
      options: [
        { id: 'mua-3000', right: true, text: 'Mua ròng khoảng 3.000 hợp đồng', why: 'Một hợp đồng trị giá 1.600 × 100.000 = 160 triệu, nên 240 tỷ cổ phiếu tương đương 1.500 hợp đồng bán ra. Lấy 4.500 − 1.500 thì còn mua ròng 3.000.' },
        { id: 'ban', text: 'Bán ròng, vì mua cổ phiếu mới phải bỏ tiền thật ra', why: '4.500 hợp đồng tương đương 720 tỷ cổ phiếu, gấp ba lần số họ bán ra. Nếu bỏ qua phái sinh thì bạn bỏ qua đúng phần lớn hơn.' },
        { id: 'mua-4260', text: 'Mua ròng khoảng 4.260 hợp đồng', why: 'Con số này là 4.500 trừ 240, tức là lấy số hợp đồng trừ đi số tỷ đồng. Bạn phải đổi 240 tỷ ra hợp đồng trước rồi mới trừ được.' },
        { id: 'khong-cong', text: 'Không cộng được, vì một bên là tiền còn một bên là số hợp đồng', why: 'Vẫn đổi được: bạn lấy giá trị cổ phiếu chia cho giá trị của một hợp đồng thì hai bên về cùng đơn vị.' },
      ],
    },
    {
      id: 'b59-tin-ban-rong',
      text: 'Bản tin viết: “Khối ngoại bán ròng 760 tỷ trên VN30, mạnh nhất tháng”. Tách ra thì −800 tỷ là một [[thoathuan|giao dịch thỏa thuận]], trong đó một quỹ ngoại bán riêng cho một quỹ trong nước, còn phần khớp lệnh trên sàn là +40 tỷ. Cả sàn giao dịch 20.000 tỷ. Thuật toán của bạn đang long một hợp đồng. Bạn làm gì?',
      options: [
        { id: 'yen', right: true, text: 'Để thuật toán chạy bình thường, coi như hôm nay không có tín hiệu', why: 'Bỏ giao dịch thỏa thuận ra thì còn +40 tỷ, bằng 0,2% cả sàn. Hai quỹ sang tay cho nhau ở mức giá tự hẹn thì không cho biết trên sàn ai đang muốn mua hay muốn bán.' },
        { id: 'dong', text: 'Đóng hợp đồng long, vì họ bán mạnh nhất tháng thì nên tránh', why: 'Tiêu đề ghi đúng con số, nhưng toàn bộ phần bán ròng đến từ một giao dịch riêng giữa hai quỹ.' },
        { id: 'mua-them', text: 'Long thêm một hợp đồng, vì phần khớp lệnh trên sàn thật ra là dương', why: 'Đúng là dương, nhưng chỉ có 40 tỷ, tức 0,2% cả sàn. Sách xếp mức dưới 50 tỷ là chưa có dấu hiệu rõ.' },
        { id: 'xoa', text: 'Xóa phiên này khỏi dữ liệu, vì đã lẫn giao dịch thỏa thuận thì không dùng được', why: 'Khi đã tách được hai phần thì bạn chỉ cần bỏ phần thỏa thuận. Con số 40 tỷ khớp lệnh vẫn dùng được, và nó cho biết hôm nay không có gì đáng kể.' },
      ],
    },
  ],
};
