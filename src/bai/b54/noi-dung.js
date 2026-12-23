import { banGhi, mang, nguyen, so, theo, trong } from '../kiem.js';

const KHACH = ['moi', 'quy', 'ky-su', 'etf', 'tien-si', '12-nam'], CAU = ['luat', 'so', 'tay'];
const laKhach = (x) => trong(x, KHACH);
const baKhach = (g) => mang(g, laKhach, 3) && g.length === 3 && new Set(g).size === 3;

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 8,
  kiemPhieu: baKhach,
  kiemVan: theo({
    dang: laKhach, hoi: (x) => banGhi(x, laKhach, (v) => mang(v, (c) => trong(c, CAU), 3)), xep: (x) => banGhi(x, laKhach, (v) => trong(v, ['nhan', 'hen', 'tu-choi'])),
    ky: (x) => typeof x === 'boolean', lai: (x) => so(x, 0, 2), vong: (x) => nguyen(x, 1, 10), len: (x) => typeof x === 'boolean', xuong: (x) => typeof x === 'boolean',
  }),
  tom: {
    y: 'Thuật toán hợp với người đã có phương pháp rõ ràng mà làm tay không xuể, như quỹ lớn, quỹ ETF hay nhà đầu tư lâu năm. Người chưa có phương pháp thì có bot cũng không lãi được.',
    choi: 'Hỏi chuyện sáu khách muốn thuê bạn viết bot, quyết định nhận ai, rồi xem kết quả của từng người sau sáu tháng.',
  },
  thuatNgu: { chenthanh: ['Holy grail', 'Nghĩa đen là chén thánh. Trong nghề, đây là cách gọi một công thức thần kỳ tự kiếm ra tiền mỗi ngày. Thực tế không có công thức nào như vậy.'] },
  cauHoi: [
    {
      id: 'b54-ban-hang',
      text: 'Một chị bán hàng online để dành được 100 triệu đồng và chưa mua bán chứng khoán bao giờ. Chị hỏi có nên mua một con bot về chạy không. Bạn khuyên thế nào?',
      options: [
        { id: 'chua', right: true, text: 'Chưa nên, hãy học và thử với số tiền nhỏ, có phương pháp rồi tính tiếp', why: 'Bot cần một phương pháp để chạy, mà chị thì chưa có. Sách khuyên nhóm này bắt đầu nhỏ rồi cải thiện dần (tr. 214). Khi nào chị có sổ ghi lệnh đã trừ phí thì câu trả lời có thể khác.' },
        { id: 'nen', text: 'Nên, vì bot không biết sợ và không tham như người', why: 'Đúng là bot không run tay. Nhưng làm đều đặn theo một luật tệ thì chỉ lỗ đều đặn hơn.' },
        { id: 'loai-dat', text: 'Nên, miễn là chọn loại đắt tiền và có kết quả backtest đẹp', why: 'Muốn có backtest đẹp thì chỉ cần thử thật nhiều bộ tham số. Còn giá bán đắt thì không cho biết bot có lãi hay không.' },
        { id: 'khong-bao-gio', text: 'Không bao giờ nên, vì bot chỉ dành cho các quỹ lớn', why: 'Người có phương pháp ổn định cũng dùng được thuật toán, dù vốn không lớn. Chị đang thiếu phương pháp, mà phương pháp thì học được.' },
      ],
    },
    {
      id: 'b54-doc-bang',
      text: 'Một nhà đầu tư lãi đều suốt tám năm, có [[saoke|sao kê]] hẳn hoi. Khi bạn hỏi luật mua bán, anh nói: “Nhìn bảng điện là biết, không tả được”. Anh muốn bạn viết bot giao dịch thay anh. Bạn làm gì?',
      options: [
        { id: 'ghi', right: true, text: 'Hẹn lại, nhờ anh ghi lý do của từng lệnh để tìm ra luật', why: 'Anh có thứ quý nhất là kết quả thật, nhưng thuật toán thì cần luật rõ ràng. Anh ghi lý do từng lệnh trong vài tháng, sau đó bạn thử viết thành luật rồi backtest xem có ra kết quả giống anh không.' },
        { id: 'nhan', text: 'Nhận ngay, vì tám năm lãi thật là quá đủ', why: 'Tám năm đó đủ để tin anh, nhưng chưa đủ để viết code. Bạn sẽ phải tự nghĩ ra luật, và con bot lúc ấy chạy theo ý bạn chứ không theo cách của anh.' },
        { id: 'tu-choi', text: 'Từ chối, vì không tả được thì chỉ là ăn may', why: 'Lãi đều tám năm và có sao kê thì khó gọi là may. Nhiều người giỏi làm được mà không tả được, nên việc đầu tiên là giúp anh tả ra.' },
        { id: 'hoc-may', text: 'Nhận, rồi dùng machine learning để học từ sổ ghi lệnh tám năm của anh', why: 'Sổ ghi lệnh chỉ ghi những lần anh ra tay, không ghi những lần anh thấy rồi bỏ qua. Với vài nghìn lệnh, mô hình cũng dễ học thuộc lòng hơn là học ra luật.' },
      ],
    },
    {
      id: 'b54-tam-lenh',
      text: 'Một nhà đầu tư giữ cổ phiếu vài năm, mỗi năm khoảng tám lệnh, và lãi bền suốt 15 năm. Tuần nào anh cũng mất ba buổi tối đọc báo cáo tài chính để tìm mã. Thuật toán giúp anh được nhiều nhất ở việc gì?',
      options: [
        { id: 'quet', right: true, text: 'Quét báo cáo tài chính của mọi công ty, lọc ra vài mã để anh đọc', why: 'Anh tốn thời gian ở khâu đọc, còn khâu đặt lệnh thì gần như không. ALGOTRADE kể rằng họ quét báo cáo tài chính của hơn 1.600 công ty trong vài giờ (tr. 213). Nếu anh viết ra được tiêu chí lọc thì thuật toán làm phần đó rất tốt.' },
        { id: 'dat-lenh', text: 'Tự động đặt lệnh, để anh khỏi phải ngồi trước màn hình', why: 'Mỗi năm tám lệnh thì tự đặt mất chưa tới một giờ. Tự động hóa khâu này gần như không trả lại cho anh chút thời gian nào.' },
        { id: 'tang-lenh', text: 'Giao dịch dày hơn, để phương pháp tốt sinh lời nhanh hơn', why: 'Phương pháp của anh có lãi nhờ giữ vài năm. Giao dịch dày là một phương pháp khác, chưa được kiểm chứng, mà lại tốn nhiều phí hơn.' },
        { id: 'khong', text: 'Không giúp được gì, vì đầu tư dài hạn thì không cần thuật toán', why: 'Quyết định giữ vài năm vẫn là của anh. Nhưng việc đọc hàng nghìn báo cáo để tìm ra vài mã thì thuật toán làm nhanh hơn hẳn.' },
      ],
    },
  ],
};
