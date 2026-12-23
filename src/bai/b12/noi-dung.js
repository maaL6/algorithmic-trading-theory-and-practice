import { banGhi, mang, nguyen, theo, trong } from '../kiem.js';

const LUAT = ['quan-tinh', 'hoi-quy', 'luoi'], KIEU = ['ngang', 'xuhuong', 'manh'], THIEU = ['nhanh', 'tin', 'nhieu'];
// Phần còn lại trong danh sách của sách (tr. 37–39): mỗi thẻ tả việc làm, người học đoán desk của mình thiếu gì.
export const THE = [
  { id: 'quy', dung: 'tin', chu: 'Tính trước xem quỹ ETF sắp buộc phải mua mã nào, rồi mua trước họ vài tuần.', loi: 'Đây là ETF front-running (tr. 38, bài 19). Muốn làm thì phải đọc bản cáo bạch của quỹ và quy tắc của chỉ số.' },
  { id: 'chenh', dung: 'nhanh', chu: 'Cùng một thứ mà nơi này giá 100, nơi kia giá 101. Mua bên rẻ và bán bên đắt ngay trong tích tắc.', loi: 'Đây là arbitrage (tr. 38, bài 20). Khoảng chênh chỉ tồn tại tới khi có người lấp, và ai nhanh nhất thì lấp trước.' },
  { id: 'luot', dung: 'nhanh', chu: 'Vào rồi ra trong vài chục giây, trăm lần mỗi ngày, mỗi lần lãi một chút.', loi: 'Đây là scalping (tr. 38, bài 18). Lãi mỏng tới mức chỉ cần chậm một chút hoặc tốn thêm chút phí là hết.' },
  { id: 'cap', dung: 'nhieu', chu: 'Hai mã vốn hay đi cùng nhau bỗng lệch xa nhau. Mua mã yếu, bán mã mạnh, rồi chờ khoảng cách khép lại.', loi: 'Đây là pair trading, dạng đơn giản của chiến lược market-neutral (tr. 37, bài 13). Phía bán phải short sell cổ phiếu.' },
  { id: 'su-kien', dung: 'tin', chu: 'Một công ty vừa báo sẽ mua lại công ty khác. Ước lượng xem thương vụ có thành không rồi mới mua.', loi: 'Đây là event-driven (tr. 38, bài 16). Nhìn biểu đồ giá thì không biết được cổ đông có đồng ý hay không.' },
  { id: 'tao-lap', dung: 'nhanh', chu: 'Cả ngày để sẵn một lệnh mua và một lệnh bán ở sát hai bên giá, ăn phần chênh lệch ở giữa.', loi: 'Đây là market making (tr. 38, bài 17). Giá vừa nhích mà bạn chưa kịp dời lệnh cũ thì người khác lấy mất.' },
  { id: 'beta', dung: 'tin', chu: 'Chấm điểm mọi công ty theo độ rẻ, lãi và nợ, rồi chia tiền theo điểm.', loi: 'Đây là smart beta (tr. 39, bài 22). Cách này cần dữ liệu tài chính của tất cả công ty trên thị trường, cập nhật tự động.' },
  { id: 'thong-ke', dung: 'nhieu', chu: 'Xếp hàng trăm mã từ rẻ tới đắt, mua cả nhóm đầu và bán cả nhóm cuối.', loi: 'Đây là statistical arbitrage (tr. 37–38, bài 13). Cả nhóm cuối đều phải short sell, và sách nói thẳng là nhà đầu tư nhỏ lẻ rất khó làm.' },
  { id: 'truy-vet', dung: 'tin', chu: 'Soi từng lệnh khớp để tìm dấu vết của một người mua rất lớn, rồi đi theo họ.', loi: 'Đây là sniffing (tr. 39, bài 23). Cách này cần dữ liệu khớp lệnh theo thời gian thực. Mỗi ngày một con số giá thì không thấy được gì.' },
];

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 12,
  kiemPhieu: (g) => trong(g, [...LUAT, 'chia']),
  kiemVan: theo({
    luat: (x) => trong(x, LUAT),
    doan: (x) => banGhi(x, (k) => trong(k, LUAT), (v) => banGhi(v, (k) => trong(k, KIEU), (d) => trong(d, ['lai', 'lo']))),
    da: (x) => mang(x, (l) => trong(l, LUAT), 3),
    vao: (x) => typeof x === 'boolean',
    bo: (x) => nguyen(x, 0, 199),
    giao: (x) => banGhi(x, (k) => trong(k, ['0', '1', '2']), (v) => trong(v, [...LUAT, 'ngoai'])),
    chay: (x) => typeof x === 'boolean',
    xep: (x) => banGhi(x, (k) => THE.some((t) => t.id === k), (v) => trong(v, THIEU)),
    cham: (x) => typeof x === 'boolean',
  }),
  tom: {
    y: 'Price momentum, mean reversion và grid cùng nhìn giá nhưng đặt cược khác nhau, nên luật nào có lãi là tùy kiểu thị trường. Các nhóm chiến lược khác trong sách cần tốc độ, cần thêm dữ liệu hoặc cần short sell cổ phiếu.',
    choi: 'Cho ba luật chạy trên ba kiểu thị trường mô phỏng, đoán trước luật nào có lãi, rồi giao vốn khi không ai nói cho bạn biết thị trường thuộc kiểu nào.',
  },
  cauHoi: [
    {
      id: 'b12-nam-dep',
      text: 'Một người chào bạn luật [[quantinh|price momentum]] của họ: năm ngoái lãi 34%, đúng vào năm chỉ số đi gần như một mạch từ 1.000 lên 1.400 điểm. Bạn nên hỏi thêm con số nào trước tiên?',
      options: [
        { id: 'di-ngang', right: true, text: 'Kết quả của luật đó trong một năm chỉ số đi ngang', why: 'Năm ngoái là đúng kiểu năm hợp với luật này, nên 34% chưa nói gì về những năm khác kiểu. Trong phần chơi, price momentum lỗ ở cả 200 thị trường đi ngang.' },
        { id: 'len-tiep', text: 'Mức lãi nếu chỉ số tăng thêm 400 điểm nữa', why: 'Đó vẫn là kiểu năm hợp với luật này. Hỏi như vậy chỉ giúp họ khoe thêm lần nữa, trong khi điều bạn cần biết là lúc nào luật này thua.' },
        { id: 'ty-le', text: 'Win rate của luật đó trong năm ngoái', why: 'Win rate cũng được đo trên đúng thị trường năm ngoái, nên nó thay đổi theo kiểu thị trường y như mức lãi.' },
        { id: 'nhan-doi', text: 'Mức lãi nếu bỏ vào gấp đôi số vốn', why: 'Vốn gấp đôi thì lãi gấp đôi mà lỗ cũng gấp đôi. Câu trả lời không giúp bạn biết năm tới luật này lãi hay lỗ.' },
      ],
    },
    {
      id: 'b12-vao-ro',
      text: 'Cổ phiếu M vừa được chọn vào rổ VN30. Các [[etf|quỹ ETF]] mô phỏng rổ này sẽ phải mua M trong hai tuần tới. Giá M chưa nhúc nhích và bạn mua ngay hôm nay. Bạn đang trông vào điều gì?',
      options: [
        { id: 'qua-da', text: 'M đang rẻ hơn giá trị thật nên giá sẽ quay về', why: 'Đó là lý lẽ của mean reversion, và nó cần một mức giá trị để so sánh. Ở đây bạn chưa hề định giá M.' },
        { id: 'da-tang', text: 'M đang có đà tăng nên sẽ còn đi tiếp', why: 'Đó là lý lẽ của price momentum, nhưng giá M chưa nhúc nhích thì chưa có đà nào cả.' },
        { id: 'buoc-mua', right: true, text: 'Có người buộc phải mua, và lịch mua của họ công khai', why: 'Đây là ETF front-running. Người trả tiền cho bạn là quỹ, vì họ phải mua đúng lịch dù giá đã lên. Rủi ro là nhiều người khác cũng đọc được lịch đó.' },
        { id: 'dau-vet', text: 'Có người mua lớn đang gom, thấy được qua các lệnh khớp', why: 'Đó là sniffing, dựa vào dấu vết của những lệnh đang chạy. Ở đây chưa ai mua, bạn chỉ suy ra từ quy tắc của quỹ.' },
      ],
    },
    {
      id: 'b12-luat-thu-hai',
      text: 'Desk đang chạy một luật price momentum trên hợp đồng VN30, nhìn lại 12 phiên. Bạn có thêm 100 triệu đồng và muốn những năm xấu bớt xấu đi. Thêm gì thì đáng tiền nhất?',
      options: [
        { id: 'nguoc', text: 'Mean reversion, cũng trên hợp đồng VN30, cũng nhìn lại 12 phiên', why: 'Hai luật này nhìn cùng một con số rồi đặt lệnh ngược nhau. Chạy cùng khối lượng thì hai bên triệt tiêu hết, chỉ còn chi phí là thật.' },
        { id: 'muoi-phien', text: 'Thêm một luật momentum nữa, nhìn lại 10 phiên cho khác đi', why: 'SMA 10 phiên và 12 phiên gần như trùng nhau, nên hai luật vào ra cùng lúc và thua cùng năm. Thực chất bạn chỉ đang tăng khối lượng lệnh.' },
        { id: 'gap-doi', text: 'Giữ nguyên luật cũ và tăng gấp đôi khối lượng', why: 'Làm vậy thì năm xấu mất gấp đôi, ngược hẳn với điều bạn muốn.' },
        { id: 'nguon-khac', right: true, text: 'Một luật chọn cổ phiếu theo báo cáo tài chính', why: 'Luật này kiếm tiền từ một nguồn khác hẳn, nên năm xấu của nó ít trùng với năm xấu của momentum. Bạn phải kiếm thêm dữ liệu, đổi lại có một nguồn lãi thật sự khác.' },
      ],
    },
  ],
};
