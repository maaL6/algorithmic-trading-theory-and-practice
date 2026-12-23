// Id của vòng và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
// Mỗi vòng cũng là một câu ôn, nên "text" phải tự đủ nghĩa khi không có bảng minh họa đi kèm.
// "von" của từng phương án được tính lại trong bai.test.js.
export default {
  ten: 'Quý đầu tiên với tiền thật',
  phut: 9,
  moDau: [
    'Thuật toán của bạn đã chạy ổn trên tài khoản nhỏ, giờ là lúc giao dịch thật với số vốn lớn hơn. Desk có 100 triệu đồng để chịu mọi trục trặc trong quý đầu: hệ thống lỗi, mua đắt, bán rẻ và những quyết định chậm.',
    'Trong mười hai tuần tới, bạn sẽ gặp sáu tình huống. Có tuần tài khoản vẫn lãi nhưng vấn đề đã bắt đầu từ trước đó.',
  ],
  von: { dau: 100, dat: 80, donVi: 'triệu đồng' },
  vong: [
    {
      id: 'x07-hai-so', bai: [40], tom: 'Hệ thống và công ty chứng khoán ghi khác nhau',
      text: '14 giờ 11, hệ thống của bạn ghi là đã đóng hết [[vithe|vị thế]]. Nhưng trang của công ty chứng khoán lại ghi bạn vẫn đang [[vithemua|long]] 10 [[hopdongtuonglai|hợp đồng]], và giá đang giảm nửa điểm mỗi phút, tức là bạn mất nửa triệu đồng mỗi phút. Phiên đóng cửa lúc 14 giờ 45. Bạn làm gì trước?',
      options: [
        { id: 'dong-tay', right: true, von: -1, text: 'Tự đóng 10 hợp đồng trên trang của công ty chứng khoán', why: 'Tiền thật nằm ở công ty chứng khoán, nên khi hai bên ghi lệch nhau thì bạn tin con số của họ. Đóng bằng tay mất chừng 2 phút, khoảng 1 triệu đồng. Lỗi thì để tìm sau, khi không còn vị thế nào đang mở.' },
        { id: 'khoi-dong', von: -4, text: 'Khởi động lại hệ thống để nó đọc lại vị thế, mất chừng 8 phút', why: '8 phút là 4 triệu đồng, mà hệ thống vừa ghi sai thì chưa chắc lần này đã đọc đúng. Khi còn vị thế đang mở, bạn phải xử lý vị thế trước.' },
        { id: 'sua', von: -8, text: 'Tìm trong code xem vì sao hai bên lệch nhau, mất chừng 16 phút', why: 'Lỗi này cần tìm, nhưng trong 16 phút bạn ngồi tìm thì giá vẫn giảm, và bạn mất 8 triệu đồng.' },
        { id: 'tin-may', von: -17, text: 'Tin hệ thống của mình, vì trang của công ty hay cập nhật chậm', why: 'Lần này công ty chứng khoán ghi đúng, nên bạn giữ 10 hợp đồng tới hết phiên mà không biết: 34 phút, mất 17 triệu đồng. Gọi một cuộc điện thoại để kiểm tra thì rẻ hơn nhiều.' },
      ],
    },
    {
      id: 'x07-thu-pham', bai: [42], tom: 'Lệnh mua nào cũng đắt hơn dự tính',
      text: 'Mỗi tuần một lần, hệ thống của bạn mua 20.000 cổ phiếu. Các lần gần đây đều giống nhau: quyết định lúc giá 40.000 đồng, gửi lệnh lúc giá đã lên 40.300, khớp đủ với giá trung bình 40.350, phí 50 đồng mỗi cổ phiếu. Trong hai tuần tới, bạn chỉ kịp sửa một chỗ. Bạn sửa chỗ nào?',
      options: [
        { id: 'nhanh', right: true, von: 0, text: 'Rút ngắn thời gian từ lúc quyết định tới lúc gửi lệnh', why: 'Delay cost là 20.000 × 300 = 6 triệu mỗi lệnh. Transaction cost chỉ có 20.000 × 50 = 1 triệu, phí cũng 1 triệu, còn opportunity cost bằng 0 vì lần nào cũng mua đủ.' },
        { id: 'chia', von: -10, text: 'Chia lệnh thành nhiều phần nhỏ, mua theo VWAP trong cả buổi sáng', why: 'Chia nhỏ lệnh giúp giảm transaction cost, mà khoản đó chỉ có 1 triệu mỗi lệnh. Dù giảm được hết thì hai tuần cũng chỉ đỡ 2 triệu, còn 12 triệu delay cost vẫn mất.' },
        { id: 'phi', von: -11, text: 'Chuyển sang công ty chứng khoán có phí rẻ bằng một nửa', why: 'Trong hai tuần, cách này chỉ đỡ được 1 triệu tiền phí. Khoản 12 triệu delay cost của hai tuần đó vẫn còn nguyên.' },
        { id: 'tra-them', von: -12, text: 'Cho phép trả giá cao hơn để chắc chắn mua đủ', why: 'Cách này dùng khi hệ thống hay mua thiếu, còn hệ thống của bạn lần nào cũng mua đủ 20.000 cổ phiếu. Bạn trả thêm tiền mà 12 triệu delay cost của hai tuần vẫn mất.' },
      ],
    },
    {
      id: 'x07-chon-noi-ban', bai: [41], tom: 'Chọn công ty để giao bán lô cổ phiếu 3 tỷ đồng',
      text: 'Bạn cần chọn một công ty để giao bán lô cổ phiếu trị giá 3 tỷ đồng. Mỗi công ty đưa ra kết quả trung bình của 60 lệnh, gồm cả ngày giá lên lẫn ngày giá xuống. Công ty A mua ở 25.100 khi [[vwap|VWAP]] là 25.000. Công ty B bán ở 40.120 khi VWAP là 40.000. Công ty C bán ở 19.900 khi VWAP là 20.000. Bạn chọn công ty nào?',
      options: [
        { id: 'b', right: true, von: 0, text: 'Công ty B, vì họ bán được giá cao hơn VWAP', why: 'B bán cao hơn VWAP 0,3%. Còn A mua đắt hơn 0,4%, và C bán rẻ hơn 0,5%. Với lệnh bán thì giá cao hơn VWAP mới là tốt, nên bạn phải xem chiều của lệnh trước rồi mới xem dấu.' },
        { id: 'a', von: -12, text: 'Công ty A, vì họ khớp cao hơn VWAP nhiều nhất', why: 'A đang mua, nên khớp cao hơn VWAP 0,4% nghĩa là mua đắt. Giao 3 tỷ cho một nơi đặt lệnh như vậy thì bạn thiệt khoảng 12 triệu so với VWAP.' },
        { id: 'c', von: -15, text: 'Công ty C, vì giá khớp thấp hơn VWAP là tiết kiệm được', why: 'Thấp hơn VWAP chỉ tốt khi mua. C đang bán, nên thấp hơn 0,5% nghĩa là bán hớ, và 0,5% của 3 tỷ là 15 triệu.' },
        { id: 'nhu-nhau', von: -6, text: 'Bốc thăm, vì ba bên chênh nhau chưa tới 1%', why: 'Với 3 tỷ đồng thì chỉ 0,1% đã là 3 triệu. Bốc thăm thì trung bình bạn thiệt 0,2%, tức là 6 triệu, trong khi đã có sẵn số liệu của 60 lệnh để chọn.' },
      ],
    },
    {
      id: 'x07-truot-dan', bai: [40, 42], tom: 'Slippage tăng dần mỗi tuần',
      text: 'Trước khi chạy thật, bạn ghi kỳ vọng [[truotgia|slippage]] trung bình là 0,3 điểm mỗi lệnh. Bốn tuần gần nhất đo được 0,3, 0,5, 0,7 rồi 0,9 điểm. Nếu chưa trừ slippage thì mỗi lệnh vẫn lãi đều 0,9 điểm, và cộng cả bốn tuần thì tài khoản vẫn lãi. Tuần tới có 50 lệnh, mỗi lệnh 10 hợp đồng. Bạn làm gì?',
      options: [
        { id: 'giam', right: true, von: -1, text: 'Giảm còn 1 hợp đồng mỗi lệnh và tìm lý do slippage tăng', why: 'Cứ tăng theo nhịp này thì tuần tới slippage là 1,1 điểm, tức là mỗi lệnh lỗ 0,2 điểm. Chạy 1 hợp đồng thì chỉ mất khoảng 1 triệu mà bạn vẫn đo tiếp được. Tài khoản còn lãi là nhờ ba tuần đầu, còn slippage thì đã báo trước từ tuần thứ hai.' },
        { id: 'chay', von: -10, text: 'Chạy tiếp như cũ, vì cộng cả bốn tuần thì tài khoản vẫn đang lãi', why: 'Phần lãi đó là của ba tuần đầu, tới tuần thứ tư thì đã hòa vốn. Tuần tới bạn lỗ 50 × 10 × 0,2 điểm × 100.000 đồng = 10 triệu.' },
        { id: 'tang', von: -20, text: 'Tăng lên 20 hợp đồng để phần lãi bù được slippage', why: 'Trừ slippage xong mà trung bình mỗi lệnh đã lỗ thì gấp đôi khối lượng là gấp đôi khoản lỗ, tức là 20 triệu. Lệnh lớn hơn còn thường bị slippage nhiều hơn nữa.' },
        { id: 'sua-ho-so', von: -10, text: 'Sửa kỳ vọng thành 0,9 điểm cho đúng thực tế rồi chạy tiếp', why: 'Ghi lại con số mới là đúng, nhưng với slippage như vậy thì thuật toán hết lãi rồi. Sửa kỳ vọng chỉ làm mất cảnh báo, còn tuần tới bạn vẫn lỗ 10 triệu.' },
      ],
    },
    {
      id: 'x07-to-bang-cho', bai: [41, 42], tom: 'Lệnh lớn bằng cả thị trường',
      text: 'Một quỹ nhờ bạn mua 50.000 cổ phiếu giá 20.000 đồng, tức là 1 tỷ, trong hai tuần. Mỗi ngày những người khác chỉ khớp tổng cộng 50.000 cổ phiếu của mã này. Quỹ chấp nhận bạn mua đắt hơn giá người khác trả tối đa 0,8%, quá mức đó thì desk của bạn phải bù. Nếu lệnh của bạn chiếm một nửa khối lượng khớp trong ngày thì giá bị đẩy lên khoảng 1,4%, còn chiếm một phần mười một thì khoảng 0,6%. Bạn mua thế nào?',
      options: [
        { id: 'muoi-ngay', right: true, von: 0, text: 'Chia ra mười ngày, mỗi ngày mua 5.000 cổ phiếu', why: 'Mỗi ngày bạn chiếm 5.000 trong 55.000 cổ phiếu khớp, nên giá bị đẩy khoảng 0,6%, vẫn trong mức quỹ chấp nhận. Đổi lại, trong mười ngày đó giá có thể lên hoặc xuống, nhưng quỹ cho hạn hai tuần tức là đã chấp nhận chuyện này.' },
        { id: 'ba-ngay', von: -2, text: 'Mua trong ba ngày cho gọn, mỗi ngày một phần ba', why: 'Mỗi ngày bạn chiếm một phần tư khối lượng khớp, nên giá bị đẩy khoảng 1%. Như vậy là quá mức quỹ chấp nhận 0,2%, và desk phải bù 2 triệu.' },
        { id: 'mot-ngay', von: -6, text: 'Mua hết trong một ngày theo VWAP, vì như vậy chỉ đắt hơn VWAP khoảng 0,7%', why: 'Con số 0,7% trông đẹp vì một nửa khối lượng trong VWAP hôm đó là lệnh của chính bạn. So với giá người khác trả thì bạn mua đắt hơn 1,4%, và desk phải bù khoảng 6 triệu.' },
        { id: 'dau-phien', von: -10, text: 'Mua hết trong khung giờ đầu phiên, lúc thường có 12.500 cổ phiếu khớp', why: 'Bạn chiếm tới bốn phần năm khối lượng của khung giờ đó, nên giá bị đẩy khoảng 1,8%. Trừ đi 0,8% quỹ chấp nhận, desk phải bù khoảng 10 triệu.' },
      ],
    },
    {
      id: 'x07-cham-nguong', bai: [40], tom: 'Chạm ngưỡng dừng đã chốt',
      text: 'Trước khi chạy, bạn chốt [[nguongdung|ngưỡng dừng]]: tài khoản sụt 12 triệu đồng tính từ đỉnh, tức là gấp rưỡi [[mdd|max drawdown]] trong backtest, thì dừng thuật toán. Hôm nay tài khoản sụt đúng 12 triệu, và hai tuần nay thuật toán lỗ khoảng 1 triệu mỗi phiên. Cộng sự nói: “Nới lên 20 triệu đi, sắp hồi rồi.” Bạn quyết định thế nào?',
      options: [
        { id: 'tat', right: true, von: 0, text: 'Dừng thuật toán hôm nay, rồi xem lại giả thuyết và số liệu', why: 'Ngưỡng dừng chỉ có ích vì bạn chọn nó từ lúc chưa lỗ. Dừng không có nghĩa là bỏ hẳn thuật toán. Xem lại xong mà ý tưởng vẫn đúng thì bạn chạy lại từ tài khoản nhỏ.' },
        { id: 'noi', von: -8, text: 'Nới lên 20 triệu, nhưng coi đây là ngưỡng cuối cùng', why: 'Bạn muốn nới chỉ vì đang lỗ. Nếu vẫn lỗ theo nhịp này thì tám phiên nữa bạn mất thêm 8 triệu, và lúc đó sẽ lại có người bảo nới tiếp.' },
        { id: 'nua', von: -5, text: 'Chạy tiếp mười phiên với một nửa khối lượng để xem sao', why: 'Như vậy bạn lỗ chậm hơn chứ chưa hết lỗ: nửa triệu mỗi phiên, mười phiên là 5 triệu. Muốn đo thêm thì cứ chạy paper trading, không tốn đồng nào.' },
        { id: 'gap', von: -12, text: 'Gấp đôi khối lượng trong sáu phiên để gỡ lại cho nhanh', why: 'Tăng khối lượng không làm mỗi lệnh hết lỗ. Lỗ hai triệu mỗi phiên thì sáu phiên là 12 triệu nữa, tức là tài khoản sụt gấp đôi ngưỡng bạn đã chốt.' },
      ],
    },
  ],
  khiThang: 'Quý đầu tiên đã qua và desk vẫn còn đủ vốn để đi tiếp. Hai vòng dễ mất nhiều tiền nhất là lúc vị thế vẫn mở mà hệ thống tưởng đã đóng, và lúc slippage tăng dần trong khi tài khoản vẫn lãi.',
};
