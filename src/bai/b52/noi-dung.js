import { mang, theo, trong } from '../kiem.js';
import { CAU, DONG, LUOT } from './ho-so.js';

const khac = (x) => new Set(x).size === x.length;
const hop = theo({
  gia: (x) => trong(x, ['cu', 'nay']), chay: (x) => x === true, tra: (x) => x === true, nop: (x) => x === true, bom: (x) => trong(x, ['lua', 'chua', 'tin']),
  hoi: (x) => mang(x, (k) => trong(k, Object.keys(CAU)), LUOT) && khac(x), danh: (x) => mang(x, (k) => DONG.some((d) => d.id === k), DONG.length) && khac(x),
});

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, ['nhu', 'it', 'hoa', 'lo']),
  kiemVan: (p) => !Array.isArray(p) && hop(p) && Object.keys(p).length > 0,
  tom: {
    y: 'Kẻ lừa đảo hay khoe thắng 100%, báo lệnh sau khi giá đã chạy, né đưa sao kê, và kéo bạn vào nhóm kín để thu phí. Bảy dấu hiệu trong sách giúp bạn loại nhanh, nhưng không thấy dấu hiệu nào cũng chưa có nghĩa là nên giao tiền.',
    choi: 'Theo tin báo lệnh của một nhóm chat trong 20 phiên, rồi đọc lại đoạn chat, hỏi thêm vài câu và tìm ra các dấu hiệu lừa đảo.',
  },
  thuatNgu: {
    uythac: ['Ủy thác đầu tư (managed account)', 'Giao tiền hoặc quyền đặt lệnh để người khác giao dịch thay mình. Ở Việt Nam, đây là việc của công ty quản lý quỹ có giấy phép.'],
  },
  cauHoi: [
    {
      id: 'b52-nam-phan-tram',
      text: 'Một người viết code rất giỏi cho bạn xem toàn bộ mã nguồn của mình. Anh ấy mời bạn [[uythac|ủy thác]] 200 triệu, hứa lãi 5% mỗi tháng và không có rủi ro. Bạn nghĩ sao?',
      options: [
        { id: 'do', right: true, text: 'Từ chối, vì chỉ riêng lời hứa không rủi ro đã đủ để dừng', why: 'Lãi 5% mỗi tháng cộng dồn thành khoảng 80% một năm, và không ai làm được như vậy mà không có rủi ro. Biết viết code chỉ loại bớt được một trong bảy dấu hiệu, còn lời hứa kia lại đúng là thứ mà trò lừa nào kiểu này cũng dùng.' },
        { id: 'code', text: 'Yên tâm hơn, vì kẻ lừa đảo thường không biết viết code', why: 'Sách viết là kẻ lừa đảo thường không biết lập trình. Suy ngược lại rằng ai biết lập trình thì thật thà là sai. Dấu hiệu này chỉ dùng được theo một chiều.' },
        { id: 'khiem-ton', text: 'Đáng thử, vì 5% là khiêm tốn so với lời hứa gấp đôi vốn', why: 'Đặt cạnh lời hứa gấp đôi vốn thì 5% nghe có vẻ vừa phải. Nhưng cộng dồn 12 tháng thì nó thành khoảng 80%, cao hơn hẳn phần lớn quỹ chuyên nghiệp.' },
        { id: 'mot-nua', text: 'Giao thử 20 triệu trước, nếu tháng nào cũng có lãi thì tăng dần', why: 'Trả lãi đều trong vài tháng đầu là cách quen thuộc để bạn tự gửi thêm tiền. Khoản thử nhỏ không kiểm chứng được lời hứa, nó chỉ khiến bạn tin hơn.' },
      ],
    },
    {
      id: 'b52-rut-tien',
      text: 'Một người quen của bạn đã chuyển 20 triệu vào một ứng dụng, và màn hình báo lãi 9 triệu. Khi muốn rút tiền, họ bị đòi nộp trước 3 triệu tiền thuế. Bạn khuyên họ làm gì?',
      options: [
        { id: 'dung', right: true, text: 'Không nộp thêm, giữ bằng chứng, báo ngân hàng và công an', why: 'Khoản lãi đó chỉ là con số do kẻ lừa đảo cho hiện lên màn hình. Bộ Công an đã cảnh báo đúng kiểu này: bắt nộp thêm thuế, phí rồi mới cho rút. Nộp xong sẽ lại có khoản khác. Báo càng sớm thì càng có cơ hội lần theo dòng tiền.' },
        { id: 'nop', text: 'Nộp 3 triệu, vì rút được 29 triệu thì vẫn có lời', why: 'Phép tính này chỉ đúng nếu 29 triệu có thật. Khi bạn giao dịch qua công ty chứng khoán, thuế được trừ thẳng vào giao dịch, không ai bắt bạn chuyển riêng một khoản rồi mới cho rút.' },
        { id: 'rut-it', text: 'Rút thử một triệu trước để xem tiền có thật không', why: 'Có khi họ cho rút thật một khoản nhỏ để bạn tin rồi nạp thêm. Rút được một triệu chưa chứng minh được là 28 triệu còn lại có thật.' },
        { id: 'cho', text: 'Cứ để đó cho lãi thêm, rồi rút một lần cho đỡ tốn phí', why: 'Để càng lâu thì càng khó lần theo dấu vết, và họ càng có thời gian gỡ ứng dụng. Con số lãi thì vẫn sẽ tăng đều, vì chính họ gõ nó vào.' },
      ],
    },
    {
      id: 'b52-kiem-thu-dep',
      text: 'Một người bán bot gửi bạn kết quả [[kiemthu|backtest]] năm năm lãi rất đều, giá bot là 10 triệu. Nhiều người khen anh ấy lịch sự và trả lời nhanh. Bạn xin thêm thứ gì trước tiên?',
      options: [
        { id: 'sao-ke', right: true, text: 'Sao kê đầy đủ của tài khoản thật đang chạy con bot này', why: 'Backtest thì muốn đẹp cỡ nào cũng làm được, chỉ cần thử nhiều bộ tham số rồi giữ lại bộ đẹp nhất. Sao kê thật có cả lệnh lỗ, có phí và có giá khớp thật. Nếu anh ấy né thì bạn đã có câu trả lời.' },
        { id: 'muoi-nam', text: 'Một bản backtest dài hơn, chạy trên dữ liệu của cả mười năm', why: 'Đó vẫn là thứ anh ấy tự làm và tự chọn. Kéo dài gấp đôi cũng không cho biết con bot chạy tiền thật ra sao.' },
        { id: 'anh', text: 'Ảnh chụp các lệnh lãi trong tuần này', why: 'Bạn sẽ nhận được những lệnh đẹp nhất. Không ai tự chụp lệnh lỗ để gửi cho bạn.' },
        { id: 'khach', text: 'Số điện thoại của vài khách đã mua để hỏi thăm', why: 'Bạn gọi được cho ai là do người bán chọn. Theo sách, khoảng 95% tài khoản trong các nhóm kín là tài khoản giả do chính kẻ lừa đảo điều khiển (tr. 206), nên vài số điện thoại này cũng có thể là người của họ.' },
      ],
    },
  ],
};
