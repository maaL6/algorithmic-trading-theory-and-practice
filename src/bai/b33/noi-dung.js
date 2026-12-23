import { mang, nguyen, so, theo, trong } from '../kiem.js';

const bat = (x) => typeof x === 'boolean';
// [báo khớp, khớp ảo, bỏ sót, lãi trung bình tính bằng bước giá]
const dong = (x) => mang(x, (v) => so(v, -100, 1000), 4) && x.length === 4 && x.slice(0, 3).every((v) => nguyen(v, 0, 1000));

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 12,
  kiemPhieu: (g) => trong(g, ['ca', 'bay', 'bon', 'it']),
  // lenh: lệnh đang xem ở chặng 1. mo: đã xem hàng chờ. dem: đã đếm cả 1.000 lệnh. chang 2: sửa hàm. ma: nháp Python. truot: số lần chạy chưa đạt, đếm tới 3.
  // cua: kết quả hàm người học trên hai thị trường. cho: thị trường đang xem.
  kiemVan: theo({
    lenh: (x) => nguyen(x, 0, 3), mo: bat, dem: bat, chang: (x) => trong(x, [1, 2]),
    ma: (x) => typeof x === 'string' && x.length <= 8000, dat: (x) => x === true, truot: (x) => nguyen(x, 1, 3), cho: (x) => trong(x, ['vang', 'dong']),
    cua: (x) => x !== null && typeof x === 'object' && Object.keys(x).sort().join() === 'dong,vang' && dong(x.vang) && dong(x.dong),
  }),
  tom: {
    y: 'Module backtest gồm ba phần: broker giả lập, code thuật toán và báo cáo. Phần dễ sai nhất là quyết định khi nào một limit order được coi là đã khớp.',
    choi: 'Xem lại bốn lệnh mà báo cáo ghi là đã mua, rồi sửa hàm khớp lệnh bằng Python và chạy nó trên hai thị trường.',
  },
  thuatNgu: {
    ctckgialap: ['Broker giả lập (simulated broker)', 'Đoạn chương trình đóng vai công ty chứng khoán: nhận lệnh, kiểm tra tiền, xem dữ liệu để quyết định lệnh có khớp không, rồi trả kết quả.'],
    khopkhongthay: ['Dữ liệu khớp không quan sát được', 'Những giao dịch đã xảy ra giữa hai lần dữ liệu cập nhật. Chúng có thật, nhưng dữ liệu của bạn không ghi lại giá của chúng.'],
  },
  cauHoi: [
    {
      id: 'b33-hai-ban',
      text: 'Bạn làm [[kiemthu|backtest]] bằng một bảng tính, còn phần giao dịch thật thì viết thành một bản code khác. Backtest lãi 18%, nhưng chạy thật ba tháng thì lỗ 6%. Bạn nghi điều gì trước tiên?',
      options: [
        { id: 'khac-nhau', right: true, text: 'Hai bản code không làm cùng một việc', why: 'Đây là điều dễ kiểm tra nhất: bạn đưa đúng ba tháng dữ liệu vừa rồi vào cả hai bản rồi so từng lệnh. Sách khuyên dùng một đoạn code cho mọi giai đoạn để khỏi phải nghi ngờ chuyện này (tr. 115).' },
        { id: 'thi-truong', text: 'Thị trường đã thay đổi nên ý tưởng hết thời', why: 'Có thể đúng, nhưng bạn chưa kết luận được. Khi hai bản code còn khác nhau, bạn không biết kết quả xấu là do thị trường hay do lỗi lập trình.' },
        { id: 'them-von', text: 'Vốn mỏng quá, cần thêm vốn để vào đủ lệnh', why: 'Thêm vốn chỉ làm khoản lỗ lớn hơn, trong khi bạn vẫn chưa hiểu lỗi nằm ở đâu. Bạn phải biết vì sao hai kết quả lệch nhau rồi mới tính chuyện thêm vốn.' },
        { id: 'tinh-lai', text: 'Tham số chưa hợp, cần tối ưu lại cho ba tháng vừa rồi', why: 'Tối ưu cho vừa ba tháng này thì bạn có thêm một báo cáo đẹp, còn chỗ lệch giữa hai bản code vẫn nằm nguyên đó.' },
      ],
    },
    {
      id: 'b33-lech-huong',
      text: 'Hàm khớp lệnh của bạn chỉ coi [[lenhlo|limit order]] mua là đã khớp khi giá xuống thấp hơn giá đặt. Bạn chạy backtest trên một hợp đồng có rất nhiều người mua bán. So với ngoài đời, số lệnh khớp trong báo cáo sẽ lệch về phía nào?',
      options: [
        { id: 'it-hon', right: true, text: 'Ít hơn một chút, vì có lệnh khớp mà dữ liệu không ghi giá', why: 'Giữa hai lần cập nhật, giá có thể chạm hoặc xuống dưới giá đặt rồi quay lên. Lệnh thật đã khớp mà dữ liệu không cho thấy. Vì bạn biết trước là số liệu bị thiếu, báo cáo vẫn dùng được.' },
        { id: 'nhieu-hon', text: 'Nhiều hơn, vì mô phỏng nào cũng lạc quan hơn thực tế', why: 'Chỉ luật “chạm giá là khớp” mới lạc quan như vậy. Khi bạn đòi giá phải xuống thấp hơn giá đặt thì cả hàng chờ ở mức đó đã khớp xong, nên hầu như không còn khớp ảo.' },
        { id: 'dung', text: 'Đúng bằng thực tế, vì đây là luật chặt nhất', why: 'Luật chặt giúp bạn tránh khớp ảo, nhưng nó không thấy được những giao dịch mà dữ liệu bỏ qua. Con số vẫn lệch, chỉ là lệch về phía khác.' },
      ],
    },
    {
      id: 'b33-thieu-tien',
      text: 'Tài khoản ảo còn 10 triệu đồng. Thuật toán gửi một lệnh cần 26 triệu đồng tiền [[kyquy|margin]]. Broker giả lập của bạn nên làm gì?',
      options: [
        { id: 'tu-choi', right: true, text: 'Từ chối lệnh và ghi lý do vào lịch sử', why: 'Broker thật cũng sẽ trả lệnh về như vậy. Nhờ dòng ghi lý do, bạn mới biết thuật toán hay đặt lệnh vượt quá số tiền nó có.' },
        { id: 'so-am', text: 'Cứ cho khớp, cuối ngày số dư âm thì trừ sau', why: 'Như vậy khoản lãi của lệnh này đến từ số tiền bạn không hề có. Báo cáo sẽ đẹp hơn mọi thứ tài khoản thật làm được.' },
        { id: 'giam-co', text: 'Tự giảm khối lượng cho vừa 10 triệu rồi khớp', why: 'Broker thật không tự sửa lệnh của khách. Nếu broker giả lập âm thầm sửa giúp thì lỗi tính khối lượng lệnh chỉ lộ ra khi bạn chạy bằng tiền thật.' },
        { id: 'dung-may', text: 'Dừng cả lần backtest, vì thuật toán có lỗi', why: 'Lệnh bị từ chối là chuyện xảy ra hằng ngày. Thuật toán phải chịu được điều đó, nên broker giả lập cần trả lời từ chối rồi cho chạy tiếp.' },
      ],
    },
  ],
};
