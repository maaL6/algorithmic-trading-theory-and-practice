import { mang, theo, trong } from '../kiem.js';

const muc = (x) => Number.isInteger(x) && x >= 1 && x <= 20; // khoảng cách tính bằng bước giá 0,1 điểm
const tran = (x) => trong(x, [999, 10, 3]);

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 8,
  kiemPhieu: (g) => trong(g, ['sat', 'vua', 'xa', 'ratxa']),
  kiemVan: theo({ em: (x) => mang(x, muc, 20) && x.length > 0, giu: muc, chieu: (x) => mang(x, tran, 3) }),
  tom: {
    y: 'Market making là đặt sẵn một lệnh mua và một lệnh bán ở hai bên mid price để thu phần spread. Cách này chỉ có lãi khi spread lớn hơn chi phí và cả hai bên đều khớp. Nếu chỉ một bên khớp, bạn sẽ giữ ngày càng nhiều hàng ngược chiều giá.',
    choi: 'Thử nhiều khoảng cách đặt lệnh trong một phiên yên ắng rồi chốt một mức, sau đó đặt giới hạn số hợp đồng được giữ cho phiên mà người mua đông gấp bốn người bán.',
  },
  thuatNgu: {
    giagiua: ['Mid price', 'Mức giá nằm chính giữa giá bid và giá ask tốt nhất. Bid là 1.699,9 và ask là 1.700,1 thì mid price là 1.700.'],
  },
  cauHoi: [
    {
      id: 'b17-ho-hep',
      text: '[[giacho|Bid và ask]] tốt nhất đang là 1.703,0 và 1.703,3. Phí cho một round trip là 0,43 điểm. Bot của bạn đặt lệnh đúng ở hai giá đó và làm trọn 80 round trip trong ngày. Cuối ngày kết quả thế nào?',
      options: [
        { id: 'lo', right: true, text: 'Lỗ khoảng 1 triệu đồng', why: 'Mỗi round trip thu được 0,3 điểm mà trả 0,43 điểm phí, tức là lỗ 0,13 điểm. Nhân với 80 là lỗ 10,4 điểm, khoảng 1,04 triệu đồng.' },
        { id: 'lai', text: 'Lãi khoảng 2,4 triệu đồng', why: 'Đây là 80 × 0,3 = 24 điểm, tức là phần spread khi chưa trừ phí. Phí của 80 round trip là 34,4 điểm, nhiều hơn cả phần spread thu được.' },
        { id: 'hoa', text: 'Gần hòa vốn, vì cả hai bên đều khớp đủ', why: 'Khớp đủ hai bên chỉ giúp bạn không phải giữ hợp đồng nào. Spread 0,3 điểm vẫn nhỏ hơn 0,43 điểm phí.' },
        { id: 'them', text: 'Chưa có lãi, phải khoảng 200 round trip mới đủ bù phí', why: 'Phí tính theo từng round trip chứ không phải trả một lần cho cả ngày. Lần nào cũng lỗ thì làm 200 lần còn lỗ nặng hơn 80 lần.' },
      ],
    },
    {
      id: 'b17-tien-mat',
      text: 'Bạn mang nguyên bot này sang chạy với một [[cophieu|cổ phiếu]] trên [[sangiaodich|HOSE]], trong khi tài khoản chỉ có tiền mặt. Lúc 9 giờ 15, lệnh mua bot đặt sẵn khớp được 1.000 cổ phiếu. Bao giờ bạn bán được số cổ phiếu đó?',
      options: [
        { id: 'kho', right: true, text: 'Phải chờ cổ phiếu về, và trong lúc chờ mà giá xuống thì bạn chịu lỗ', why: 'Cổ phiếu mua hôm nay phải tới chiều phiên thứ hai sau đó mới bán được. Muốn đặt lệnh ở cả hai bên ngay từ sáng thì bạn phải có sẵn cổ phiếu từ trước (tr. 54).' },
        { id: 'ngay', text: 'Vài phút sau là bot bán ra được, giống như với hợp đồng VN30', why: 'Hợp đồng VN30 mở rồi đóng được trong ngày, còn cổ phiếu thì phải chờ về tài khoản. Bot có gửi lệnh bán thì bạn cũng chưa có hàng để giao.' },
        { id: 'nhanh', text: 'Bán được ngay nếu đường truyền tới công ty chứng khoán đủ nhanh', why: 'Tốc độ giúp lệnh của bạn được xếp trước trong hàng chờ. Nó không rút ngắn được thời gian chờ cổ phiếu về tài khoản.' },
        { id: 'huy', text: 'Không cần bán, chỉ cần hủy lệnh là coi như chưa mua', why: 'Bạn chỉ hủy được lệnh chưa khớp. Lệnh đã khớp thì 1.000 cổ phiếu là của bạn, và giá lên xuống thế nào bạn cũng phải chịu.' },
      ],
    },
    {
      id: 'b17-doi-lai',
      text: 'Bốn nhóm đều nói mình đang làm market making cho cùng một cổ phiếu. Nhóm nào nói đúng?',
      options: [
        { id: 'hai-dau', right: true, text: 'Cả ngày đặt sẵn lệnh mua 10.000 cổ phiếu ở 24.950 và lệnh bán 10.000 cổ phiếu ở 25.050, ai cần thì khớp', why: 'Họ luôn sẵn sàng ở cả hai bên để người khác mua bán, và kiếm 100 đồng chênh lệch trên mỗi cổ phiếu. Nhờ họ mà mã này có thêm thanh khoản.' },
        { id: 'vong-tron', text: 'Ba tài khoản quen nhau mua đi bán lại với nhau suốt buổi sáng, để ai nhìn bảng điện cũng thấy mã này đang sôi động trở lại', why: 'Đây là cung cầu giả. Khối lượng thì cao nhưng họ chỉ mua bán với nhau để dụ người khác vào. Sách gọi những người làm vậy là đội lái (tr. 53).' },
        { id: 'tin', text: 'Gom hàng hai tuần, rồi nhờ các nhóm chat đăng tin sắp có hợp đồng lớn', why: 'Họ có lãi nhờ tung tin sai cho giá chạy, chứ không nhờ khoảng chênh giữa giá mua và giá bán. Đó là thao túng giá.' },
        { id: 'dat-huy', text: 'Đặt lệnh mua rất lớn cho giá nhích lên, rồi hủy trước khi khớp', why: 'Market maker cũng liên tục hủy rồi đặt lại lệnh nên thoạt nhìn thì giống nhau. Khác ở chỗ market maker đặt lệnh thật và sẵn sàng để nó khớp.' },
      ],
    },
  ],
};
