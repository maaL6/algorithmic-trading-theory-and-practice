import { mang, nguyen, theo, trong } from '../kiem.js';

const MA_GHEP = (x) => typeof x === 'string' && /^[sp-]{4}$/.test(x);

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 8,
  kiemPhieu: (g) => trong(g, ['khong', 'muoi', 'bon', 'tam']),
  kiemVan: theo({ phien: (x) => nguyen(x, 0, 99), tram: (x) => typeof x === 'boolean', p: (x) => nguyen(x, 80, 100), cach: (x) => trong(x, ['tin', 'doc']), thuDoc: (x) => typeof x === 'boolean', ghep: MA_GHEP, nop: (x) => mang(x, MA_GHEP, 40) }),
  tom: {
    y: 'Phần mềm có sẵn như AmiBroker giúp bạn thử ý tưởng trong vài giờ, nhưng nó không tự biết tài khoản đang giữ gì. Tự viết bằng Python thì kiểm soát được hết, đổi lại tốn nhiều công hơn.',
    choi: 'Cho một hệ thống làm bằng AmiBroker chạy 100 phiên rồi đếm số phiên bị lệch, sau đó chọn module nào dùng phần mềm có sẵn, module nào tự viết để kịp hạn sáu tuần.',
  },
  thuatNgu: {
    phanmemsan: ['Phần mềm bên thứ ba (third-party software)', 'Công cụ do công ty khác làm sẵn, như AmiBroker, MetaTrader hay TradingView. Bạn cài vào rồi dùng chứ không phải tự viết.'],
    afl: ['AFL', 'Ngôn ngữ lập trình riêng của AmiBroker, dùng để viết công thức tính tín hiệu và quy tắc mua bán.'],
  },
  cauHoi: [
    {
      id: 'b53-tam-quy',
      text: 'Bạn có ý tưởng mới: mỗi quý mua 20 công ty có lợi nhuận tăng đều suốt 8 quý, dựa trên [[baocaotaichinh|báo cáo tài chính]]. Bạn muốn backtest ý tưởng này trên 10 năm đã qua. Bạn dùng công cụ nào?',
      options: [
        { id: 'python', right: true, text: 'Python, với kho báo cáo tài chính tải về máy', why: 'Quy tắc này dựa hoàn toàn vào số liệu kinh doanh, mà phần mềm có sẵn thì không có đủ số liệu đó cho công ty Việt Nam (tr. 210). Hơn một nghìn công ty nhân với 40 quý thì phải có kho dữ liệu, không nhập tay nổi.' },
        { id: 'ami', text: 'AmiBroker, vì phần mềm này backtest nhanh nhất', why: 'AmiBroker nhanh khi dữ liệu là giá và khối lượng. Nó không có sẵn báo cáo tài chính của công ty Việt Nam, nên bạn phải tự gom rồi nạp vào. Mà đã gom được rồi thì dùng Python luôn cho tiện.' },
        { id: 'tay', text: 'Không cần công cụ, mỗi quý chọn một lần thì làm tay được', why: 'Chọn cho quý tới thì làm tay được. Nhưng muốn biết quy tắc có đáng tin không, bạn phải chọn lại 40 lần trong quá khứ, mỗi lần xét cả nghìn công ty.' },
        { id: 'chi-bao', text: 'TradingView, tìm một indicator về giá để thay cho lợi nhuận', why: 'Làm vậy là đổi ý tưởng cho vừa với công cụ. Kết quả chỉ nói về indicator đó, không nói gì về các công ty có lợi nhuận tăng 8 quý liền.' },
      ],
    },
    {
      id: 'b53-hai-thuat-toan',
      text: 'Hai thuật toán A và B chạy trên cùng một tài khoản và cùng giao dịch một hợp đồng. A đang [[vithemua|long]] 2, B đang [[vitheban|short]] 1, nên tài khoản chỉ ghi long 1. Trước mỗi lệnh, A đọc tài khoản, thấy 1, tưởng mình còn thiếu nên mua thêm 1. Bạn sửa thế nào?',
      options: [
        { id: 'so-rieng', right: true, text: 'Gắn mã riêng cho lệnh của từng thuật toán, rồi đối chiếu tổng với tài khoản', why: 'Tài khoản chỉ ghi con số gộp. Bạn cần sổ riêng cho A và B, dựng từ các lệnh đã khớp có gắn mã, và cộng hai sổ lại phải ra đúng con số trong tài khoản.' },
        { id: 'thoi-doc', text: 'Không cho A đọc tài khoản nữa, để A tin vào sổ của chính nó', why: 'Như vậy là quay về lỗi cũ: chỉ cần một lệnh không khớp là sổ của A sai mà không ai biết.' },
        { id: 'chia-doi', text: 'Cho A lấy số trong tài khoản nhân đôi lên làm vị thế của mình', why: 'Hôm nay A long 2 còn B short 1, nhưng ngày mai có thể khác hẳn. Không có tỷ lệ cố định nào giữa con số gộp và phần của A.' },
        { id: 'lan-luot', text: 'Cho A đọc tài khoản hai lần liên tiếp trước khi mua', why: 'Đọc bao nhiêu lần thì vẫn là con số gộp của hai thuật toán. Con số đó đúng, nhưng nó không cho biết riêng A đang giữ bao nhiêu.' },
      ],
    },
    {
      id: 'b53-mot-tuan-mot-lan',
      text: 'Bạn có một quy tắc chỉ dùng giá đóng cửa, trung bình mỗi tuần cho ra một [[tinhieu|tín hiệu]]. Bạn đang tự đặt lệnh trong ngày và thấy vẫn ổn. Có nên bỏ ra hai tháng để viết một hệ thống Python cho quy tắc này không?',
      options: [
        { id: 'san', right: true, text: 'Chưa nên, cứ để phần mềm có sẵn báo tín hiệu rồi tự đặt lệnh và ghi sổ', why: 'Mỗi tuần chỉ có một lệnh, quy tắc chỉ dùng giá, và bạn luôn xem tài khoản trước khi đặt lệnh, nên phần mềm có sẵn là đủ dùng. Hai tháng công đó để dành cho ý tưởng mà phần mềm có sẵn không làm được.' },
        { id: 'viet', text: 'Nên, vì bạn thạo Python và tự viết thì kiểm soát được hết', why: 'Viết được không có nghĩa là đáng viết. Hệ thống tự viết còn cần chăm sóc liên tục (tr. 211), mà đổi lại bạn chỉ khỏi phải đặt một lệnh mỗi tuần.' },
        { id: 'nhanh', text: 'Nên, vì hệ thống Python chạy nhanh hơn', why: 'Tín hiệu tính trên giá đóng cửa và bạn có cả ngày để đặt lệnh, nên nhanh hơn vài giây cũng chẳng thay đổi gì.' },
        { id: 'bo', text: 'Bỏ luôn quy tắc này, vì mỗi tuần một lệnh là quá ít', why: 'Ít lệnh thì đúng là phải chờ lâu mới đủ mẫu để tin, nhưng đó là chuyện của khâu backtest. Nó không giúp bạn chọn công cụ.' },
      ],
    },
  ],
};
