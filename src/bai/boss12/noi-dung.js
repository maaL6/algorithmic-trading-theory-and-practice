// Id của vòng và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
// Mỗi vòng cũng là một câu ôn, nên "text" phải tự đủ nghĩa khi không có bảng minh họa đi kèm.
// "von" của từng phương án được tính lại trong bai.test.js.
export default {
  ten: 'Nửa năm tự xây hệ thống',
  phut: 10,
  moDau: [
    'Algotrade Lab trong sách nay không còn truy cập được, nên desk của bạn tự xây một hệ thống rồi cho thuật toán [[sma|SMA]] vào chạy thử. Desk để riêng 100 triệu đồng để trả cho mọi trục trặc, từ ngày đầu tiên tới buổi tổng kết.',
    'Đây là trận cuối cùng của khóa học. Mỗi [[diem|điểm]] của một [[hopdongtuonglai|hợp đồng]] VN30 là 100.000 đồng.',
  ],
  von: { dau: 100, dat: 80, donVi: 'triệu đồng' },
  vong: [
    {
      id: 'x12-tran-tien', bai: [60], tom: 'Nạp bao nhiêu tiền cho một hệ thống chưa ai tin',
      text: 'Hệ thống sắp chạy tiền thật lần đầu, và mỗi lúc chỉ cần giữ 1 hợp đồng. [[kyquy|Margin]] là 29 triệu đồng một hợp đồng. Lỗi tệ nhất bạn nghĩ ra được là hệ thống cứ gửi lặp lệnh mua tới khi tài khoản hết tiền làm margin, rồi giá đi ngược 10 điểm trước khi có người dừng nó lại. Nếu tuần chạy thử bị đứt giữa chừng thì làm lại tốn 2 triệu. Desk đang có 500 triệu để giao dịch. Bạn nạp bao nhiêu vào tài khoản?',
      options: [
        { id: 'ba-lam', right: true, von: -1, text: '35 triệu', why: '35 triệu đủ cho 1 hợp đồng và một khoản đệm. Kể cả khi lỗi đó xảy ra thật, tài khoản cũng chỉ mở được 1 hợp đồng, nên chỉ mất 10 điểm, tức 1 triệu, và tuần chạy thử vẫn tiếp tục được.' },
        { id: 'hai-chin', von: -3, text: '29 triệu, vừa đủ một hợp đồng', why: 'Bạn giới hạn được số hợp đồng, nhưng lại không có khoản đệm. Mất 1 triệu thì tài khoản còn 28 triệu, công ty chứng khoán từ chối lệnh tiếp theo, và bạn tốn thêm 2 triệu để làm lại tuần chạy thử.' },
        { id: 'mot-tram-hai', von: -4, text: '120 triệu, để khỏi phải nạp thêm lần nào', why: '120 ÷ 29 thì được 4 hợp đồng. Khi gửi lặp lệnh, hệ thống mở đủ cả 4 và bạn mất 4 triệu. Số tiền trong tài khoản chính là giới hạn cho mọi lỗi mà bạn chưa biết.' },
        { id: 'nam-tram', von: -17, text: 'Cả 500 triệu, vì trong code đã ghi mỗi lúc tối đa 1 hợp đồng', why: 'Dòng giới hạn đó nằm ngay trong chương trình đang bị lỗi, nên bạn không dựa vào nó được. 500 ÷ 29 thì được 17 hợp đồng, và giá đi ngược 10 điểm là bạn mất 17 triệu.' },
      ],
    },
    {
      id: 'x12-trung-binh', bai: [61], tom: 'Đường SMA nằm cao hơn mọi giá',
      text: 'Ngày thứ hai. Trong 200 [[tick|tick]] vừa qua, giá thấp nhất là 1.036,5 và giá cao nhất là 1.042,0, nhưng màn hình lại ghi SMA 200 tick là 1.044,9. Mỗi phiên thuật toán chạy sai luật thì desk mất khoảng 1 triệu đồng. Bạn làm gì?',
      options: [
        { id: 'dem', right: true, von: 0, text: 'Dừng hệ thống, đếm xem hàm SMA đã cộng bao nhiêu giá', why: 'Trung bình không thể cao hơn giá cao nhất. Cộng thừa một giá thì kết quả tăng thêm khoảng 1.040 ÷ 200 = 5,2 điểm, đủ để đưa một mức trung bình bình thường là 1.039,7 lên 1.044,9. Vậy nhiều khả năng hàm đã cộng 201 giá mà chỉ chia cho 200. Công thức in ở tr. 241 cũng sai đúng kiểu này.' },
        { id: 'cho', von: -5, text: 'Cho chạy thêm một tuần xem SMA có tự về gần giá không', why: 'Nó sẽ không tự về. Ở tick nào hàm cũng cộng thừa một giá, nên đường SMA luôn nằm cao hơn khoảng 5,2 điểm. Năm phiên chạy sai luật là mất 5 triệu.' },
        { id: 'hai-nghin', von: -15, text: 'Đổi sang SMA 2.000 tick, vì đường dài hơn thì mượt hơn và ít lệch hơn', why: 'Độ lệch chỉ còn 0,52 điểm nên ai cũng tưởng đã sửa xong. Thật ra lỗi vẫn còn nguyên, chỉ là khó thấy hơn gấp mười lần. Ba tuần sau mới có người nhận ra, tức là 15 phiên và 15 triệu.' },
        { id: 'tru', von: -10, text: 'Trừ thẳng 5,2 điểm vào kết quả của hàm', why: 'Hôm nay thì kết quả trông đúng, vì giá đang quanh 1.040 và SMA dùng 200 tick. Tới khi bạn đổi số tick thì con số 5,2 không còn đúng nữa, mà cũng chẳng ai nhớ nó từ đâu ra. Hai tuần sau mới có người phát hiện, tức là 10 phiên và 10 triệu.' },
      ],
    },
    {
      id: 'x12-trang-theo-doi', bai: [62], tom: 'Trang web cho cả nhóm xem tài khoản',
      text: 'Bạn dựng một trang web nhỏ để cả nhóm xem tiền và [[vithe|vị thế]] trên điện thoại. Trang này chạy trên một server thuê và kết nối tới công ty chứng khoán bằng [[khoaapi|API key]]. Nếu kẻ lạ vào được server và đặt được lệnh thì tài khoản mất 0,6 triệu mỗi phút, và thường phải 20 phút sau mới có người nhận ra. Bạn cho trang web dùng key nào?',
      options: [
        { id: 'chi-doc', right: true, von: 0, text: 'Một key riêng, chỉ xem được chứ không đặt được lệnh', why: 'Trang web chỉ để xem thì key cũng chỉ cần quyền xem. Nếu có kẻ vào được server, bạn lộ số dư nhưng không mất tiền. Và khi phải hủy key này, hệ thống giao dịch cũng không bị ngắt.' },
        { id: 'chung', von: -12, text: 'Dùng chung key với hệ thống giao dịch, vì cùng một tài khoản', why: 'Như vậy là bạn để key đặt lệnh ở đúng chỗ dễ bị xâm nhập nhất. 20 phút × 0,6 triệu là 12 triệu, và khi bạn hủy key thì hệ thống giao dịch cũng bị ngắt theo.' },
        { id: 'mat-khau', von: -12, text: 'Key của hệ thống giao dịch, nhưng trang web phải có mật khẩu mới mở được', why: 'Mật khẩu chỉ chặn người mở trang web. Kẻ đã vào được server thì đọc thẳng file chứa key, không cần mở trang. Vẫn 20 phút sau mới có người nhận ra, và bạn vẫn mất 12 triệu.' },
        { id: 'tu-khoa', von: -6, text: 'Key của hệ thống giao dịch, kèm cảnh báo khi có lệnh lạ', why: 'Cảnh báo rút 20 phút xuống còn khoảng 10 phút, nên bạn mất 6 triệu. Như vậy là đỡ hơn, nhưng một trang web chỉ để xem thì không có lý do gì được quyền đặt lệnh.' },
      ],
    },
    {
      id: 'x12-ban-du', bai: [63], tom: 'Lệnh cắt lỗ gửi trùng',
      text: 'Tuần thứ ba, desk nạp thêm tiền để thử lệnh lớn trong một ngày. Hệ thống đang long 10 hợp đồng thì giá chạm [[catlo|stop-loss]]. Theo log, nó gửi lệnh bán 10 và khớp được 5. Thấy mình còn giữ 5, nó gửi thêm lệnh bán 5, dù lệnh đầu vẫn còn 5 đang chờ. Sau đó cả hai lệnh đều khớp hết. Giá đang tăng 1 điểm mỗi phút, và 12 phút nữa mới tới giờ đối chiếu vị thế với công ty chứng khoán. Bạn làm gì ngay?',
      options: [
        { id: 'mua-lai', right: true, von: 0, text: 'Dừng hệ thống, mua lại 5 hợp đồng', why: '10 − 5 − 5 − 5 = −5, tức là bạn đang short 5 hợp đồng mà không ai định làm vậy. Bạn mua lại 5 thì vị thế về 0. Sau đó phải sửa code để nó nhớ mình còn lệnh đang chờ, nếu không nó sẽ lại gửi trùng.' },
        { id: 'yen', von: -6, text: 'Không làm gì, vì log ghi mọi lệnh cắt lỗ đã khớp hết', why: 'Đúng là đã khớp hết, nhưng khớp cả phần thừa. Bạn đang short 5 hợp đồng trong lúc giá tăng. Sau 12 phút, bạn lỗ 5 × 12 = 60 điểm, tức 6 triệu đồng.' },
        { id: 'ban-not', von: -12, text: 'Dừng hệ thống, bán nốt 5 hợp đồng còn lại', why: 'Bạn không còn hợp đồng nào để bán nữa, vì hệ thống đã bán tổng cộng 15 trong khi chỉ có 10. Bán thêm 5 thì bạn thành short 10 hợp đồng, và sau 12 phút là mất 12 triệu.' },
        { id: 'khoi-dong', von: -3, text: 'Khởi động lại để hệ thống tự cân lại vị thế, mất khoảng 6 phút', why: 'Hệ thống vừa đếm sai xong thì chưa chắc lần này đã đếm đúng. Kể cả khi đúng, short 5 hợp đồng trong 6 phút cũng mất 3 triệu. Bạn nên đóng phần thừa trước rồi mới tìm lỗi.' },
      ],
    },
    {
      id: 'x12-bon-muoi-phan-tram', bai: [64, 50], tom: 'Bốn trăm round trip, win rate 40%',
      text: 'Hết tháng thứ ba. Stop-loss là 4 điểm, [[chotloi|take-profit]] là 6 điểm, phí và [[truotgia|slippage]] là 1 điểm mỗi round trip. Tính cả paper trading, bạn đã có 400 round trip với win rate 40%. Thuật toán đang chạy 3 round trip mỗi phiên với 1 hợp đồng, và tháng tới có 20 phiên. Một cộng sự bảo thắng 40% là khá rồi. Tháng tới bạn làm gì?',
      options: [
        { id: 'ngung', right: true, von: 0, text: 'Ngừng chạy tiền thật với luật này, vì mỗi round trip lỗ 1 điểm', why: 'Thắng thì được 5 điểm, thua thì mất 5 điểm, nên win rate 40% nghĩa là lỗ trung bình 1 điểm, đúng bằng khoản phí. Nếu giá đi hoàn toàn ngẫu nhiên thì cũng có 40% số lần chạm mức lãi 6 điểm trước mức lỗ 4 điểm. Vậy là luật này chưa đoán được gì về giá.' },
        { id: 'tam-vong', von: -16, text: 'Tăng lên 8 round trip mỗi phiên để số lần thắng bù cho số lần thua', why: 'Khi mỗi round trip lỗ trung bình 1 điểm thì chạy càng nhiều càng lỗ. 8 round trip × 20 phiên là 160 điểm, tức 16 triệu đồng.' },
        { id: 'giu', von: -6, text: 'Giữ nguyên thêm một tháng, vì 400 round trip chưa đủ để kết luận', why: 'Sách yêu cầu ít nhất 300 giao dịch (tr. 19), và bạn đã có 400. Với số lượng này, lỗ trung bình 1 điểm khó mà chỉ là do xui. Thêm 60 round trip nữa là lỗ thêm khoảng 60 điểm, tức 6 triệu đồng.' },
        { id: 'chot-xa', von: -6, text: 'Đẩy take-profit lên 9 điểm cho dễ hòa vốn hơn', why: 'Break-even win rate giảm từ 50% xuống 38%, nhưng nếu giá đi ngẫu nhiên thì chỉ có 31% số lần chạm mức 9 điểm trước. Bạn vẫn lỗ trung bình đúng 1 điểm phí mỗi round trip, và 60 round trip là 6 triệu.' },
      ],
    },
    {
      id: 'x12-doi-api', bai: [62, 29, 40], tom: 'Phiên bản API đang dùng sắp ngừng hoạt động',
      text: 'Tháng thứ tư. Công ty chứng khoán thông báo phiên bản [[api|API]] mà hệ thống đang dùng sẽ ngừng hoạt động sau sáu tháng. SMA đã chuyển về paper trading. Hệ thống đang chạy một thuật toán khác cho desk bên cạnh, với 5 hợp đồng, và mọi thứ rất êm. Theo kinh nghiệm của bạn, lần nào đổi sang phiên bản mới cũng lòi ra một lỗi, làm mỗi hợp đồng chạy trên phiên bản mới mất 20 điểm. Bạn chuyển thế nào?',
      options: [
        { id: 'song-song', right: true, von: -2, text: 'Viết phiên bản mới từ bây giờ, cho 1 hợp đồng chạy song song với bản cũ', why: 'Cho 1 hợp đồng chạy trước thì lỗi vẫn xảy ra, nhưng chỉ mất 20 điểm, tức 2 triệu. Bản cũ vẫn chạy nên bạn so được từng lệnh, và nếu cần thì vẫn quay lại được.' },
        { id: 'cuoi-tuan', von: -10, text: 'Chuyển cả 5 hợp đồng sang phiên bản mới ngay cuối tuần này cho xong', why: 'Lỗi đầu tiên dính vào cả 5 hợp đồng: 5 × 20 điểm là 10 triệu. Bạn còn tận sáu tháng, nên không có lý do gì phải chuyển hết trong một lần.' },
        { id: 'tuan-cuoi', von: -15, text: 'Để tới tuần cuối, vì hệ thống đang chạy êm thì không nên đụng vào', why: 'Tới lúc đó bạn vẫn phải chuyển cả 5 hợp đồng, và lỗi đầu tiên làm mất 5 × 20 điểm, tức 10 triệu. Bản cũ khi ấy đã ngừng nên bạn không quay lại được, và trong lúc sửa lỗi thì mỗi hợp đồng mất thêm 10 điểm nữa, tức là thêm 5 triệu.' },
        { id: 'tay', von: -12, text: 'Không chuyển, tới hạn thì cử người đặt lệnh bằng tay', why: 'Người đặt lệnh chậm hơn chương trình, nên slippage tăng thêm khoảng 1 điểm mỗi round trip. Với 5 hợp đồng và 3 round trip mỗi phiên, bạn mất 1,5 triệu một phiên. Chỉ sau tám phiên là đã mất 12 triệu.' },
      ],
    },
    {
      id: 'x12-buoc-tiep', bai: [60, 6, 11, 35], tom: 'Buổi tổng kết',
      text: 'Tháng thứ sáu, đợt chạy thử đã xong. Từ khi chuyển về paper trading, SMA chạy 120 round trip và lỗ 118 điểm, trong đó riêng phí và slippage là 120 điểm. Suốt tám tuần, vị thế trong hệ thống luôn khớp với vị thế ở công ty chứng khoán. Tiền server và dữ liệu là 2 triệu mỗi tháng. Một cộng sự nhìn con số lỗ rồi thở dài. Bạn đề nghị làm gì tiếp?',
      options: [
        { id: 'gia-thuyet', right: true, von: 0, text: 'Giữ hệ thống, bỏ SMA, rồi đưa giả thuyết của mình đi từ bước 1', why: 'Sách cũng nói SMA chỉ dùng để thử hệ thống (tr. 256), và phép thử đã đạt: tám tuần không lệch vị thế lần nào. Cái còn thiếu là một lý do để giá đi như bạn nghĩ. Có nó rồi thì mới tới dữ liệu, backtest, paper trading và tài khoản nhỏ. Hệ thống này sẽ chờ bạn ở bước 9.' },
        { id: 'do-lai', von: -12, text: 'Tìm lại tham số SMA cho tới khi 120 round trip đó có lãi', why: 'Thử đủ nhiều bộ tham số thì kiểu gì 120 round trip cũ cũng có lãi, nhưng điều đó không cho biết gì về 120 round trip sắp tới. Trước phí, SMA chỉ lãi 2 điểm. Bạn chạy tiền thật thêm 120 round trip là mất thêm khoảng 120 điểm phí, tức 12 triệu.' },
        { id: 'bo-het', von: -12, text: 'Bỏ hệ thống, vì lỗ nghĩa là nó không dùng được', why: 'Thuật toán lỗ, còn hệ thống thì chạy đúng. Nếu bỏ đi thì khi có thuật toán tốt, bạn lại phải xây từ đầu: sáu tháng × 2 triệu là 12 triệu.' },
        { id: 'nguoi-quen', von: -10, text: 'Đưa thuật toán đang lãi của người quen vào, chạy luôn 5 hợp đồng', why: 'Hệ thống chạy đúng không có nghĩa là thuật toán cũng đúng. Với bạn thì thuật toán này chưa qua bước nào trong tám bước đầu, và chỉ cần giá đi ngược 20 điểm là 5 hợp đồng mất 10 triệu.' },
      ],
    },
  ],
  khiThang: 'Desk vẫn còn tiền, có một hệ thống đã được thử kỹ, và biết rõ là không thể sống nhờ thuật toán SMA này. Việc tiếp theo nằm ở bước 1 trên trang Desk: bạn chọn một giả thuyết của mình, viết nó thành luật, rồi đi qua cả chín bước.',
};
