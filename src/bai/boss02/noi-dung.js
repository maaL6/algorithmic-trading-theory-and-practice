// Id của vòng và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
// Mỗi vòng cũng là một câu ôn, nên "text" phải tự đủ nghĩa khi không có bảng minh họa đi kèm.
export default {
  ten: 'Mười một ý tưởng trong một tuần',
  phut: 14,
  moDau: [
    'Desk của bạn có 500 triệu đồng và tuần này phải xử lý mười một ý tưởng. Có ý tưởng đang chạy, có ý tưởng vừa được người khác mang tới chào.',
    'Nghe qua thì ý tưởng nào cũng có lý. Vì vậy với mỗi ý tưởng, bạn hãy tự hỏi nó sẽ hỏng ở chỗ nào, và khi hỏng thì mất bao nhiêu tiền.',
  ],
  von: { dau: 500, dat: 440, donVi: 'triệu đồng' },
  vong: [
    {
      id: 'x02-khop-dat', bai: [7, 9], tom: 'Năm lệnh mua, không lệnh nào có lãi',
      text: 'Một bot của desk giao dịch hợp đồng [[vn30f1m|VN30F1M]], mỗi tuần 30 lệnh, mỗi lệnh 5 hợp đồng. Từ lúc có tín hiệu mua tới lúc bán, giá tăng trung bình 0,8 điểm. Nhưng khi mua, bot bị [[truotgia|slippage]] trung bình 1,0 điểm, tức là phải mua đắt hơn giá lúc có tín hiệu, còn phí cho mỗi [[vonggiaodich|round trip]] là 0,4 điểm. Bot đang lỗ. Bạn sửa phần nào trước?',
      options: [
        { id: 'dat-lenh', right: true, von: -1, text: 'Cách đặt lệnh, vì lúc mua đang khớp quá đắt', why: 'Tín hiệu bắt đúng 0,8 điểm, thừa sức trả 0,4 điểm phí. Chính 1,0 điểm slippage đã biến lãi thành lỗ. Bạn thử đặt limit order ở giá lúc có tín hiệu rồi đo lại, vì sẽ có những lệnh không khớp. Chạy thử như vậy một tuần tốn khoảng 1 triệu.' },
        { id: 'tin-hieu', von: -9, text: 'Tín hiệu mua, vì năm lệnh gần nhất không lệnh nào có lãi', why: 'Nếu so giá lúc có tín hiệu với giá bán thì cả năm lệnh đều đúng hướng. Bạn đang định bỏ phần duy nhất chạy tốt, còn bot thì lỗ thêm một tuần nữa, tức 9 triệu.' },
        { id: 'giu-lau', von: -9, text: 'Mức take-profit, giữ thêm vài phút để mỗi lệnh lãi nhiều hơn', why: 'Chưa có số liệu nào cho thấy giữ lâu hơn thì lãi nhiều hơn. Còn slippage 1,0 điểm lúc mua thì lệnh nào cũng vẫn phải chịu, nên sau một tuần bot lỗ thêm 9 triệu.' },
        { id: 'tang-co', von: -18, text: 'Khối lượng lệnh, tăng gấp đôi để tiền lãi đủ bù phí', why: 'Mỗi hợp đồng đang lỗ 0,6 điểm cho một round trip. Phí cũng tính theo từng hợp đồng, nên tăng gấp đôi khối lượng chỉ làm lỗ gấp đôi, thành 18 triệu một tuần. Lệnh lớn hơn còn dễ bị slippage nặng hơn.' },
      ],
    },
    {
      id: 'x02-nua-ngay', bai: [8], tom: 'Lệnh mua bằng nửa ngày giao dịch',
      text: 'Desk cần mua 10.000 cổ phiếu B ở giá 25.000 đồng, tức 250 triệu. Mỗi ngày cả thị trường chỉ giao dịch khoảng 20.000 cổ phiếu này. Tuần trước có người đặt một lệnh mua lớn cỡ đó, và [[giakhoptb|giá khớp trung bình]] của họ đắt hơn 6% so với giá lúc đặt lệnh. Tín hiệu của bạn còn dùng được trong cả tuần. Bạn mua thế nào?',
      options: [
        { id: 'rai', right: true, von: -1, text: 'Chia ra năm phiên, mỗi phiên mua khoảng 2.000 cổ phiếu', why: 'Mỗi phiên bạn chỉ chiếm khoảng một phần mười khối lượng giao dịch nên market impact nhỏ. Đổi lại, giá có thể tự tăng trong lúc bạn chờ: tuần này mua kiểu đó đắt hơn tổng cộng khoảng 1 triệu. Tín hiệu còn dùng được cả tuần nên chờ như vậy là chấp nhận được.' },
        { id: 'mot-lan', von: -15, text: 'Mua hết ngay sáng nay, để lâu sợ giá chạy mất', why: 'Mua đắt hơn 6% trên 250 triệu là mất 15 triệu ngay lúc mua. Giá đúng là có chạy, nhưng do chính lệnh của bạn đẩy lên.' },
        { id: 'tram-lenh', von: -15, text: 'Chia thành 100 lệnh nhỏ rồi gửi hết trong năm phút cho kín', why: 'Từng lệnh nhỏ đi, nhưng trong năm phút đó số người bán không tăng thêm, nên bạn vẫn phải mua đắt hơn 6%. Chia nhỏ lệnh chỉ có ích khi bạn rải ra theo thời gian, để có thêm người bán mới.' },
        { id: 'treo', von: -8, text: 'Đặt một limit order mua đủ 10.000 cổ phiếu rồi chờ khớp', why: 'Ai nhìn bảng điện cũng thấy một lệnh bằng nửa ngày giao dịch. Bên bán nâng giá lên, người mua khác thì đặt giá cao hơn để được khớp trước. Cuối cùng bạn phải tự nâng giá đặt lên mới mua đủ, đắt hơn khoảng 3%, tức gần 8 triệu.' },
      ],
    },
    {
      id: 'x02-hang-chua-ve', bai: [10, 13], tom: 'Tin xấu tới khi cổ phiếu chưa về',
      text: 'Sáng thứ Hai, desk mua 300 triệu đồng một rổ cổ phiếu luôn lên xuống sát theo chỉ số VN30. Buổi chiều có tin rất xấu, mà cổ phiếu mua hôm nay phải tới đầu giờ chiều thứ Tư mới bán được. Hợp đồng VN30F1M đang ở 1.500 điểm, mỗi điểm 100.000 đồng, và desk còn đủ tiền làm [[kyquy|margin]]. Bạn làm gì?',
      options: [
        { id: 'ban-2', right: true, von: -1, text: 'Short 2 hợp đồng VN30F1M, thứ Tư bán rổ rồi đóng hợp đồng', why: 'Mỗi hợp đồng trị giá 1.500 × 100.000 = 150 triệu, nên hai hợp đồng bằng đúng giá trị rổ. Rổ đi sát chỉ số, vì vậy khi thị trường giảm 5% thì rổ mất 15 triệu và phần short bù lại 15 triệu. Làm vậy bạn chỉ mất phí và một chút chênh lệch giữa hai bên.' },
        { id: 'cho', von: -15, text: 'Chờ tới chiều thứ Tư rồi bán rổ càng sớm càng tốt', why: 'Trong lúc chờ, thị trường giảm 5% và rổ mất 15 triệu. Có một công cụ bán được ngay hôm nay mà bạn lại không dùng tới.' },
        { id: 'ban-co-phieu', von: -15, text: 'Đặt lệnh bán cả rổ ngay chiều nay', why: 'Cổ phiếu chưa về tài khoản nên lệnh bị từ chối. Lúc bạn phát hiện ra thì đã hết phiên, và rổ vẫn chịu trọn cú giảm 5%, tức 15 triệu.' },
        { id: 'mua-them', von: -30, text: 'Mua thêm 300 triệu lúc giá đang rẻ để kéo giá vốn xuống', why: 'Giá vốn thấp hơn thật, nhưng số tiền chịu rủi ro cũng gấp đôi: 600 triệu mà giảm 5% là mất 30 triệu. Phần vừa mua thêm cũng phải hai phiên nữa mới bán được.' },
      ],
    },
    {
      id: 'x02-bai-dang', bai: [24, 25], tom: 'Bot mua khi mạng xã hội sôi lên',
      text: 'Có người tới chào một bot đọc mạng xã hội: phiên nào số bài nhắc tới mã K vượt 250 thì bot mua. Họ khoe rằng cả ba lần gần đây đều đi cùng một đợt tăng khoảng 4%. Bạn mở dữ liệu ra xem thì thấy giá tăng 4% trong một phiên, tới phiên sau số bài mới vọt lên, và trong chính phiên sau đó giá lại giảm nhẹ. Bạn làm gì?',
      options: [
        { id: 'khong', right: true, von: 0, text: 'Không chạy, vì giá đã tăng rồi số bài mới tăng theo', why: 'Giá vừa tăng mạnh thì ai cũng nhớ tới và bàn tán về nó. Lúc bot nhận ra, đợt tăng 4% đã qua rồi. Phần còn lại cho bạn là ba phiên giảm nhẹ, cộng thêm phí.' },
        { id: 'chay', von: -7, text: 'Chạy với 300 triệu, đúng cả ba lần là đủ tin', why: 'Nếu mua đúng phiên số bài vọt lên, ba lần đó lỗ 0,3%, 0,6% và 0,5%, mỗi lần thêm 0,35% thuế và phí. Tính trên 300 triệu là hơn 7 triệu.' },
        { id: 'ca-von', von: -12, text: 'Chạy với cả 500 triệu, vì tín hiệu hiếm thế này phải tận dụng', why: 'Tín hiệu hiếm hay không thì vẫn tới muộn một phiên. Dồn hết vốn vào chỉ làm khoản lỗ lớn hơn: hơn 12 triệu sau ba lần.' },
        { id: 'doi-nguon', von: -7, text: 'Giữ luật này, nhưng cho bot đọc báo chính thống thay vì mạng xã hội', why: 'Báo cũng viết về những mã vừa tăng mạnh, thường còn chậm hơn mạng xã hội, nên bạn vẫn lỗ khoảng 7 triệu. Với nguồn tin nào, bạn cũng phải kiểm tra xem tin có trước hay giá tăng trước.' },
      ],
    },
    {
      id: 'x02-quy-mua', bai: [19, 10], tom: 'Quỹ ETF mua lúc đóng cửa thứ Sáu',
      text: 'Bạn tính ra mã H sắp được thêm vào rổ của một chỉ số. [[etf|Quỹ ETF]] chạy theo chỉ số đó phải mua H lúc đóng cửa thứ Sáu, nên bạn muốn mua trước 200 triệu để bán lại đúng lúc ấy. Bạn chưa có cổ phiếu H nào, mà cổ phiếu mua hôm nay thì tới đầu giờ chiều của hai phiên sau mới bán được. Muộn nhất là bạn phải mua hôm nào?',
      options: [
        { id: 'thu-tu', right: true, von: 0, text: 'Thứ Tư', why: 'Mua thứ Tư thì cổ phiếu về vào đầu giờ chiều thứ Sáu, vừa kịp bán cho quỹ lúc đóng cửa. Mua sớm hơn cũng được, nhưng bạn phải chịu rủi ro thị trường lâu hơn.' },
        { id: 'thu-nam', von: -7, text: 'Thứ Năm, sát ngày cho đỡ rủi ro', why: 'Cổ phiếu tới chiều thứ Hai mới bán được. Lúc đó quỹ đã mua xong và không còn ai đẩy giá nữa. Giá lùi 3%, cộng thuế và phí trên 200 triệu là mất gần 7 triệu.' },
        { id: 'thu-sau', von: -9, text: 'Sáng thứ Sáu, rồi bán lại ngay buổi chiều', why: 'Với cổ phiếu, bạn không thể mua rồi bán ngay trong ngày nếu chưa có sẵn từ trước. Phải tới chiều thứ Ba tuần sau mới bán được, khi giá đã lùi 4%. Cộng thuế và phí là mất gần 9 triệu.' },
        { id: 'sau-do', von: -7, text: 'Sau khi quỹ mua xong, cho chắc là mình tính đúng', why: 'Lúc biết chắc thì cũng hết cơ hội. Người mua lớn nhất vừa rời đi, còn bạn lại mua đúng mức giá họ vừa đẩy lên. Giá lùi 3%, cộng thuế và phí là mất gần 7 triệu.' },
      ],
    },
    {
      id: 'x02-ra-khoi-luoi', bai: [21, 9], tom: 'Giá chạy ra khỏi vùng của grid',
      text: '[[luoi|Grid]] của desk được viết cho vùng giá từ 1.480 tới 1.520 điểm. Giá tăng một mạch, nên grid đã [[vitheban|short]] 4 hợp đồng ở 1.505, 1.510, 1.515 và 1.520, còn giá bây giờ là 1.530. Desk đang lỗ 7 triệu. Ngay từ đầu bạn đã ghi sẵn luật: giá ra khỏi vùng từ 10 điểm trở lên thì đóng hết. Bạn làm gì?',
      options: [
        { id: 'dong', right: true, von: -7, text: 'Đóng cả 4 hợp đồng và dừng grid', why: 'Đóng ngay thì mất (25 + 20 + 15 + 10) × 100.000 = 7 triệu. Grid có lãi khi giá đi ngang, mà điều kiện đó vừa hết. Bạn viết luật này từ lúc chưa lỗ, chính là để dùng cho những lúc như bây giờ.' },
        { id: 'cho', von: -19, text: 'Giữ nguyên, giá tăng nhiều rồi sẽ quay về vùng cũ', why: 'Hôm đó giá đi tiếp tới 1.560. Bốn hợp đồng lỗ lần lượt 55, 50, 45 và 40 điểm, cộng lại là 19 triệu.' },
        { id: 'noi', von: -26, text: 'Nới vùng lên 1.550 rồi short thêm ở 1.535, 1.540, 1.545, 1.550', why: 'Khi giá tới 1.560, bốn lệnh cũ lỗ 19 triệu và bốn lệnh mới lỗ thêm 7 triệu. Nới vùng lúc này là đổi luật chỉ vì bạn không muốn nhận lỗ.' },
        { id: 'gap-doi', von: -31, text: 'Short thêm 4 hợp đồng ở 1.530 để nâng giá bán bình quân', why: 'Giá bán bình quân đẹp hơn, nhưng số hợp đồng cũng gấp đôi. Khi giá tới 1.560, phần short thêm lỗ 12 triệu, cộng với 19 triệu của bốn lệnh cũ.' },
      ],
    },
    {
      id: 'x02-mot-chan', bai: [20], tom: 'Một lệnh khớp, lệnh kia bị từ chối',
      text: 'Một tài sản có giá 100 ở sàn A và 101,2 ở sàn B. Bot [[chenhlechgia|arbitrage]] của desk gửi hai lệnh cùng lúc: mua 300 triệu ở A và bán đúng chừng đó ở B. Lệnh ở A khớp, còn lệnh ở B bị từ chối, và vài giây sau giá ở B tụt về 100. Bạn làm gì?',
      options: [
        { id: 'thoat', right: true, von: -1, text: 'Bán lại ngay ở A và chấp nhận mất phí', why: 'Bán ngay thì chỉ mất phí mua và phí bán, khoảng 1 triệu. Khoảng chênh đã hết nên không còn gì để kiếm. Giữ tiếp thì chỉ là đặt cược 300 triệu vào hướng giá, mà bạn chẳng có lý do nào để cược.' },
        { id: 'treo-gia-cu', von: -9, text: 'Đặt limit order bán ở B với giá 101,2 như ban đầu', why: 'Lệnh này chỉ khớp nếu giá tăng lại 1,2%. Trong lúc chờ, bạn chịu trọn rủi ro giá, và đêm đó giá rơi 3%, mất 9 triệu.' },
        { id: 'giu', von: -9, text: 'Giữ lại, lần sau B đắt hơn thì bán', why: 'Không ai biết bao giờ khoảng chênh mới xuất hiện lại. Đêm đó giá rơi 3%, bạn mất 9 triệu, gấp 2,5 lần khoản chênh 1,2% mà bạn đang chờ.' },
        { id: 'mua-tiep', von: -18, text: 'Mua thêm 300 triệu ở A để có sẵn cho lần tới', why: 'Muốn bán được nhanh thì bạn phải có sẵn tài sản ở sàn đắt, còn ở đây bạn lại gom thêm ở sàn rẻ. Giá rơi 3% trên 600 triệu là mất 18 triệu.' },
      ],
    },
    {
      id: 'x02-co-thuong-vu', bai: [16, 9], tom: 'Thương vụ sáp nhập chắc tới 92%',
      text: 'Một công ty đang được [[sapnhap|chào mua]] với giá 60.000 đồng một cổ phiếu, còn giá trên sàn là 57.000. Trước khi có tin, giá chỉ 40.000. Bạn ước tính khả năng thương vụ thành công là 92%, tức là đáng để tham gia. Desk có luật: một ý tưởng không được làm mất quá 6 triệu đồng. Bạn mua tối đa bao nhiêu?',
      options: [
        { id: 'hai-muoi', right: true, von: -6, text: '20 triệu', why: 'Nếu thương vụ đổ, giá rơi từ 57.000 về 40.000, tức mất gần 30%. Lấy 6 triệu chia cho 30% là ra 20 triệu. Tuần này thương vụ đổ thật, nên mua 20 triệu thì mất gần 6 triệu. Đó vẫn là quyết định đúng, vì khoản lỗ nằm trong mức desk đã chấp nhận từ trước.' },
        { id: 'sau-muoi', von: -18, text: '60 triệu, kèm stop-loss khi giá giảm 10%', why: 'Tin hủy ra lúc sàn đã đóng cửa. Sáng hôm sau giá rơi hết biên độ mà không có ai mua, nên stop-loss không khớp được. Mấy phiên liền như vậy là bạn mất gần 30%, tức 18 triệu.' },
        { id: 'mot-tram', von: -30, text: '100 triệu, nhưng chia đều làm năm lần mua', why: 'Mua năm lần thì vẫn là 100 triệu nằm chung trong một thương vụ. Khi thương vụ đổ, cả năm phần cùng mất gần 30%, tổng cộng 30 triệu.' },
        { id: 'mot-tram-muoi', von: -33, text: '110 triệu, lấy 6 triệu chia cho khoản chênh hơn 5%', why: 'Khoản chênh 3.000 đồng, hơn 5% giá, là phần bạn được khi thương vụ thành công. Giới hạn 6 triệu là cho lúc thương vụ đổ, mà khi đó bạn mất gần 30%, tức 33 triệu.' },
      ],
    },
    {
      id: 'x02-doi-kieu', bai: [11, 12, 14, 15], tom: 'Luật momentum thua sáu lệnh liền',
      text: 'Luật [[quantinh|momentum]] của desk lãi 18 triệu trong 40 phiên giá đi một mạch từ 1.350 lên 1.520 điểm. Hai mươi phiên gần đây giá chỉ quanh quẩn từ 1.500 tới 1.530, luật vào 6 lệnh thì thua cả 6 và trả lại đúng 18 triệu. Trong giả thuyết, bạn đã ghi sẵn: giá [[xuhuong|đi ngang]] 20 phiên thì tạm dừng. Đồng nghiệp gợi ý chuyển sang [[hoiquy|mean reversion]], tức là đặt cược giá sẽ quay về mức trung bình. Bạn làm gì?',
      options: [
        { id: 'nghi', right: true, von: 0, text: 'Tạm dừng luật này, còn mean reversion thì đem backtest riêng', why: 'Luật momentum cần giá đi theo xu hướng, mà điều kiện đó vừa hết, và bạn đã ghi sẵn lúc nào thì dừng. Mean reversion hợp với giá đi ngang hơn, nhưng đó là một giả thuyết khác và cũng phải qua đủ các bước như mọi ý tưởng.' },
        { id: 'chay-tiep', von: -9, text: 'Chạy tiếp, vì cộng cả hai giai đoạn thì luật chưa lỗ đồng nào', why: '18 triệu tiền lãi có được là nhờ giai đoạn giá có xu hướng, mà giai đoạn đó đã qua. Giá đi ngang thêm hai tuần, luật thua thêm 3 lệnh, mỗi lệnh 3 triệu.' },
        { id: 'doi-luat', von: -12, text: 'Đổi ngay sang mean reversion: short 2 hợp đồng ở 1.530, chờ giá về', why: 'Luật mới chưa backtest, cũng chưa ghi khi nào thì bỏ. Trong hai tuần sau đó, có một phiên giá vọt lên 1.590 rồi rơi về. Bạn hoảng và đóng đúng lúc cao nhất, mỗi hợp đồng lỗ 60 điểm, tổng cộng 12 triệu.' },
        { id: 'nhay-hon', von: -16, text: 'Giảm số phiên nhìn lại từ 10 xuống 3 để bắt được sóng ngắn', why: 'Khi giá đi ngang, luật nhạy hơn chỉ làm bạn vào ra nhiều hơn. Trong hai tuần tiếp theo, luật vào 8 lệnh, mỗi lệnh lỗ 2 triệu, tổng cộng 16 triệu.' },
      ],
    },
    {
      id: 'x02-om-hang', bai: [17, 18], tom: 'Bot market making giữ 12 hợp đồng',
      text: 'Bot [[taolap|market making]] của desk đặt sẵn một lệnh mua và một lệnh bán quanh giá hợp đồng VN30, khớp đủ hai bên thì được 2 điểm. Sáng nay giá rơi một mạch, nên lệnh mua khớp liên tục còn lệnh bán thì không ai mua. Bot đang giữ 12 hợp đồng với giá khớp trung bình 1.500, giá bây giờ là 1.495. Bạn đã ghi sẵn luật: giữ quá 10 hợp đồng thì đóng hết. Bạn làm gì?',
      options: [
        { id: 'xa', right: true, von: -6, text: 'Ngừng đặt lệnh mua và bán hết 12 hợp đồng', why: 'Bán hết ngay thì mất 5 × 12 × 100.000 = 6 triệu. Market making kiếm tiền từ spread chứ không từ hướng giá. Khi chỉ có một bên khớp, thực ra bạn đang đặt cược giá lên mà không có lý do gì.' },
        { id: 'chao-tiep', von: -22, text: 'Đặt tiếp cả hai bên, vì mỗi round trip vẫn được 2 điểm', why: 'Lệnh bán vẫn không ai mua, còn lệnh mua khớp thêm 8 hợp đồng quanh 1.490. Khi giá xuống 1.485, 12 hợp đồng cũ lỗ 18 triệu và 8 hợp đồng mới lỗ 4 triệu.' },
        { id: 'noi', von: -20, text: 'Nới spread ra gấp đôi rồi đặt tiếp cả hai bên', why: 'Nới ra thì bot mua chậm lại nhưng vẫn mua, thêm 4 hợp đồng ở 1.490. Khi giá xuống 1.485, phần mới lỗ 2 triệu, còn 12 hợp đồng cũ vẫn nằm đó và lỗ 18 triệu.' },
        { id: 'luot', von: -18, text: 'Giữ 12 hợp đồng, đặt take-profit 2 điểm như scalping', why: 'Gọi là scalping thì giá vẫn cứ rơi. Có take-profit 2 điểm mà không có stop-loss thì một lần sai xóa sạch nhiều lần đúng. Giá xuống 1.485, mỗi hợp đồng lỗ 15 điểm, tổng cộng 18 triệu.' },
      ],
    },
    {
      id: 'x02-re-gia', bai: [22, 23], tom: 'Mã rẻ nhất rổ, lại có người đang gom',
      text: 'Bot xếp hạng cổ phiếu theo [[pe|P/E]] đưa mã G lên đầu: giá 20.000 đồng, lãi năm ngoái 5.000 đồng mỗi cổ phiếu, nên P/E bằng 4. Sáng nay công ty báo lãi năm nay chỉ còn 1.000 đồng mỗi cổ phiếu. Cũng trong hôm nay, suốt ba giờ giao dịch, cứ 2 phút lại có người mua đúng 500 cổ phiếu G. Desk đang định mua 200 triệu. Bạn làm gì?',
      options: [
        { id: 'tinh-lai', right: true, von: 0, text: 'Chưa mua, tính lại P/E rồi xếp hạng lại', why: 'Tính theo lãi mới, P/E là 20.000 ÷ 1.000 = 20. Con số này đắt hay rẻ thì phải so lại với cả rổ mới biết. Chuỗi lệnh đều đặn chỉ cho biết có một thuật toán đang mua, còn họ tính đúng hay sai và mua tới lúc nào thì bạn không biết.' },
        { id: 'mua-re', von: -21, text: 'Mua đủ 200 triệu, vì P/E bằng 4 là rẻ nhất rổ', why: 'Con số 4 được tính từ lãi năm ngoái. Khi thị trường định giá lại theo lãi mới, giá giảm 10%, cộng thuế và phí là mất gần 21 triệu.' },
        { id: 'theo-gom', von: -13, text: 'Mua theo người đang gom, khi nào họ ngừng thì bán ra', why: 'Đi cùng chiều với người gom là cách bài 23 có nói tới, nhưng bạn phải thoát ra được ngay. Một giờ sau chuỗi lệnh dừng lại, còn cổ phiếu vừa mua thì hai phiên nữa mới bán được. Tới lúc đó giá đã giảm 6%, cộng thuế và phí là gần 13 triệu.' },
        { id: 'mot-nua', von: -10, text: 'Mua trước 100 triệu, phần còn lại chờ xem thêm', why: 'Mua một nửa thì vẫn là mua khi chưa có lý do. Giá giảm 10%, cộng thuế và phí là mất hơn 10 triệu.' },
      ],
    },
  ],
  khiThang: 'Qua mười một quyết định, bạn vẫn giữ được phần lớn vốn. Ở vòng grid, vòng sáp nhập và vòng market making, chọn đúng vẫn mất 6 hoặc 7 triệu, nhưng đó là mức lỗ bạn đã chấp nhận từ lúc viết luật.',
};
