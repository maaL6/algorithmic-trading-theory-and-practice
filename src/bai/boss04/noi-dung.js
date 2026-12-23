// Id của vòng và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
// Mỗi vòng cũng là một câu ôn, nên "text" phải tự đủ nghĩa khi không có bảng minh họa đi kèm.
export default {
  ten: 'Tuần duyệt vốn',
  phut: 10,
  moDau: [
    'Tuần này bạn là người duyệt vốn của desk, trong tay có 100 triệu đồng. Ngày nào cũng có người mang tới một báo cáo [[kiemthu|backtest]] rất đẹp và xin tiền để chạy thật.',
    'Phần lớn các báo cáo này có một lỗi khiến lãi trông đẹp hơn thực tế. Duyệt nhầm là bạn mất tiền thật.',
  ],
  von: { dau: 100, dat: 80, donVi: 'triệu đồng' },
  vong: [
    {
      id: 'x04-ba-ho-so', bai: [31], tom: 'Ba người cùng xin vốn',
      text: 'Ba người cùng xin vốn cho thuật toán của mình. An lãi 61% khi chạy [[trongmau|in-sample]] với bộ tốt nhất trong 800 bộ [[thamso|tham số]], và chưa chạy out-of-sample lần nào. Bình lãi 19%, chọn từ 4 bộ, chạy out-of-sample đúng một lần và được 16%. Cúc lãi 48%, chọn từ 300 bộ, đã chạy out-of-sample 25 lần và lần đẹp nhất được 45%. Bạn cho ai đi tiếp?',
      options: [
        { id: 'binh', right: true, von: 0, text: 'Bình, dù con số thấp nhất', why: 'Bình thử ít bộ nên con số ít bị thổi phồng, và phần out-of-sample cũng mới dùng một lần. Từ 19% xuống 16% là mức giảm bình thường. Trong cả ba hồ sơ, 16% là con số duy nhất chưa bị chọn lọc cho đẹp.' },
        { id: 'cuc', von: -12, text: 'Cúc, vì out-of-sample cũng lãi tới 45%', why: 'Chạy 25 lần rồi khoe lần đẹp nhất thì phần out-of-sample cũng chẳng khác gì phần đã dùng để tối ưu. Thuật toán không có lợi thế thì vẫn phải trả phí: mỗi phiên một round trip, tốn khoảng 100.000 đồng, 120 phiên là 12 triệu.' },
        { id: 'an', von: -12, text: 'An, vì 61% dư sức bù mọi hao hụt', why: 'Bộ đứng đầu trong 800 bộ gần như lúc nào cũng đẹp, kể cả khi cả 800 bộ chỉ như tung đồng xu. Nửa năm sau, tài khoản mất 12 triệu tiền phí và slippage, còn khoản lãi 61% thì chẳng thấy đâu.' },
        { id: 'thu-them', von: -5, text: 'Chi 5 triệu thuê máy để Bình thử thêm 800 bộ', why: 'Thử càng nhiều bộ thì con số in-sample càng đẹp nhờ may. Bạn vừa tốn 5 triệu để biến hồ sơ đáng tin nhất thành một hồ sơ giống của An.' },
      ],
    },
    {
      id: 'x04-nhat-ky-dep', bai: [32], tom: 'Log lệnh đẹp bất thường',
      text: 'Một thuật toán giao dịch hợp đồng [[vn30|VN30]] theo từng phút báo lãi 1,3 điểm mỗi [[vonggiaodich|round trip]], sau khi đã trừ 1,04 điểm chi phí. Đọc log lệnh, bạn thấy lần nào nó cũng mua đúng giá thấp nhất của phút có tín hiệu và bán đúng giá cao nhất của phút thoát lệnh. Người viết xin chạy 3 hợp đồng. Bạn làm gì?',
      options: [
        { id: 'chay-lai', right: true, von: 0, text: 'Bắt chạy lại, khớp ở giá mở cửa của phút kế tiếp', why: 'Phải hết một phút mới biết giá thấp nhất của phút đó, nên thuật toán đang dùng thông tin mà lúc mua chưa ai có. Nếu khớp ở phút kế tiếp, năm round trip trong nhật ký chỉ lãi trung bình 0,54 điểm, trừ 1,04 điểm chi phí là lỗ 0,5 điểm.' },
        { id: 'duyet-3', von: -9, text: 'Duyệt, vì đã trừ đủ chi phí mà vẫn lãi', why: 'Thuật toán chỉ lãi nhờ biết trước đáy và đỉnh. Ngoài đời, mỗi round trip lỗ khoảng 0,5 điểm, nên sau 60 round trip với 3 hợp đồng, bạn mất 9 triệu đồng.' },
        { id: 'tru-them', von: -9, text: 'Trừ thêm 0,5 điểm mỗi round trip cho chắc rồi duyệt', why: 'Trừ thêm rồi thì báo cáo vẫn lãi 0,8 điểm nên bạn vẫn duyệt, và vẫn mất 9 triệu sau 60 round trip. Phần ăn gian là 1,8 điểm mỗi round trip, lớn hơn nhiều so với khoản bạn trừ thêm.' },
        { id: 'duyet-1', von: -3, text: 'Duyệt 1 hợp đồng để xem thực tế ra sao', why: 'Bạn mất 3 triệu sau 60 round trip chỉ để biết một điều đã nằm sẵn trong log lệnh. Chạy lại backtest thì không tốn đồng nào.' },
      ],
    },
    {
      id: 'x04-hai-bang-phi', bai: [32], tom: 'Hai bảng phí tính theo hai kiểu',
      text: 'Một hợp đồng trị giá 140 triệu đồng, tiền [[kyquy|margin]] là 17%. Công ty chứng khoán X báo phí cho một round trip bằng 0,03% giá trị hợp đồng. Công ty Y báo 0,15% tiền margin. Bạn làm 500 round trip một năm và dịch vụ hai bên như nhau. Bạn mở tài khoản ở đâu?',
      options: [
        { id: 'y', right: true, von: 0, text: 'Y, vì quy ra tiền thì rẻ hơn', why: 'X thu 0,03% của 140 triệu, tức 42.000 đồng mỗi round trip. Y thu 0,15% của 23,8 triệu, tức 35.700 đồng. Hai tỷ lệ này tính trên hai số tiền khác nhau nên không so trực tiếp được.' },
        { id: 'x', von: -3, text: 'X, vì 0,03% nhỏ hơn 0,15% tới năm lần', why: 'Một bên tính trên giá trị hợp đồng, một bên tính trên margin, nên phải quy ra tiền rồi mới so. Mỗi round trip ở X đắt hơn 6.300 đồng, làm 500 lần là 3,15 triệu đồng.' },
        { id: 'x-bot', von: -2, text: 'X, sau khi xin giảm phí xuống còn 0,028%', why: 'Giảm rồi thì vẫn là 39.200 đồng mỗi round trip, đắt hơn Y 3.500 đồng. Sau 500 round trip, bạn trả thừa 1,75 triệu.' },
      ],
    },
    {
      id: 'x04-khop-hut', bai: [33], tom: 'Ngoài đời khớp ít hơn báo cáo',
      text: 'Thuật toán đặt [[lenhlo|limit order]] để mua một cổ phiếu ít người giao dịch, mỗi lệnh 10 triệu đồng. Trong backtest, 66% số lệnh khớp và mỗi lệnh khớp lãi 0,3%. Chạy bằng tài khoản nhỏ thì đặt 100 lệnh chỉ khớp 51, mỗi lệnh khớp lỗ 0,1%. Những lệnh không khớp đều là lúc giá chạm mức đặt mua rồi bật lên. Bạn làm gì?',
      options: [
        { id: 'sua-luat', right: true, von: 0, text: 'Sửa luật khớp lệnh trong backtest, rồi chạy lại từ đầu', why: 'Backtest đang ghi “đã mua” ngay khi giá chạm mức đặt, trong khi trước bạn còn cả một hàng lệnh đang chờ. Những lệnh bạn không mua được lại chính là những lệnh giá bật lên, nên báo cáo có lãi 0,3% là nhờ chúng.' },
        { id: 'nhan-ty-le', von: -10, text: 'Nhân lãi dự kiến với 51/66 rồi duyệt', why: 'Nhân như vậy là coi những lệnh không khớp cũng giống các lệnh khác. Thật ra đó là nhóm lãi nhất, và khi thiếu chúng thì phần còn lại lỗ 0,1% mỗi lệnh. Sau 1.000 lệnh khớp, bạn mất 10 triệu.' },
        { id: 'qua-it', von: -10, text: 'Duyệt, vì 100 lệnh còn quá ít để kết luận', why: 'Nếu fill rate thật là 66% thì cứ 100 lệnh thường có từ 57 tới 75 lệnh khớp, mà 51 thì nằm hẳn ngoài khoảng đó. Nếu duyệt thì sau 1.000 lệnh khớp, mỗi lệnh 10 triệu đồng và lỗ trung bình 0,1%, bạn mất 10 triệu.' },
        { id: 'them-400', von: -2, text: 'Đặt thêm 400 lệnh bằng tiền thật cho chắc', why: 'Bằng chứng đã đủ và nguyên nhân cũng đã rõ. Đặt thêm 400 lệnh thì khoảng 204 lệnh khớp, mỗi lệnh lỗ 10.000 đồng, tức là mất thêm 2 triệu để nhận lại đúng câu trả lời cũ.' },
      ],
    },
    {
      id: 'x04-lenh-vang', bai: [27, 32], tom: 'Một lệnh gánh cả báo cáo',
      text: 'Một thuật toán cổ phiếu báo lãi 35 triệu đồng sau 210 lệnh, mỗi lệnh khoảng 5 triệu. Riêng một lệnh đã lãi 44,2 triệu: mua ở giá 2.460 đồng, ba phiên sau bán ở giá 24.550 đồng. Các phiên quanh đó, giá đều gần 24.500 đồng. Bạn làm gì?',
      options: [
        { id: 'sua-du-lieu', right: true, von: 0, text: 'Sửa giá sai, rà lại cả bộ dữ liệu rồi chạy lại', why: 'Giá 2.460 gần như chắc chắn là 24.600 bị rơi mất một chữ số, vì giá cổ phiếu không thể giảm còn một phần mười chỉ trong một phiên. Bỏ lệnh này ra thì 209 lệnh còn lại lỗ 9,2 triệu. Đã có một giá sai thì phải tìm xem còn giá nào sai nữa không.' },
        { id: 'duyet', von: -9, text: 'Duyệt, vì thuật toán biết bắt đúng đáy', why: 'Cái đáy đó không có thật. 209 lệnh còn lại cộng vào thì lỗ 9,2 triệu, và khi chạy thật bạn chỉ nhận được phần này.' },
        { id: 'bo-lenh', von: -4, text: 'Xóa riêng lệnh đó khỏi báo cáo, giữ phần còn lại', why: 'Giá sai vẫn còn nằm trong dữ liệu. Mọi đường trung bình tính qua phiên đó đều bị lệch, nên các tín hiệu sau đó cũng sai theo. Bạn tốn thêm 4 triệu vì phải làm lại backtest lần nữa.' },
        { id: 'mua-goi', von: -6, text: 'Mua gói dữ liệu 6 triệu đồng để khỏi phải kiểm tra', why: 'Dữ liệu trả tiền cũng có lúc sai, mà không kiểm tra thì bạn không biết. Chỉ cần một dòng code tìm những phiên giá đổi quá biên độ của sàn là bắt được lỗi này, không phải tốn 6 triệu.' },
      ],
    },
    {
      id: 'x04-mot-giay', bai: [30, 32], tom: 'Cơ hội chỉ tồn tại một giây',
      text: 'Một thuật toán [[chenhlechgia|arbitrage]] săn những khoảng chênh giá thường chỉ tồn tại 1 giây. Giá tới máy bạn trễ 2 giây, còn gửi lệnh đi mất thêm 0,3 giây. Backtest cho lệnh khớp ngay ở giá vừa thấy và báo lãi 30% một năm. Bạn làm gì?',
      options: [
        { id: 'them-tre', right: true, von: 0, text: 'Chưa duyệt, chạy lại với latency 2,3 giây', why: 'Lúc máy bạn thấy khoảng chênh thì nó đã biến mất được khoảng một giây. Backtest phải khớp ở giá của 2,3 giây sau. Kết quả nhiều khả năng sẽ xấu, nhưng bạn biết được điều đó khi chưa mất đồng nào.' },
        { id: 'may-nhanh', von: -12, text: 'Duyệt 1 hợp đồng, thêm 8 triệu thuê máy gửi lệnh nhanh gấp đôi', why: 'Máy mới chỉ bớt được 0,15 giây, còn 2 giây chờ giá thì vẫn nguyên. Bạn mất 8 triệu tiền máy, rồi thêm 100 lần vào trễ phải thoát ra, mỗi lần khoảng 40.000 đồng tiền phí, là 4 triệu nữa.' },
        { id: 'tru-truot', von: -8, text: 'Trừ thêm 0,1 điểm slippage rồi duyệt 2 hợp đồng', why: 'Slippage là khi bạn vẫn khớp được, chỉ là ở giá xấu hơn một chút. Ở đây khoảng chênh đã biến mất trước khi lệnh tới nơi. Bạn vào trễ rồi phải thoát ra 100 lần, mỗi lần 2 hợp đồng, mỗi hợp đồng 40.000 đồng tiền phí, là mất 8 triệu.' },
        { id: 'thu-1', von: -4, text: 'Duyệt 1 hợp đồng, thấy sai thì dừng', why: 'Bạn đã biết 2,3 giây dài hơn 1 giây rồi, đâu cần bỏ tiền thật ra để kiểm tra lại. Vào trễ rồi thoát ra 100 lần tốn 4 triệu tiền phí.' },
      ],
    },
    {
      id: 'x04-qua-het', bai: [31, 33], tom: 'Hồ sơ đã qua mọi câu hỏi',
      text: 'Cuối tuần chỉ còn lại một thuật toán. Nó lãi 16% khi chạy out-of-sample, và phần dữ liệu này mới dùng đúng một lần. Phí và [[truotgia|slippage]] ước tính đã trừ, luật khớp lệnh đủ chặt, dữ liệu sạch. Vốn đủ cho 3 hợp đồng. Bước tiếp theo là gì?',
      options: [
        { id: 'tren-giay', right: true, von: -1, text: 'Cho đúng đoạn code đó chạy paper trading vài tuần', why: 'Mọi con số tới giờ đều lấy từ quá khứ, và slippage vẫn chỉ là ước tính. Paper trading dùng giá đang diễn ra nên cho bạn thấy sai lệch trước khi bỏ tiền thật (tr. 109). Làm vậy thì chậm vài tuần và tốn chừng 1 triệu tiền máy.' },
        { id: 'rot-het', von: -13, text: 'Cho chạy đủ 3 hợp đồng, vì out-of-sample đã đạt', why: 'Slippage thật có thể gấp đôi mức 0,7 điểm bạn ước tính. Nếu vậy, 60 round trip với 3 hợp đồng sẽ mất thêm khoảng 13 triệu, mà mất tiền rồi bạn mới biết.' },
        { id: 'chinh-20', von: -14, text: 'Tối ưu thêm cho out-of-sample lên 20% rồi cho chạy thật', why: 'Vừa tối ưu theo phần out-of-sample là bạn mất luôn phần đó, và không còn dữ liệu sạch nào để kiểm tra con số 20%. Nếu chỗ vừa sửa chỉ học thuộc noise thì 45 round trip, 3 hợp đồng, mỗi lần 1,04 điểm chi phí, là mất 14 triệu.' },
        { id: 'mo-lai', von: -3, text: 'Chạy lại phần out-of-sample lần nữa cho chắc', why: 'Cùng code, cùng dữ liệu thì vẫn ra đúng 16% như cũ. Bạn tốn 3 triệu tiền máy và tiền công mà không biết thêm gì, trong khi thứ chưa đo được là giá khớp ngoài đời.' },
      ],
    },
  ],
  khiThang: 'Bạn giữ được vốn vì chịu đọc log lệnh, quy phí ra tiền và hỏi xem mỗi con số được chọn ra từ bao nhiêu lần thử. Thuật toán còn lại vẫn phải qua [[trengiay|paper trading]] rồi mới được nhận tiền.',
  khiThua: 'Với bất kỳ báo cáo nào, bạn hãy làm ba việc trước khi rót vốn: đọc log lệnh, quy phí ra tiền, và hỏi con số lãi đó được chọn ra từ bao nhiêu lần thử.',
};
