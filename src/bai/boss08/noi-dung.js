// Id của vòng và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
// Mỗi vòng cũng là một câu ôn, nên "text" phải tự đủ nghĩa khi không có bảng minh họa đi kèm.
// "von" của từng phương án được tính lại trong bai.test.js.
export default {
  ten: 'Một năm quản lý tiền cho quỹ',
  phut: 11,
  moDau: [
    'Một quỹ nhỏ giao tiền cho bạn quản lý trong một năm, kèm theo khoản dự phòng 100 triệu đồng. Mỗi lần bạn chọn kém hơn phương án tốt nhất bao nhiêu thì quỹ trừ bấy nhiêu vào khoản đó.',
    'Cả năm có bảy lần bạn phải quyết định, và gần như lần nào cũng có một con số rất đẹp đập vào mắt bạn trước tiên.',
  ],
  von: { dau: 100, dat: 80, donVi: 'triệu đồng' },
  vong: [
    {
      id: 'x08-hai-thuoc', bai: [43], tom: 'Hai hồ sơ, hai benchmark',
      text: 'Quỹ có 100 triệu đồng để rót cho một trong hai hồ sơ. Hồ sơ X mua rồi giữ cổ phiếu, năm ngoái lãi 26% trong khi [[vnindex|VN-Index]] tăng 34%. Hồ sơ Y chạy chiến lược [[trunglap|market-neutral]] và lãi 8%, năm đó gửi ngân hàng được 4%. Quỹ luôn short [[hopdongtuonglai|hợp đồng tương lai]] để loại hết phần lãi có được nhờ thị trường chung, chỉ giữ phần do thuật toán tự làm ra. Chi phí cho việc này coi như bằng 0. Nếu năm nay cả hai làm tốt đúng như năm ngoái, bạn rót cho hồ sơ nào?',
      options: [
        { id: 'y', right: true, von: 0, text: 'Hồ sơ Y, dù chỉ lãi 8%', why: 'Loại phần nhờ thị trường ra thì X còn 26 − 34 = −8%, còn Y vẫn giữ nguyên 8%. Rót 100 triệu cho Y thì lãi 8 triệu, rót cho X thì lỗ 8 triệu.' },
        { id: 'x', von: -16, text: 'Hồ sơ X, vì 26% cao hơn gấp ba lần 8%', why: 'Năm đó gần như ai giữ cổ phiếu cũng lãi, mà X còn thua cả VN-Index 8 điểm phần trăm. Loại phần thị trường ra thì X lỗ 8 triệu, kém Y 16 triệu.' },
        { id: 'chia', von: -8, text: 'Chia đôi, mỗi hồ sơ 50 triệu cho cân bằng', why: '50 triệu ở X lỗ 4 triệu, 50 triệu ở Y lãi 4 triệu, cộng lại là hòa vốn. So với rót hết cho Y thì hụt 8 triệu.' },
        { id: 'gui', von: -4, text: 'Không rót cho ai, đem gửi ngân hàng lấy 4%', why: 'Cách này an toàn, nhưng benchmark của một thuật toán market-neutral chính là lãi tiền gửi, và Y hơn mức đó 4 điểm phần trăm. Bạn bỏ lỡ 4 triệu.' },
      ],
    },
    {
      id: 'x08-cung-dao-dong', bai: [43], tom: 'Cùng một giới hạn dao động',
      text: 'Quỹ giao thêm 100 triệu đồng, với điều kiện [[dolechchuan|độ dao động]] không quá 16% mỗi năm. Thuật toán P lãi 28% và dao động 25%. Thuật toán Q lãi 13% và dao động 8%. Vay tiền hay gửi tiền thì lãi suất cũng là 3%. Phương án nào vượt mức 16% sẽ bị trả về, và làm lại thì mất một quý. Bạn trình phương án nào?',
      options: [
        { id: 'q-hai', right: true, von: 0, text: 'Q, vay thêm để chạy gấp đôi vốn', why: 'Sharpe ratio của Q là (13 − 3) ÷ 8 = 1,25, còn của P là (28 − 3) ÷ 25 = 1. Cho Q chạy gấp đôi thì dao động vừa đúng 16% và lãi 13 × 2 − 3 = 23%.' },
        { id: 'p-bot', von: -4, text: 'P, nhưng chỉ dùng 64% vốn và đem phần còn lại đi gửi', why: 'Dao động là 64% × 25 = 16%, đúng mức tối đa. Lãi là 3 + 64% × (28 − 3) = 19%, kém 4 triệu so với cho Q chạy gấp đôi, vì Sharpe ratio của P thấp hơn.' },
        { id: 'q-mot', von: -10, text: 'Q, không vay đồng nào cho an toàn', why: 'Dao động mới có 8%, bằng một nửa mức quỹ cho phép. Lãi 13% cũng ổn, nhưng cùng thuật toán đó mà dùng hết mức cho phép thì được 23%.' },
        { id: 'p-het', von: -5, text: 'P với toàn bộ vốn, vì lãi 28% là cao nhất', why: 'Dao động 25% vượt mức cho phép nên phương án bị trả về. Trong quý phải làm lại, tiền chỉ nằm chờ với lãi suất 3% thay vì chạy ở mức 23%. Bạn hụt 20% ÷ 4, tức là 5 triệu.' },
      ],
    },
    {
      id: 'x08-hai-tram-ho-so', bai: [43], tom: 'Chọn một người trong 200 hồ sơ',
      text: 'Có 200 người gửi hồ sơ cho quỹ. Z đứng đầu bảng vì thắng 5 trên 6 lệnh. W thắng 1.100 trên 2.000 lệnh. Với cả hai người, lệnh thắng lãi 1 triệu và lệnh thua lỗ 1 triệu. Quỹ chỉ còn vốn cho đúng 100 lệnh nữa. Bạn giao cho ai?',
      options: [
        { id: 'w', right: true, von: 0, text: 'W, dù chỉ thắng 55% số lệnh', why: 'Nếu một triệu người cùng vào 2.000 lệnh bằng cách tung đồng xu, chỉ khoảng 4 người thắng được từ 1.100 lệnh trở lên. Trong 200 hồ sơ thì gần như không thể có một W nhờ may. Với win rate 55%, 100 lệnh có kỳ vọng lãi 10 triệu.' },
        { id: 'z', von: -10, text: 'Z, vì thắng tới 83% số lệnh', why: 'Cứ 100 người vào 6 lệnh bằng cách tung đồng xu thì có khoảng 11 người thắng từ 5 lệnh trở lên. Trong 200 hồ sơ, chừng 22 người có thể đạt như Z mà chẳng cần biết gì. Nếu coi Z như người tung đồng xu thì 100 lệnh có kỳ vọng bằng 0.' },
        { id: 'nua', von: -5, text: 'Mỗi người 50 lệnh để xem ai giỏi hơn', why: '50 lệnh giao cho Z có kỳ vọng hòa vốn, nên bạn bỏ lỡ 5 triệu đáng lẽ kiếm được nếu giao cho W. Mà 50 lệnh cũng chưa đủ để phân biệt giỏi với may.' },
        { id: 'cho', von: -9, text: 'Chưa giao cho ai, chờ Z cũng có đủ 2.000 lệnh', why: 'Với W thì 2.000 lệnh đã đủ để kết luận. Chờ Z là bỏ gần hết khoản lãi kỳ vọng 10 triệu của năm nay, chỉ nhận về chừng 1 triệu tiền gửi.' },
      ],
    },
    {
      id: 'x08-tim-sut', bai: [44], tom: 'Dựa vào max drawdown để chia vốn',
      text: 'Số dư cuối tháng của một thuật toán trong tám tháng lần lượt là 200, 260, 221, 234, 208, 300, 252 và 290 triệu đồng, không nạp hay rút lần nào. Quỹ đặt điều kiện: nếu [[mdd|max drawdown]] trong quá khứ lặp lại thì chỉ được mất tối đa 20 triệu, mất quá bao nhiêu sẽ trừ bấy nhiêu vào khoản dự phòng. Cứ 100 triệu rót vào thì kỳ vọng lãi 10 triệu. Bạn rót bao nhiêu?',
      options: [
        { id: 'tram', right: true, von: 0, text: '100 triệu', why: 'Drawdown lớn nhất là lần đi từ 260 xuống 208, tức 20%. Giữa chừng số dư có lên lại 234, nhưng chưa vượt 260 nên vẫn tính là một lần. Lấy 20 ÷ 20% thì ra 100 triệu.' },
        { id: 'tram-hai-lam', von: -5, text: '125 triệu', why: 'Con số này tính theo lần đi từ 300 xuống 252, tức 16%. Lần đó mất 48 triệu, gần bằng 52 triệu của lần kia, nhưng drawdown tính theo phần trăm nên nó chưa phải lần lớn nhất. Gặp lại mức 20% thì bạn mất 25 triệu, quá 5 triệu.' },
        { id: 'tram-sau', von: -12, text: '160 triệu, vì tài khoản đang lãi 45%', why: 'Con số 45% chỉ so tháng cuối với tháng đầu, không cho biết ở giữa đã có lúc sụt bao nhiêu. Gặp lại drawdown 20% trên 160 triệu thì bạn mất 32 triệu, quá 12 triệu.' },
        { id: 'sau', von: -4, text: '60 triệu', why: 'Con số này tính mức giảm từ 300 về 200, tức một phần ba. Nhưng mốc 200 có trước mốc 300, nên tài khoản chưa bao giờ sụt như vậy. Bạn rót thiếu 40 triệu và bỏ lỡ 4 triệu tiền lãi.' },
      ],
    },
    {
      id: 'x08-hen-ve-dinh', bai: [44], tom: 'Hẹn ngày tài khoản về lại đỉnh cũ',
      text: 'Tài khoản của một khách hàng sụt từ 160 triệu xuống 120 triệu, tức mất 25%. Bạn phải hẹn với khách bao lâu nữa tài khoản về lại 160 triệu. Trễ hẹn mỗi quý thì phải đền 6 triệu, còn hẹn dư mỗi quý thì khách bớt 2 triệu tiền phí. Thuật toán lãi đều 8% mỗi quý và lãi được nhập vào vốn. Bạn hẹn mấy quý?',
      options: [
        { id: 'bon', right: true, von: 0, text: '4 quý', why: 'Muốn từ 120 lên lại 160 triệu thì phải lãi 33,3%, vì vốn còn lại ít hơn lúc đầu. Lãi 8% mỗi quý cộng dồn thì ba quý mới được 26%, bốn quý được 36%, nên phải cần tới bốn quý.' },
        { id: 'ba', von: -6, text: '3 quý, vì mất 25% thì chỉ cần lãi lại 25%', why: 'Lãi 25% trên 120 triệu thì mới lên được 150 triệu. Mất 25% thì phải lãi 33,3% mới về lại chỗ cũ, nên bạn trễ hẹn một quý.' },
        { id: 'hai', von: -12, text: '2 quý, vì sau khi sụt thuật toán hay hồi lại rất mạnh', why: 'Hai quý lãi 8% chỉ đưa 120 lên 140 triệu. Không có gì trong số liệu cho thấy thuật toán sẽ chạy nhanh hơn chỉ vì nó vừa lỗ. Bạn trễ hẹn hai quý.' },
        { id: 'bay', von: -6, text: '7 quý cho thật chắc', why: 'Hẹn vậy thì không sợ trễ, nhưng dư ba quý nên bạn mất 6 triệu tiền phí. Mức 33,3% tính ra được ngay từ đầu, nên không cần để dư nhiều đến thế.' },
      ],
    },
    {
      id: 'x08-tran-sut', bai: [44, 45], tom: 'Kelly bảo 3 lần, quỹ chỉ cho sụt 30%',
      text: 'Khi không vay, một thuật toán lãi 6 triệu mỗi năm và max drawdown lúc [[kiemthu|backtest]] là 10%. Chạy với [[donbay|leverage]] thì cả hai con số cùng nhân lên. [[kelly|Kelly criterion]] cho ra mức 3 lần. Quỹ quy định: tài khoản sụt quá 30% thì quỹ thu hồi vốn, coi như bạn mất 30 triệu. Theo kinh nghiệm của quỹ, cứ ba năm lại có một năm drawdown thật lớn gấp rưỡi lúc backtest. Bạn chọn leverage mấy lần?',
      options: [
        { id: 'hai', right: true, von: 0, text: '2 lần', why: 'Vào năm xấu, drawdown là 10% × 1,5 × 2 = 30%, vừa chạm giới hạn chứ chưa vượt. Nhờ vậy năm nào bạn cũng được chạy tiếp, và kỳ vọng lãi 12 triệu mỗi năm.' },
        { id: 'ba', von: -10, text: '3 lần, đúng như Kelly', why: 'Vào năm xấu, tài khoản sụt 45% và bạn bị thu hồi vốn. Kỳ vọng là hai phần ba của 18 triệu trừ đi một phần ba của 30 triệu, chỉ còn 2 triệu. Kelly tìm mức làm vốn tăng nhanh nhất, nó không biết quỹ có giới hạn drawdown.' },
        { id: 'mot', von: -6, text: '1 lần, khỏi phải vay', why: 'Cách này không bao giờ tới gần mức 30%, nhưng kỳ vọng chỉ lãi 6 triệu. Bạn còn tăng được lên 2 lần mà năm xấu vẫn chưa vượt giới hạn.' },
        { id: 'hai-ruoi', von: -12, text: '2,5 lần, nằm giữa mức 2 và mức 3', why: 'Vào năm xấu, tài khoản sụt 37,5%, vẫn quá 30% nên bạn vẫn bị thu hồi vốn. Hậu quả y như khi chạy 3 lần, mà những năm tốt lại lãi ít hơn, nên kỳ vọng về đúng 0.' },
      ],
    },
    {
      id: 'x08-nam-tram-lenh', bai: [45], tom: 'Chọn leverage cho 500 lệnh',
      text: 'Lần này quỹ đưa 20 triệu đồng và chấp nhận mọi rủi ro, tài khoản sụt bao nhiêu cũng được, miễn là vốn tăng nhanh nhất sau 500 lệnh. Thuật toán thắng 52% số lệnh, lệnh thắng lãi 2% và lệnh thua lỗ 2%. Giả sử các con số này chắc chắn đúng. Bạn chạy [[donbay|leverage]] mấy lần?',
      options: [
        { id: 'hai', right: true, von: 0, text: '2 lần', why: 'Công thức Kelly cho ra 52% ÷ 2% − 48% ÷ 2% = 2. Sau 500 lệnh, kết quả điển hình (trung vị) là lãi khoảng 10 triệu, cao nhất trong mọi mức leverage.' },
        { id: 'mot', von: -3, text: '1 lần, không vay đồng nào', why: 'Kết quả điển hình vẫn lãi khoảng 7 triệu, kém mức tốt nhất 3 triệu. Vốn tăng chậm hơn nhưng cũng êm hơn, nên trong các lựa chọn sai thì đây là lựa chọn mất ít nhất.' },
        { id: 'bon', von: -10, text: '4 lần, vì đã có lợi thế thì nên đẩy lên thật mạnh', why: 'Chạy gấp đôi mức Kelly thì vốn gần như không tăng nữa. Kết quả điển hình là sau 500 lệnh lên xuống dữ dội, tài khoản lại về đúng 20 triệu ban đầu.' },
        { id: 'nam', von: -18, text: '5 lần, để mỗi lệnh thắng lãi được nhiều nhất', why: 'Lệnh thua cũng lỗ nhiều nhất, nên gộp cả thắng lẫn thua thì vốn cứ hao dần. Kết quả điển hình là mất khoảng 8 triệu, dù thuật toán có lợi thế thật.' },
      ],
    },
  ],
  khiThang: 'Khoản dự phòng của quỹ vẫn còn đủ. Qua bảy vòng, con số lãi nổi bật nhất gần như không giúp bạn chọn đúng, còn benchmark, drawdown và số lệnh thì có.',
};
