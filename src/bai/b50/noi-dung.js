import { mang, nguyen, theo, trong } from '../kiem.js';

const VN = [-0.2, 0, 0.3], GIOI = [0, 10, 30], VONG = [1, 2, 5];
const mot = (x) => typeof x === 'string' && /^(-0\.2|0|0\.3)\/(0|10|30)\/(1|2|5)$/.test(x);
const hop = theo({
  thu: (x) => mang(x, mot, 27), vn: (x) => trong(x, VN), gioi: (x) => trong(x, GIOI), vong: (x) => trong(x, VONG),
  chiu: (x) => x === true, V: (x) => nguyen(x, 60, 200), cao: (x) => nguyen(x, 60, 200), hoa: (x) => x === true, xong: (x) => x === true,
});

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 8,
  kiemPhieu: (g) => trong(g, ['khong', 'am', 'duong', 'gioi']),
  kiemVan: (p) => !Array.isArray(p) && hop(p) && Object.keys(p).length > 0,
  tom: {
    y: 'Giao dịch hợp đồng VN30 với nhau là zero-sum game, và sau khi trừ thuế phí thì cả nhóm bị lỗ. Đầu tư dài hạn vào cổ phiếu thì tổng có thể dương, vì chính công ty làm ra thêm tiền. Có dùng thuật toán hay không cũng không đổi được điều đó.',
    choi: 'Thử mọi cách để 100 desk giao dịch với nhau cộng lại có lãi, rồi kéo giá trị của một công ty và xem bảy nhà đầu tư lãi lỗ thế nào.',
  },
  cauHoi: [
    {
      id: 'b50-tang-khong-tin',
      text: 'Một [[cophieu|cổ phiếu]] tăng 40% trong hai tuần. Công ty không có tin gì mới, lãi quý này vẫn y như quý trước. Bạn mua từ đầu, bán đúng đỉnh và lãi 40%. Khoản lãi đó từ đâu ra?',
      options: [
        { id: 'nguoi-mua', right: true, text: 'Từ túi những người mua sau bạn', why: 'Trong hai tuần đó công ty không làm ra thêm gì, nên tiền chỉ chuyển từ túi người này sang túi người kia. Người mua ở đỉnh đang giữ đúng thứ bạn từng giữ, với giá đắt hơn 40%. Muốn hòa vốn, họ cần công ty lớn lên thật, hoặc cần một người mua tiếp theo.' },
        { id: 'cong-ty', text: 'Từ công ty, vì giá tăng nghĩa là công ty đáng giá hơn', why: 'Giá chỉ là mức người ta chịu trả lúc này. Lãi của công ty không đổi, và khi cổ phiếu cũ được mua đi bán lại thì công ty cũng không nhận được đồng nào.' },
        { id: 'tu-sinh', text: 'Từ thị trường, vì giá lên thì ai đang giữ cũng có lãi', why: 'Người đang giữ mới chỉ có lãi trên giấy. Muốn biến nó thành tiền thì phải có người khác bỏ tiền ra mua, nên khoản lãi vẫn đi ra từ túi một người cụ thể.' },
        { id: 'ban-khong', text: 'Từ những người đã short và bị buộc phải mua lại', why: 'Ở nơi cho phép short sell, chuyện này có thể góp một phần. Nhưng đề bài không nói có ai short, và nếu có thì người trả tiền cho bạn vẫn là người mua sau bạn.' },
      ],
    },
    {
      id: 'b50-giam-vong',
      text: 'Desk của bạn giao dịch hợp đồng VN30 trong ngày, mỗi phiên bốn [[vonggiaodich|round trip]]. Đo lại thì thuật toán không có lợi thế nào. Trưởng desk đề nghị giảm xuống còn một round trip mỗi phiên. Kết quả cả năm sẽ ra sao?',
      options: [
        { id: 'bot-lo', right: true, text: 'Về lâu dài vẫn lỗ, nhưng tiền phí chỉ còn một phần tư', why: 'Khi không có lợi thế, mỗi round trip mất trung bình đúng bằng tiền thuế phí. Giao dịch ít đi thì mất ít đi, nhưng vẫn chưa có lãi. Muốn có lãi, bạn phải tìm ra lý do khiến người ở phía bên kia trả tiền cho bạn.' },
        { id: 'hoa', text: 'Hòa vốn, vì không còn giao dịch quá nhiều', why: 'Bạn chỉ hòa vốn khi không phải trả phí, hoặc khi không giao dịch gì cả. Một round trip mỗi phiên thì mỗi năm vẫn là 250 lần trả phí.' },
        { id: 'lai', text: 'Chuyển sang có lãi, vì chỉ giữ lại những lệnh tốt nhất', why: 'Thuật toán không có lợi thế thì cũng không biết lệnh nào là tốt nhất. Bỏ đi ba phần tư số lệnh thì phần còn lại vẫn là lệnh ngẫu nhiên, chỉ ít hơn.' },
        { id: 'nhu-cu', text: 'Không đổi, vì tổng cả thị trường vẫn bằng 0', why: 'Tổng bằng 0 là nói về cả thị trường khi chưa trừ phí. Còn kết quả của riêng bạn thì phụ thuộc vào số lần bạn phải trả phí.' },
      ],
    },
    {
      id: 'b50-chia-lenh',
      text: 'Một quỹ hưu trí mua cổ phiếu để giữ mười năm. Họ dùng [[thucthi|execution algorithm]] để chia nhỏ lệnh, nhờ vậy mỗi lần mua tiết kiệm được 0,2%. Quỹ này có đang chơi một [[tongbang0|zero-sum game]] không?',
      options: [
        { id: 'khong', right: true, text: 'Không, phần lớn lãi đến từ mười năm công ty làm ăn', why: 'Mười năm đủ dài để công ty làm ra thêm lợi nhuận, và người bán cho quỹ hôm nay không mất phần đó. Cộng tất cả mọi người lại vẫn có thể ra số dương, dù nếu các công ty làm ăn kém thì cũng có thể âm.' },
        { id: 'thuat-toan', text: 'Có, vì dùng thuật toán là để giành phần của người khác', why: 'Thuật toán ở đây chỉ giúp mua được giá tốt hơn, và sách cũng xếp execution algorithm ra ngoài nhóm zero-sum game (tr. 200). Muốn biết đang chơi trò nào thì phải xem tiền lãi đến từ đâu.' },
        { id: 'co-nguoi-ban', text: 'Có, vì quỹ mua được thì phải có người bán', why: 'Lệnh nào cũng có hai bên. Người bán cần tiền ngay, người mua muốn giữ mười năm, nên cả hai đều có thể hài lòng.' },
        { id: 'hai-phan', text: 'Có, vì 0,2% tiết kiệm được là tiền người khác mất', why: 'Riêng khoản nhỏ này thì có thể đúng. Nhưng so với lợi nhuận mười năm của các công ty thì 0,2% quá bé, không quyết định được kết quả chung.' },
      ],
    },
  ],
};
