// Id của vòng và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
// Mỗi vòng cũng là một câu ôn, nên "text" phải tự đủ nghĩa khi không có bảng minh họa đi kèm.
export default {
  ten: 'Lần đầu chạy thuật toán',
  phut: 8,
  moDau: [
    'Desk của bạn có 100 triệu đồng và sắp đưa thuật toán đầu tiên vào chạy trên thị trường [[phaisinh|phái sinh]]. Trong giai đoạn này sẽ có người tới chào bán thuật toán, có lúc hệ thống lặp lệnh, có lúc dữ liệu bị trễ.',
    'Bạn không cần đoán giá lên hay xuống. Bạn chỉ cần giữ được vốn khi có chuyện.',
  ],
  von: { dau: 100, dat: 80, donVi: 'triệu đồng' },
  vong: [
    {
      id: 'x01-chen-thanh', bai: [6, 2], tom: 'Lời chào bán thuật toán lãi 62%',
      text: 'Một người chào bán thuật toán với giá 10 triệu đồng. Trên dữ liệu quá khứ, nó lãi 62% với 40 lệnh, và đây là bộ tham số tốt nhất trong 500 bộ người đó đã thử. Bạn làm gì?',
      options: [
        { id: 'khong', right: true, von: 0, text: 'Không mua, vì con số 62% chưa chứng minh được gì', why: 'Thử 500 bộ rồi đem khoe bộ tốt nhất thì gần như lúc nào cũng có một bộ đẹp, kể cả khi thuật toán chẳng có lợi thế nào. 40 lệnh còn rất xa mốc 300 lệnh của sách, và chưa ai chạy nó trên dữ liệu out-of-sample.' },
        { id: 'mua', von: -10, text: 'Mua, vì chỉ cần một tháng lãi là đủ bù 10 triệu', why: 'Bạn vừa trả 10 triệu cho bộ tham số may mắn nhất trong 500 bộ. Kết quả quá khứ của nó đẹp là vì người ta chọn nó theo chính kết quả đó.' },
        { id: 'mua-nho', von: -14, text: 'Mua rồi chạy tiền thật với khối lượng nhỏ cho chắc', why: 'Ngoài 10 triệu tiền mua, bạn lỗ thêm 4 triệu. Khối lượng nhỏ chỉ làm bạn lỗ chậm hơn chứ không làm thuật toán có lợi thế, mà bạn còn bỏ qua cả bước backtest out-of-sample lẫn bước paper trading.' },
        { id: 'thu-them', von: -5, text: 'Trả 5 triệu để người đó thử thêm 500 bộ nữa', why: 'Càng thử nhiều bộ trên cùng một đoạn quá khứ thì bộ tốt nhất càng đẹp nhờ may mắn. Cái bạn cần là dữ liệu mà thuật toán chưa từng dùng.' },
      ],
    },
    {
      id: 'x01-ban-tu-dong', bai: [5, 1], tom: 'Đánh giá hệ thống có người duyệt lệnh',
      text: 'Bạn viết xong một hệ thống tự đề xuất lệnh, còn bạn duyệt từng lệnh. Sau hai tuần, nó đề xuất 60 lệnh, bạn duyệt 35 lệnh, và tài khoản lỗ 3 triệu. Muốn biết thuật toán tốt hay dở, bạn làm gì?',
      options: [
        { id: 'ca-60', right: true, von: 0, text: 'Tính kết quả của đủ 60 đề xuất, kể cả 25 lệnh bạn đã bỏ', why: 'Kết quả của tài khoản gồm cả phần của thuật toán lẫn phần do bạn chọn lệnh. Phải tách hai phần ra thì mới biết thuật toán dở hay cách duyệt lệnh dở. Mà 60 lệnh cũng chỉ mới đủ để nghi ngờ, chưa đủ để kết luận.' },
        { id: 'chi-35', von: -6, text: 'Xem kỹ 35 lệnh đã duyệt, vì đó mới là tiền thật', why: '35 lệnh đó do chính bạn chọn, theo tâm trạng của bạn lúc duyệt. Nếu sửa thuật toán dựa trên chúng, bạn rất dễ sửa nhầm chỗ.' },
        { id: 'bo-luon', von: -4, text: 'Không cần làm gì thêm, đã lỗ thì thuật toán dở', why: 'Có thể bạn vừa bỏ đi một thuật toán tốt, chỉ vì đã không duyệt đúng những lệnh lãi của nó. Hai tuần công sức coi như mất trắng.' },
      ],
    },
    {
      id: 'x01-vong-lap', bai: [3], tom: 'Hệ thống lặp lệnh mua cao bán thấp',
      text: '9 giờ 14, log cho thấy cứ 3 giây hệ thống lại mua 2 hợp đồng rồi bán ra thấp hơn 0,7 điểm. Mỗi phút desk mất 2,8 triệu đồng. Bạn làm gì trước tiên?',
      options: [
        { id: 'tat', right: true, von: -3, text: 'Dừng hệ thống, rồi xem còn vị thế nào đang mở không', why: 'Lỗi lặp lệnh làm bạn lỗ đều theo từng phút, nên phải dừng trước đã. Dừng ngay thì chỉ mất khoảng một phút, tức 2,8 triệu. Sau đó phải xem còn hợp đồng nào đang mở không, vì hệ thống dừng rồi thì vị thế vẫn lãi lỗ theo thị trường.' },
        { id: 'tim-loi', von: -14, text: 'Mở code tìm dòng lỗi, chắc 5 phút là ra', why: 'Trong 5 phút bạn tìm lỗi, hệ thống vẫn tiếp tục lỗ: 5 × 2,8 = 14 triệu. Knight Capital mất 440 triệu đô la trong 45 phút cũng vì để lệnh chạy như vậy.' },
        { id: 'doi-chieu', von: -12, text: 'Đảo tín hiệu lại để nó mua thấp bán cao', why: 'Mỗi lượt bị lỗ vì mua theo giá bên bán đang chào rồi bán theo giá bên mua đang trả. Đảo tín hiệu thì hệ thống vẫn mất đúng khoản chênh đó. Sửa vội lúc hệ thống đang chạy còn dễ sinh thêm lỗi mới.' },
        { id: 'cho', von: -14, text: 'Chờ thêm vài phút xem giá có quay lại không', why: 'Khoản lỗ này không phải do giá đi sai hướng, nên có chờ cũng không gỡ lại được. Cứ mỗi phút chờ là mất thêm 2,8 triệu.' },
      ],
    },
    {
      id: 'x01-dung-hinh', bai: [3, 4], tom: 'Ba nguồn giá không khớp nhau',
      text: 'Hệ thống lấy giá từ ba nguồn. Lúc 9 giờ 41, nguồn A báo 1.252,0 và đứng yên đã 40 giây, còn B và C đều báo quanh 1.246 và đang nhảy liên tục. Hệ thống đang dùng giá của nguồn A và sắp mua. Bạn đặt luật nào?',
      options: [
        { id: 'bo-phieu', right: true, von: 0, text: 'Theo hai nguồn khớp nhau, bỏ nguồn A và gửi cảnh báo', why: 'Chỉ có hai nguồn mà lệch nhau thì bạn không biết nguồn nào sai, có nguồn thứ ba thì mới phân xử được. Giá đứng yên 40 giây trong khi thị trường đang chạy là dấu hiệu dữ liệu bị trễ.' },
        { id: 'trung-binh', von: -5, text: 'Lấy trung bình của cả ba nguồn', why: 'Trung bình là khoảng 1.248, một mức giá mà không nguồn nào báo. Chỉ cần một nguồn hỏng là cả con số bị kéo lệch mà không ai biết.' },
        { id: 'tin-a', von: -9, text: 'Giữ nguồn A, vì trước giờ nó luôn là nguồn nhanh nhất', why: 'Hệ thống tưởng giá đang là 1.252 trong khi thị trường đã xuống 1.246, nên lệnh sẽ được đặt theo một mức giá không còn nữa.' },
      ],
    },
    {
      id: 'x01-so-lenh', bai: [3, 2], tom: 'Mua 2 hợp đồng lúc ít người bán',
      text: 'Bạn cần mua 2 hợp đồng VN30 [[kyhan|kỳ hạn]] xa, loại rất ít người giao dịch. Giá khớp gần nhất là 1.250,0. Trong [[solenh|order book]], chỉ có 1 hợp đồng được chào bán ở 1.250,1, còn người bán tiếp theo đòi tới 1.270. [[lenhthitruong|Market order]] sẽ khớp ở bất kỳ giá nào cho tới khi đủ, còn [[lenhlo|limit order]] thì không mua cao hơn mức bạn đặt. Bạn chọn cách nào?',
      options: [
        { id: 'chia', right: true, von: 0, text: 'Đặt limit order quanh 1.250 rồi chờ thêm người bán', why: 'Hợp đồng ở 1.250,1 khớp ngay. Hợp đồng còn lại thì phải chờ, và có khi chờ mãi không ai bán ở giá đó. Đổi lại, bạn không phải trả đắt hơn 20 điểm, tức 2 triệu đồng, chỉ để mua cho nhanh.' },
        { id: 'thi-truong', von: -2, text: 'Gửi market order 2 hợp đồng cho nhanh', why: 'Một hợp đồng khớp ở 1.250,1, hợp đồng kia khớp ở 1.270 vì không còn ai bán rẻ hơn. Riêng hợp đồng này đắt hơn giá gần nhất 20 điểm, tức 20 × 100.000 = 2 triệu đồng.' },
        { id: 'gia-gan', von: -2, text: 'Cứ mua, vì giá gần nhất là 1.250 nên sẽ khớp quanh đó', why: 'Giá gần nhất là giá của lệnh trước. Lệnh của bạn sẽ khớp với những người đang chào bán, mà quanh mức đó chỉ có 1 hợp đồng. Hợp đồng thứ hai khớp ở 1.270 và làm bạn mất 2 triệu.' },
      ],
    },
    {
      id: 'x01-truot-cua', bai: [6], tom: 'Tài khoản nhỏ kém xa backtest',
      text: 'Bạn đã chạy tài khoản nhỏ được hai tháng. [[truotgia|Slippage]] thật gấp ba lần mức bạn giả định khi chạy backtest, và phần lãi biến mất. Bước tiếp theo là gì?',
      options: [
        { id: 've-1', right: true, von: 0, text: 'Quay về bước 1 và dùng mức slippage vừa đo được', why: 'Khi giả định slippage đã sai thì kết quả của các bước trước cũng sai theo. Con số vừa đo được là thứ đáng giá nhất sau hai tháng này, vì giả thuyết mới phải có lãi ngay cả với mức slippage đó.' },
        { id: 'va', von: -9, text: 'Tối ưu lại tham số cho hai tháng vừa rồi có lãi, rồi chạy tiếp', why: 'Tối ưu trên 2 tháng là dựa vào một mẫu rất nhỏ, và bạn còn bỏ qua mọi bước kiểm tra phía sau.' },
        { id: 'len-von', von: -15, text: 'Tăng vốn, vì lãi trong backtest vẫn rất tốt', why: 'Backtest đó dùng một mức slippage mà bạn đã biết là sai. Tăng vốn chỉ làm khoản lỗ thật lớn hơn, và lệnh càng lớn thì slippage càng nặng.' },
      ],
    },
  ],
  khiThang: 'Bạn đã giữ được vốn trong giai đoạn mà chỗ nào cũng có thể hỏng. Những quyết định đáng tiền nhất ở đây là từ chối một thuật toán có kết quả đẹp quá mức, dừng hệ thống trước rồi mới đi tìm lỗi, và không tăng vốn khi tài khoản nhỏ chạy kém xa backtest.',
};
