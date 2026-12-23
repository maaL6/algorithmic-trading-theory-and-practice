import { mang, theo, trong } from '../kiem.js';

const CACH = ['ngay', 'cho', 'thieu', 'du'], NGAY = ['len', 'xuong'], TH = ['khong', 'nhich', 'chay'];
const O = NGAY.flatMap((n) => CACH.map((c) => `${c}-${n}`));
const hop = theo({
  nghi: (x) => trong(x, ['delay', 'trading', 'opportunity', 'fee']), cach: (x) => trong(x, CACH), ngay: (x) => trong(x, NGAY),
  xem: (x) => mang(x, (k) => trong(k, O), 8), th: (x) => trong(x, TH), xemTh: (x) => mang(x, (k) => trong(k, TH), 3),
});

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, CACH),
  kiemVan: (p) => !Array.isArray(p) && Object.keys(p).length > 0 && hop(p),
  tom: {
    y: 'Implementation shortfall là phần lãi bị mất giữa lý thuyết và tài khoản thật. Tách nó thành delay cost, transaction cost, opportunity cost và phí thì mới biết nên sửa chỗ nào trước.',
    choi: 'Đặt lệnh mua 10.000 cổ phiếu VIC theo bốn cách, xem từng khoản lấy đi bao nhiêu tiền, rồi chạy cả bốn cách trong 2.000 ngày.',
  },
  thuatNgu: {
    laigiay: ['Paper profit', 'Số lãi lý thuyết: mua được ngay cả khối lượng, đúng giá lúc quyết định và không mất phí. Sách gọi là lợi nhuận trên giấy, dùng để so với lãi thật.'],
    hpcham: ['Delay cost', 'Tiền mất vì giá đã chạy trong lúc từ khi quyết định tới khi gửi lệnh. Sách gọi là hao phí chậm trễ.'],
    hpgd: ['Transaction cost', 'Tiền mất vì lệnh khớp ở những giá xấu hơn giá lúc gửi, sách gọi là hao phí giao dịch. Khoản này khác với phí trả cho công ty chứng khoán.'],
    hpcohoi: ['Opportunity cost', 'Phần lãi bị lỡ trên số cổ phiếu định mua mà không mua được. Sách gọi là hao phí cơ hội.'],
  },
  cauHoi: [
    {
      id: 'b42-sua-gi',
      text: 'Một hệ thống luôn đặt mua đúng giá lúc ra quyết định, không trả thêm. Cộng 200 lệnh gần đây lại thì delay cost là 0 đồng, transaction cost 0 đồng, phí 40 triệu và opportunity cost 180 triệu. Bạn sửa gì trước?',
      options: [
        { id: 'tra-them', right: true, text: 'Cho phép trả cao hơn một chút để khớp nhiều hơn', why: 'Khoản lớn nhất đến từ những cổ phiếu không mua được. Nếu chịu trả thêm một ít thì transaction cost tăng, đổi lại opportunity cost giảm. Sửa xong, bạn phải đo lại xem tổng có giảm thật không.' },
        { id: 'mang', text: 'Thuê đường truyền nhanh hơn để gửi lệnh sớm hơn', why: 'Đường truyền nhanh chỉ giúp giảm delay cost, mà khoản đó đang bằng 0. Lệnh có tới sớm hơn thì vẫn nằm chờ ở đúng mức giá cũ.' },
        { id: 'phi', text: 'Chuyển sang công ty chứng khoán có phí thấp hơn', why: 'Cách này có giúp, nhưng nhiều nhất cũng chỉ bớt được 40 triệu. Khoản 180 triệu vẫn còn nguyên.' },
        { id: 'khong', text: 'Không sửa gì, vì 180 triệu kia không phải tiền thật', why: 'Đó là phần lãi mà backtest đã tính vào nhưng tài khoản không nhận được. Nếu bỏ qua nó, bạn sẽ không hiểu vì sao kết quả thật kém hơn backtest.' },
      ],
    },
    {
      id: 'b42-co-hoi-am',
      text: 'Bạn định mua 5.000 cổ phiếu ở giá 40.000 đồng nhưng chỉ khớp 3.000 cổ phiếu, đúng giá 40.000. Cuối phiên giá còn 39.000. [[hpcohoi|Opportunity cost]] là bao nhiêu?',
      options: [
        { id: 'am-hai', right: true, text: '−2 triệu đồng, tức là bạn đỡ được 2 triệu', why: '(5.000 − 3.000) × (39.000 − 40.000) = −2 triệu. Bạn mua thiếu đúng hôm giá xuống nên tránh được một phần lỗ. Lần này là nhờ may.' },
        { id: 'hai', text: '2 triệu đồng, vì còn thiếu 2.000 cổ phiếu', why: 'Độ lớn thì đúng nhưng ngược dấu. Số cổ phiếu chưa mua được lại giảm giá, nên mua thiếu lại thành ra đỡ lỗ.' },
        { id: 'khong', text: '0 đồng, vì phần đã mua khớp đúng giá', why: 'Khớp đúng giá thì transaction cost bằng 0. Còn opportunity cost tính trên 2.000 cổ phiếu chưa mua được, và giá của chúng đã thay đổi.' },
        { id: 'am-nam', text: '−5 triệu đồng, tính trên cả 5.000 cổ phiếu', why: 'Opportunity cost chỉ tính trên phần chưa mua được. Còn 3.000 cổ phiếu đã mua thì đang lỗ thật trong tài khoản.' },
      ],
    },
    {
      id: 'b42-ban-ra',
      text: 'Lần này hệ thống cần bán 2.000 cổ phiếu. Nó quyết định lúc giá 50.000 đồng, gửi lệnh lúc giá 49.800 và bán hết với giá trung bình 49.700. Phí và thuế là 125 đồng mỗi cổ phiếu. Khoản nào lấy nhiều tiền nhất?',
      options: [
        { id: 'cham', right: true, text: 'Delay cost, 400 nghìn đồng', why: '2.000 × (50.000 − 49.800) = 400 nghìn. Transaction cost là 2.000 × 100 = 200 nghìn, còn phí và thuế là 250 nghìn. Khi bán, giá giảm trước lúc bạn kịp gửi lệnh thì bạn mất tiền.' },
        { id: 'gd', text: 'Transaction cost, 600 nghìn đồng', why: '600 nghìn là tính từ giá quyết định tới giá khớp, tức là gộp cả hai khoản. Tách ra thì 400 nghìn mất trước khi gửi lệnh, chỉ 200 nghìn là do khớp lệnh.' },
        { id: 'phi', text: 'Phí và thuế, 250 nghìn đồng', why: 'Phí dễ thấy vì nó nằm trên sao kê. Còn delay cost thì không ai ghi cho bạn, phải tự lấy giá lúc quyết định trừ giá lúc gửi lệnh mới thấy.' },
        { id: 'khong', text: 'Không khoản nào, vì giá xuống thì bán ra có lợi', why: 'Phải bán trước khi giá xuống thì mới có lợi. Ở đây giá xuống trước khi bạn bán, nên bạn nhận được ít tiền hơn so với lúc quyết định.' },
      ],
    },
  ],
};
