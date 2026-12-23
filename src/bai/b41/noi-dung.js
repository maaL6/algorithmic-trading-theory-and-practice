import { mang, nguyen, theo, trong } from '../kiem.js';

const chia = (x) => mang(x, (k) => nguyen(k, 0, 60), 5) && x.length === 5;
const du = (x) => chia(x) && x.reduce((s, k) => s + k, 0) === 60;
const LA = ['thuong', 'la', 'to'];
const hop = theo({
  q: chia, thu: (x) => mang(x, du, 60), dai: (x) => typeof x === 'boolean',
  la: (x) => trong(x, LA), xem: (x) => mang(x, (k) => trong(k, LA), 3),
});

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['dau', 'deu', 'kl', 'cuoi']),
  kiemVan: (p) => !Array.isArray(p) && Object.keys(p).length > 0 && hop(p),
  tom: {
    y: 'Muốn biết mình đặt lệnh khéo hay vụng, bạn so giá khớp trung bình với VWAP hoặc TWAP của ngày hôm đó. Nhưng một ngày đẹp chưa nói lên điều gì, và lệnh quá lớn thì kéo cả VWAP đi theo.',
    choi: 'Chia 60.000 cổ phiếu vào năm khung giờ, so kết quả với VWAP và TWAP, rồi chạy các cách chia đó qua 1.000 ngày.',
  },
  thuatNgu: {
    lenhla: ['Outlier trade', 'Giao dịch rất lớn, khớp ở giá cao hoặc thấp khác thường, sách gọi là giao dịch ngoại lệ. Chỉ một giao dịch như vậy cũng đủ kéo lệch VWAP của cả ngày.'],
  },
  cauHoi: [
    {
      id: 'b41-ban-cao-hon',
      text: 'Lần này bạn bán. Giá khớp trung bình của bạn là 30.300 đồng, còn [[vwap|VWAP]] cả ngày là 30.000 đồng. Sách tính VWAP cost sao cho số dương nghĩa là bị thiệt. Kết quả của bạn là bao nhiêu?',
      options: [
        { id: 'am-tot', right: true, text: '−1%, kết quả tốt', why: 'Với lệnh bán thì phải đổi dấu: −1 × (30.300 − 30.000) ÷ 30.000 = −1%. Số âm nghĩa là bạn không bị thiệt, vì bạn bán được cao hơn giá trung bình của cả ngày.' },
        { id: 'duong-xau', text: '+1%, kết quả xấu', why: 'Đây là kết quả của một người mua ở giá đó. Mua cao hơn VWAP là thiệt, còn bán cao hơn VWAP lại là lợi, nên công thức phải đổi dấu theo chiều của lệnh.' },
        { id: 'am-xau', text: '−1%, kết quả xấu', why: 'Con số thì đúng nhưng bạn đang hiểu ngược. Công thức này đo phần bị thiệt, nên số âm nghĩa là bạn được lợi so với VWAP.' },
        { id: 'khong', text: '0%, vì chênh 300 đồng không đáng kể', why: 'Nếu bán 60.000 cổ phiếu thì 300 đồng mỗi cổ phiếu là 18 triệu đồng. Phép chia cho ra đúng 1%, không thể làm tròn về 0 được.' },
      ],
    },
    {
      id: 'b41-khoe-diem',
      text: 'Một công ty khoe rằng tháng này cả 20 lệnh họ mua cho khách đều rẻ hơn VWAP. Bạn xem lại thì thấy tháng đó gần như ngày nào giá cũng tăng, và họ luôn mua hết ngay lúc mở cửa. Bạn kết luận gì?',
      options: [
        { id: 'gia-len', right: true, text: 'Kết quả đẹp nhờ giá lên, chưa cho thấy tay nghề', why: 'Khi giá tăng cả ngày thì ai mua sớm cũng rẻ hơn giá trung bình. Muốn biết họ đặt lệnh giỏi hay không, bạn phải xem cả những ngày giá xuống, vì khi đó cách mua này sẽ cho kết quả rất xấu.' },
        { id: 'gioi', text: 'Họ giỏi thật, vì 20 trên 20 thì khó mà do may', why: 'Hai mươi ngày cùng tăng thì gần như chỉ là một lần gặp may, lặp lại hai mươi lần. Con số 20 trên 20 chỉ đáng tin khi 20 ngày đó thật sự khác nhau.' },
        { id: 'hoc', text: 'Nên làm theo họ: từ nay cứ mở cửa là mua hết', why: 'Mua dồn một chỗ thì lệnh của bạn tự đẩy giá lên, còn kết quả thì phụ thuộc hoàn toàn vào hướng giá hôm đó. Tính qua nhiều ngày, cách này tốn hơn chia nhỏ lệnh.' },
        { id: 'gian', text: 'Họ gian lận, vì không ai thắng VWAP mãi được', why: 'Số liệu của họ có thể hoàn toàn đúng. Vấn đề là cách hiểu số liệu đó: trong một tháng giá tăng, ai mua sớm cũng thắng VWAP.' },
      ],
    },
    {
      id: 'b41-quay-vong',
      text: 'Một chiến lược lãi 9% mỗi năm khi chưa trừ chi phí. Mỗi tháng một lần, nó bán hết danh mục cũ rồi mua danh mục mới, và mỗi round trip như vậy tốn 0,4%. Cuối năm còn lãi khoảng bao nhiêu?',
      options: [
        { id: 'bon-hai', right: true, text: '4,2%', why: 'Mười hai round trip × 0,4% = 4,8%, lấy 9% trừ đi thì còn 4,2%. Mỗi lần tốn trông rất nhỏ, nhưng nhân với số lần quay vòng thì mất hơn nửa phần lãi.' },
        { id: 'tam-sau', text: '8,6%', why: 'Bạn mới trừ một round trip. Danh mục được thay mỗi tháng, nên khoản 0,4% lặp lại mười hai lần trong năm.' },
        { id: 'chin', text: '9%, nếu lần nào cũng mua đúng bằng VWAP', why: 'Mua đúng bằng VWAP chỉ có nghĩa là bạn không mua đắt hơn giá trung bình của ngày. Bạn vẫn phải trả phí, thuế, và vẫn chịu phần giá do lệnh của mình đẩy lên.' },
        { id: 'am', text: 'Lỗ khoảng 0,6%', why: 'Bạn ra con số này khi tính 24 round trip mỗi năm: 9% − 24 × 0,4% = −0,6%. Ở đây mỗi tháng chỉ có một round trip, vì bán danh mục cũ và mua danh mục mới đã gộp chung.' },
      ],
    },
  ],
};
