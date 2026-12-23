import { mang, nguyen, theo, trong } from '../kiem.js';

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, ['mua', 'khong', 'cho']),
  kiemVan: theo({
    den: (x) => nguyen(x, 22, 61), // phiên cuối đã mở khi chơi tay
    moc: (x) => mang(x, (t) => nguyen(t, 23, 61), 40) && x.every((t, i) => i === 0 || t > x[i - 1]), // các phiên khớp: mua, bán, mua…
    doan: (x) => trong(x, ['nhu-cu', 'hon', 'lo']), // đoán khi đổi N từ 10 thành 20
    n: (x) => trong(x, [5, 10, 15, 20]),
    nguong: (x) => trong(x, [0.03, 0.05, 0.08]),
    theo: (x) => typeof x === 'number' && x >= -0.2 && x <= 0.2,
    thay: (x) => typeof x === 'boolean', // đã tìm ra mức momentum làm luật có lãi
  }),
  tom: {
    y: 'Price momentum là mua cổ phiếu đang tăng để bán khi giá cao hơn nữa. Cách này dựa vào việc nhà đầu tư phản ứng quá mức và nhận tin không cùng lúc, nhưng đà tăng có thể tắt bất ngờ, và nếu đà quá yếu thì lãi không đủ trả thuế và phí.',
    choi: 'Tự mua bán FPT qua từng phiên của năm 2022, giao việc đó cho một luật rồi đổi một tham số, sau đó tự dựng thị trường để xem momentum phải mạnh cỡ nào thì luật mới có lãi.',
  },
  cauHoi: [
    {
      id: 'b14-dinh-chinh',
      text: 'Mã bạn đang giữ tăng 30% trong tuần nhờ tin đồn sắp được mua lại. Trưa nay công ty đính chính là không có chuyện đó. Luật [[quantinh|price momentum]] nhìn lại 10 phiên của bạn vẫn báo giữ. Bạn nên hiểu tín hiệu này thế nào?',
      options: [
        { id: 'mua-them', text: 'Giá chưa giảm nên đà vẫn còn, mua thêm', why: 'Luật chỉ thấy giá của mười phiên qua chứ chưa thấy tin trưa nay. Tin đồn đã bị bác thì lực mua do nó tạo ra cũng mất theo.' },
        { id: 'luat-hong', text: 'Luật này không dùng được, bỏ hẳn momentum', why: 'Sách đã báo trước là chiến lược này sẽ có lúc thua như vậy, khi một tin xấu dập tắt đà tăng. Một lần thua chưa nói gì về cả trăm lần.' },
        { id: 'ca-thua', right: true, text: 'Momentum vẫn có lúc thua như vậy, cứ theo stop-loss', why: 'Price momentum đặt cược rằng lực mua vẫn còn, mà lời đính chính vừa làm lực mua đó biến mất. Stop-loss đặt sẵn có thể giúp bạn thoát ra. Nhưng nếu giá giảm hết biên độ mà không còn ai mua thì stop-loss cũng không khớp được, nên mỗi lệnh còn phải đủ nhỏ để bạn chịu được cả trường hợp đó.' },
        { id: 'ban-khong', text: 'Vay cổ phiếu để short sell, kiếm lời khi giá xuống', why: 'Ở Việt Nam hiện chưa short sell cổ phiếu được. Hơn nữa, đó là một luật khác mà bạn chưa hề backtest.' },
      ],
    },
    {
      id: 'b14-lai-mong',
      text: 'Backtest trên cổ phiếu cho thấy luật price momentum của bạn làm 100 [[vonggiaodich|round trip]] một năm, mỗi round trip lãi trung bình 0,3% khi chưa trừ chi phí. Thuế và phí mỗi round trip là 0,35%. Kết luận nào đúng?',
      options: [
        { id: 'lai-54', text: 'Lãi khoảng 30% một năm, vì 100 × 0,3%', why: 'Con số đó chưa trừ gì cả. Riêng thuế và phí của 100 round trip đã là 35%, lớn hơn cả khoản lãi.' },
        { id: 'lo-9', right: true, text: 'Lỗ khoảng 5% một năm, dù momentum có thật', why: 'Mỗi round trip còn 0,3 − 0,35 = −0,05%, nhân với 100 là −5%. Momentum có thật, nhưng phần lãi nhỏ hơn thuế và phí thì bạn càng giao dịch càng lỗ.' },
        { id: 'chay-nhieu', text: 'Gần hòa vốn, giao dịch nhiều hơn sẽ có lãi', why: 'Mỗi round trip lỗ trung bình 0,05%, nên giao dịch thêm là lỗ thêm.' },
        { id: 'chua-biet', text: 'Chưa biết được, vì chưa có win rate', why: 'Mức lãi trung bình đã tính cả lần thắng lẫn lần thua, nên như vậy là đủ để tính rồi.' },
      ],
    },
    {
      id: 'b14-dong-nguoi',
      text: 'Mười nghìn người trong một nhóm cùng chạy một luật: giá vượt đỉnh 20 phiên thì mua, giá hết đà thì bán. Bạn là người vào sau cùng. Điều gì dễ xảy ra với bạn nhất?',
      options: [
        { id: 'chac-hon', text: 'Lãi chắc hơn, vì đông người mua thì giá lên', why: 'Đám đông đẩy giá lên có lợi cho những người đã mua trước. Còn bạn thì mua ở mức giá đã bị đẩy lên rồi.' },
        { id: 'nhu-nhau', text: 'Kết quả như mọi người, vì luật giống nhau', why: 'Luật giống nhau nhưng giá khớp khác nhau. Mười nghìn lệnh không thể cùng khớp ở một giá.' },
        { id: 'khong-khop', text: 'Lệnh của bạn không bao giờ khớp được', why: 'Lệnh vẫn khớp, chỉ là ở giá cao hơn. Đến khi cả nhóm cùng bán, bạn cũng bán được, nhưng ở giá thấp hơn.' },
        { id: 'dat-re', right: true, text: 'Mua đắt hơn, rồi bán đúng lúc ai cũng bán', why: 'Price momentum chỉ có lãi khi có người tới sau mua tiếp. Bạn là người cuối cùng thì không còn ai mua sau bạn nữa, và tới lúc bán thì mười nghìn người cùng bán một lúc.' },
      ],
    },
  ],
};
