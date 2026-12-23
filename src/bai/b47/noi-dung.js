import { mang, so, theo, trong } from '../kiem.js';

const LUAT = ['het', 'rong', 'hep', 'khong', 'tay'];
const muoi = (x, a, b) => so(x, a, b) && Math.abs(x * 10 - Math.round(x * 10)) < 1e-6;

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['het', 'rong', 'hep', 'khong']),
  kiemVan: (p) => !Array.isArray(p) && Object.keys(p).length > 0 && theo({
    chon: (x) => mang(x, (v) => typeof v === 'boolean', 12), mo: (x) => trong(x, [1, 2]), thu: (x) => mang(x, (v) => trong(v, LUAT), 5),
    dang: (x) => trong(x, LUAT), san: (x) => x === -5 || muoi(x, -1, 5), tran: (x) => muoi(x, -1, 5),
  })(p) && (p.san === undefined) === (p.tran === undefined) && (p.san === undefined || p.san <= p.tran),
  tom: {
    y: 'Beta cho biết tài khoản lên xuống bao nhiêu khi cả thị trường lên xuống. Nhiều thuật toán chạy chung rất dễ dồn về cùng một chiều, nên bạn cần đặt giới hạn trên và giới hạn dưới cho beta.',
    choi: 'Tự duyệt 12 tín hiệu ngay trước một cú sập, rồi thử các giới hạn beta khác nhau trên 1.000 tài khoản.',
  },
  cauHoi: [
    {
      id: 'b47-tru-phai-sinh',
      text: 'Bạn có 1 tỷ đồng vốn. Bạn giữ 900 triệu cổ phiếu có [[beta|beta]] bằng 1, đồng thời đang short 4 [[hopdongtuonglai|hợp đồng tương lai]] VN30, mỗi hợp đồng trị giá khoảng 170 triệu. Beta của cả tài khoản là bao nhiêu, và bạn nên làm gì?',
      options: [
        { id: 'khong-hai', right: true, text: 'Khoảng 0,2, ưu tiên tín hiệu long và hạn chế short thêm', why: '(900 − 4 × 170) ÷ 1.000 = 0,22, thấp hơn giới hạn dưới 0,5. Khi thị trường lên, cổ phiếu có lãi nhưng phần short lại lỗ mất khoảng ba phần tư số lãi đó.' },
        { id: 'mot-sau', text: 'Khoảng 1,6, phải từ chối hết tín hiệu long', why: 'Bạn đã cộng 680 triệu vào thay vì trừ ra. Vị thế short có lãi khi thị trường giảm, nên nó kéo beta xuống.' },
        { id: 'khong-chin', text: '0,9, đang trong khoảng tốt nên không cần làm gì', why: '0,9 chỉ là beta của phần cổ phiếu. Bốn hợp đồng short trị giá 680 triệu cũng lãi lỗ theo thị trường, nên nếu bỏ quên chúng thì beta sai hẳn.' },
        { id: 'ban-them', text: 'Khoảng 0,2, cứ nhận thêm tín hiệu short vì beta càng thấp càng ít rủi ro', why: 'Chỉ cần short thêm hai hợp đồng là beta xuống âm. Khi đó bạn sẽ lỗ lúc thị trường tăng, tức là rủi ro vẫn còn, chỉ đổi chiều thôi.' },
      ],
    },
    {
      id: 'b47-hai-tin-hieu',
      text: 'Beta của tài khoản đang là 1,9. Có hai [[tinhieu|tín hiệu]] tới cùng lúc, một long và một short. Cả hai đều có xác suất thắng 55%, mức lãi và mức lỗ cũng như nhau. Bạn chỉ còn đủ vốn cho một lệnh. Bạn chọn lệnh nào?',
      options: [
        { id: 'ban', right: true, text: 'Short, vì cơ hội ngang nhau mà lại kéo beta xuống', why: 'Khi hai cơ hội ngang nhau, bạn xem lệnh nào hợp hơn với những vị thế đang có. Lệnh short vẫn có xác suất thắng 55%, mà còn giúp bạn đỡ lỗ nếu thị trường sập.' },
        { id: 'mua', text: 'Long, vì về lâu dài thị trường luôn đi lên', why: 'Lý do đó đủ để giữ beta dương, khoảng 1. Nhưng nó không đủ để đẩy beta từ 1,9 lên 2,1, vì nếu thị trường sập thì bạn sẽ lỗ còn nặng hơn.' },
        { id: 'nao-cung', text: 'Lệnh nào cũng được, vì xác suất thắng bằng nhau', why: 'Nếu xét riêng từng lệnh thì đúng là ngang nhau. Nhưng beta đang là 1,9, nên khi thị trường sập, lệnh long làm bạn lỗ thêm còn lệnh short giúp bạn đỡ lỗ.' },
        { id: 'khong', text: 'Bỏ cả hai, chờ beta tự về 1', why: 'Beta chỉ đổi khi vị thế của bạn đổi. Tín hiệu short này có kỳ vọng dương, nên nhận nó là bạn kéo được beta xuống mà không phải trả giá.' },
      ],
    },
    {
      id: 'b47-chua-alpha',
      text: 'Hệ thống của bạn có beta bằng 1. Năm nay thị trường tăng 12%, còn hệ thống lãi 9%. Bạn định nâng giới hạn trên của beta lên 2 để lãi nhiều hơn. Có nên không?',
      options: [
        { id: 'chua', right: true, text: 'Chưa nên, vì hệ thống chưa có alpha', why: 'Với beta bằng 1, chỉ riêng thị trường đã cho bạn 12%, vậy mà hệ thống chỉ lãi 9%. Phần hệ thống tự làm ra là âm 3 điểm phần trăm, và tăng beta không sửa được chỗ này.' },
        { id: 'nen', text: 'Nên, vì năm nay hệ thống đang có lãi', why: 'Khoản lãi 9% là nhờ thị trường tăng. Năm nào thị trường giảm 12% thì beta 2 làm bạn lỗ khoảng 24%, cộng thêm phần alpha đang âm.' },
        { id: 'len', text: 'Nên, vì với beta 2 thì đã lãi 24% rồi', why: 'Chỉ khi biết trước là thị trường sẽ tăng thì bạn mới trông vào con số 24% đó được. Để có beta 2 bạn còn phải trả lãi vay, và khi thị trường giảm 12% thì bạn mất khoảng 24%.' },
        { id: 'khong', text: 'Không, phải đưa beta về 0 ngay', why: 'Với beta bằng 0, bạn bỏ luôn phần lãi của thị trường và chỉ còn lại alpha, mà alpha của hệ thống này đang âm.' },
      ],
    },
  ],
};
