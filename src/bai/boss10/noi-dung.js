// Id của vòng và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
// Mỗi vòng cũng là một câu ôn, nên "text" phải tự đủ nghĩa khi không có bảng minh họa đi kèm.
// "von" của từng phương án được tính lại trong bai.test.js.
export default {
  ten: 'Hộp thư tuần cuối năm',
  phut: 10,
  moDau: [
    'Tuần cuối năm, hộp thư của desk có bảy việc đang chờ bạn trả lời. Có người chào bán dịch vụ, có người xin chạy thuật toán, có người hỏi thuật toán còn tốt không, và việc nào nghe cũng có lý.',
    'Desk để riêng 150 triệu đồng cho những quyết định sai của tuần này. Nếu bạn bỏ lỡ một khoản lãi đáng lẽ có thì khoản đó cũng bị trừ vào đây.',
  ],
  von: { dau: 150, dat: 110, donVi: 'triệu đồng' },
  vong: [
    {
      id: 'x10-dao-chieu', bai: [49, 50], tom: 'Chạy ngược một thuật toán lỗ đều',
      text: 'Một thuật toán giao dịch [[hopdongtuonglai|hợp đồng tương lai]] VN30 lỗ rất đều. Qua 600 [[vonggiaodich|round trip]], trung bình mỗi round trip lỗ 1 điểm, trong đó phí, thuế và [[truotgia|slippage]] đã chiếm 0,95 điểm. Một đồng nghiệp xin quý tới cho nó chạy ngược: thuật toán báo mua thì bán, báo bán thì mua, mỗi lần một hợp đồng, tổng cộng 200 round trip. Bạn trả lời sao? (Một điểm là 100.000 đồng.)',
      options: [
        { id: 'khong', right: true, von: 0, text: 'Không cho, vì bỏ chi phí ra thì nó gần như hòa vốn', why: 'Khi chưa tính chi phí, nó chỉ lỗ 0,05 điểm mỗi round trip, tức là gần như không đoán được gì về giá. Chạy ngược lại thì được 0,05 điểm, nhưng bạn vẫn phải trả đủ 0,95 điểm chi phí nên còn lỗ 0,9 điểm.' },
        { id: 'dao', von: -18, text: 'Đồng ý, vì đã lỗ đều thì làm ngược lại phải lãi đều', why: 'Điều này chỉ đúng khi thuật toán lỗ vì đoán sai chiều. Ở đây nó lỗ vì chi phí, mà chiều nào thì cũng phải trả chi phí như nhau: 200 × 0,9 điểm là 18 triệu đồng.' },
        { id: 'nua', von: -9, text: 'Cho chạy thử 100 round trip, có lãi thì chạy tiếp', why: 'Kết quả của 600 round trip trước đã trả lời rồi. Chạy thêm 100 round trip nữa thì bạn mất trung bình 9 triệu đồng, chỉ để nhận lại đúng câu trả lời đó.' },
        { id: 'tang', von: -27, text: 'Đồng ý, và cho chạy hẳn 300 round trip để đủ mẫu', why: 'Khi thuật toán không có lợi thế, mỗi round trip thêm vào chỉ là một lần trả thêm chi phí. Chạy 300 round trip thì mất khoảng 27 triệu đồng.' },
      ],
    },
    {
      id: 'x10-nam-tin', bai: [49, 52], tom: 'Năm tin đúng liên tiếp từ một số lạ',
      text: 'Năm buổi sáng liền, trước giờ mở cửa, một số lạ nhắn cho bạn biết hôm nay thị trường sẽ lên hay xuống. Cả năm lần đều đúng. Sáng nay họ đề nghị bạn trả 15 triệu đồng để nhận tin tiếp trong cả quý tới. Bạn làm gì?',
      options: [
        { id: 'bao-nhieu', right: true, von: 0, text: 'Không trả, vì chưa biết họ đã nhắn cho bao nhiêu người', why: 'Giả sử họ nhắn cho 3.200 người, một nửa nhận tin “lên”, một nửa nhận tin “xuống”, rồi hôm sau chỉ nhắn tiếp cho nửa vừa nhận tin đúng. Sau năm buổi sáng vẫn còn 100 người thấy tin nào cũng đúng, và bạn có thể là một trong số đó.' },
        { id: 'tra', von: -15, text: 'Trả, vì tin tới trước giờ mở cửa thì không làm giả được', why: 'Tin tới trước giờ mở cửa chỉ loại được trò đợi giá chạy xong rồi mới đăng. Nó không loại được trò gửi hai tin trái ngược nhau cho hai nửa danh sách.' },
        { id: 'them-hai', von: -4, text: 'Đợi thêm hai tin nữa, nếu cả hai đều đúng thì trả', why: 'Đoán bừa mà đúng thêm hai lần thì xác suất vẫn là một phần tư, nên trung bình bạn mất gần 4 triệu. Mà ai còn nhận được tin tới lúc đó thì lại càng dễ tin hơn.' },
        { id: 'theo', von: -6, text: 'Không trả, nhưng họ còn nhắn thì cứ giao dịch một hợp đồng theo tin', why: 'Năm tin đầu đúng là nhờ cách họ chọn người nhận, còn tin tiếp theo thì đúng hay sai như tung đồng xu. Cả quý có 60 phiên, mỗi phiên tốn 0,95 điểm chi phí, nên bạn mất khoảng 6 triệu.' },
      ],
    },
    {
      id: 'x10-cai-dat', bai: [53], tom: 'Phần mềm có sẵn báo lãi 1,1 điểm',
      text: 'Đồng nghiệp của bạn thử một luật giao dịch hợp đồng tương lai VN30 trên phần mềm có sẵn. Kết quả là 120 [[vonggiaodich|round trip]], lãi trung bình 1,1 điểm mỗi round trip. Nhưng phần cài đặt ghi phí bằng 0, [[truotgia|slippage]] bằng 0, và khớp đúng ở giá của cây [[nen|nến]] vừa báo tín hiệu. Khi chạy thật, mỗi round trip của desk tốn 0,95 điểm chi phí, và vào lệnh trễ một cây nến thì mất thêm 0,3 điểm. Anh ấy muốn quý tới chạy 120 round trip, mỗi lần 10 hợp đồng. Bạn nói gì? (Một điểm là 100.000 đồng.)',
      options: [
        { id: 'cai-lai', right: true, von: 0, text: 'Sửa phí và giá khớp cho giống lúc chạy thật, rồi thử lại', why: '1,1 − 0,95 − 0,3 = −0,15 điểm mỗi round trip. Phần mềm không tính sai, nó chỉ tính theo những con số mặc định mà chưa ai sửa lại.' },
        { id: 'chay', von: -18, text: 'Cho chạy luôn, vì phần mềm này có hàng nghìn người dùng', why: 'Hàng nghìn người cùng dùng một cài đặt mặc định thì phí trong đó vẫn bằng 0. Khi chạy thật, 120 × 10 × 0,15 điểm là lỗ 18 triệu đồng.' },
        { id: 'tru-phi', von: -18, text: 'Cho chạy, vì trừ 0,95 điểm chi phí thì vẫn lãi 0,15 điểm', why: 'Bạn đã nhớ trừ chi phí nhưng còn sót giá khớp. Nến đóng xong thì mới có tín hiệu, nên không ai mua được ở đúng giá đó. Trừ thêm 0,3 điểm nữa là lãi thành lỗ.' },
        { id: 'nua', von: -9, text: 'Cho chạy, nhưng giảm một nửa còn 5 hợp đồng cho chắc', why: 'Giảm một nửa khối lượng thì khoản lỗ cũng giảm một nửa, còn 9 triệu đồng. Mà bạn chỉ cần nửa ngày sửa lại cài đặt là đã biết luật này không có lãi.' },
      ],
    },
    {
      id: 'x10-suat-cuoi', bai: [54], tom: 'Ba khách, chỉ nhận được một',
      text: 'Quý tới desk chỉ còn đủ thời gian viết thuật toán cho một khách, và thu công bằng 10% số tiền khách được lợi. Khách A phải mua 40 tỷ đồng cổ phiếu trong quý: đặt lệnh bằng tay thì thường mua đắt hơn 0,9%, còn để thuật toán [[chelenh|chia nhỏ lệnh]] thì chỉ đắt hơn 0,5%. Khách B có luật rõ ràng, mỗi quý 60 lệnh, và thuật toán giúp mỗi lệnh lãi thêm 1 triệu đồng. Khách C năm nay lãi 70% nhờ 9 lệnh, nhưng chưa viết ra được luật của mình. Bạn nhận ai?',
      options: [
        { id: 'a', right: true, von: 0, text: 'Khách A, dù họ không biết giá sẽ lên hay xuống', why: 'Khách A tiết kiệm được 40 tỷ × 0,4%, tức 160 triệu đồng, nên nhận họ thì desk thu 16 triệu tiền công. Người phải mua bán khối lượng lớn được lợi từ thuật toán mà không cần đoán giá.' },
        { id: 'b', von: -10, text: 'Khách B, vì có luật rõ ràng thì viết code dễ nhất', why: 'B cũng là khách tốt: họ lãi thêm 60 triệu và desk thu 6 triệu. Nhưng bạn chỉ nhận được một khách, mà A mang về 16 triệu.' },
        { id: 'c', von: -16, text: 'Khách C, vì năm nay họ lãi tới 70%', why: 'Mới có 9 lệnh thì chưa biết là họ giỏi hay gặp may, mà chưa có luật thì cũng chẳng có gì để viết. Hết quý, desk không thu được đồng nào.' },
        { id: 'chia', von: -13, text: 'Nhận cả B và C, mỗi người một nửa thời gian', why: 'Nửa thời gian cho B thu được khoảng 3 triệu tiền công, còn nửa cho C thì không ra gì. Chia đôi nghe công bằng, nhưng bạn đã từ chối đúng khách cần thuật toán nhất.' },
      ],
    },
    {
      id: 'x10-quy-song', bai: [55], tom: 'Để sẵn bao nhiêu tiền sinh hoạt?',
      text: 'Minh, một người bạn cũ, vừa nghỉ việc để sống bằng desk của mình. Năm ngoái desk của Minh lãi trung bình 40 triệu đồng mỗi tháng, nhưng có ba tháng liền là −40, +10 và −30 triệu. Mỗi tháng Minh rút 30 triệu để sinh hoạt và không muốn đụng vào vốn giao dịch. Nếu Minh thiếu tiền, bạn sẽ đi vay gấp giúp và chịu chi phí bằng 10% số tiền vay. Muốn qua được ba tháng như vậy thì Minh cần để sẵn bao nhiêu tiền mặt?',
      options: [
        { id: 'du', right: true, von: 0, text: '150 triệu', why: 'Trong ba tháng đó desk lỗ ròng 60 triệu, cộng với 90 triệu tiền sinh hoạt là 150 triệu. Khoản này phải để ngoài vốn giao dịch, và đáng lẽ phải có sẵn từ trước khi Minh nghỉ việc.' },
        { id: 'khong', von: -15, text: 'Không cần, vì trung bình lãi 40 đã hơn 30', why: 'Tháng lỗ thì vẫn phải trả tiền nhà, dù trung bình cả năm có đẹp. Trong ba tháng đó Minh thiếu cả 150 triệu, và vay gấp thì tốn 15 triệu.' },
        { id: 'song', von: -6, text: '90 triệu, đủ cho ba tháng sinh hoạt', why: 'Số này mới lo được tiền sinh hoạt. Cũng trong ba tháng đó desk lỗ ròng 60 triệu, nên Minh vẫn thiếu 60 triệu và bạn tốn 6 triệu.' },
        { id: 'lo', von: -9, text: '60 triệu, bằng phần lỗ của ba tháng', why: '−40 + 10 − 30 đúng là −60. Nhưng ba tháng đó Minh vẫn phải ăn và trả tiền nhà, nên còn thiếu 90 triệu và bạn tốn 9 triệu.' },
      ],
    },
    {
      id: 'x10-chia-nho', bai: [56], tom: 'Bot định gửi lệnh 100 hợp đồng',
      text: 'Mỗi lệnh, bot của bạn được phép lỗ tối đa 4 triệu đồng, nên nó lấy 4 triệu chia cho khoảng cách tới mức [[catlo|stop-loss]] để ra số hợp đồng. Ví dụ stop-loss cách 10 điểm thì đặt 4 hợp đồng. Bốn tháng nay code chạy êm, chưa lệnh nào quá 5 hợp đồng. Sáng nay giá gần như đứng im, khoảng cách tính ra chỉ còn 0,4 điểm, và một lệnh 100 hợp đồng đang chờ gửi đi. Khi dính stop-loss, giá khớp thường tệ hơn mức đã đặt 1 điểm. Bạn thêm gì vào code? (Một điểm là 100.000 đồng.)',
      options: [
        { id: 'chan', right: true, von: 0, text: 'Quá 5 hợp đồng thì không gửi lệnh và báo cho người trực', why: 'Công thức này đúng với đầu vào thường gặp, nhưng gặp đầu vào lạ thì ra số vô lý. Khi bạn chặn ngay ở số hợp đồng tính ra, đầu vào có lạ kiểu gì cũng không thành một lệnh quá lớn.' },
        { id: 'toi-thieu', von: -8, text: 'Khoảng cách dưới 1 điểm thì tính là 1 điểm', why: 'Cách này khá hơn nhưng vẫn ra 40 hợp đồng. Mỗi lần dính stop-loss sẽ mất 2 điểm một hợp đồng, tức là 8 triệu, gấp đôi mức 4 triệu bạn cho phép.' },
        { id: 'try', von: -14, text: 'Bọc phép chia trong try, để gặp số 0 thì bot cũng không chết', why: 'Số 0,4 khác 0 nên chẳng có lỗi nào để bắt. Lệnh 100 hợp đồng vẫn được gửi đi, và một lần dính stop-loss mất 1,4 điểm mỗi hợp đồng, tức là 14 triệu.' },
        { id: 'nhat-ky', von: -14, text: 'Ghi những lệnh lớn vào log, tối về xem lại', why: 'Log cho bạn biết chuyện gì đã xảy ra. Nhưng tới tối thì lệnh đã khớp và cũng đã dính stop-loss, bạn mất khoảng 14 triệu rồi.' },
      ],
    },
    {
      id: 'x10-so-pha', bai: [51], tom: 'Kết quả quý có lẫn lệnh sửa tay',
      text: 'Theo [[kiemthu|backtest]], mỗi quý thuật toán có khoảng 90 lệnh và lãi chừng 20 triệu đồng. Quý vừa rồi chỉ lãi 8 triệu. Trong đó, 60 lệnh do thuật toán tự chạy lãi 14 triệu, còn 30 lệnh bị người trực sửa tay vì không yên tâm thì lỗ 6 triệu. Sếp hỏi thuật toán còn tốt không. Bạn làm gì?',
      options: [
        { id: 'chay-lai', right: true, von: 0, text: 'Tính lại 30 lệnh đó theo đúng luật của thuật toán, rồi mới trả lời', why: 'Nếu theo đúng luật thì 30 lệnh đó lãi 6 triệu, cộng với 14 triệu là 20 triệu, đúng như backtest. Thuật toán vẫn tốt, phần hụt là do sửa tay. Từ nay, ai muốn đặt lệnh tay thì dùng một tài khoản riêng.' },
        { id: 'tat', von: -20, text: 'Dừng thuật toán, vì 8 triệu chưa bằng nửa mức mong đợi', why: 'Con số 8 triệu là kết quả của thuật toán và của người trực trộn lại với nhau. Nếu dừng thuật toán vì con số đó, quý tới bạn bỏ lỡ khoảng 20 triệu tiền lãi của một thuật toán còn tốt.' },
        { id: 'de-yen', von: -12, text: 'Để như cũ, vì có người canh thì cả quý vẫn lãi', why: '30 lệnh sửa tay lỗ 6 triệu, trong khi để yên thì đã lãi 6 triệu. Mỗi quý như vậy mất 12 triệu, và bạn vẫn không biết thuật toán còn tốt hay không.' },
        { id: 'sua-them', von: -24, text: 'Quý tới cho người trực sửa 60 lệnh, vì thuật toán đang yếu đi', why: 'Mỗi lệnh sửa tay cho kết quả kém hơn để yên 0,4 triệu đồng. Sửa gấp đôi số lệnh thì mất gấp đôi, tức là 24 triệu.' },
      ],
    },
  ],
  khiThang: 'Bạn đã trả lời xong cả bảy việc và desk còn đủ tiền để bước sang năm mới. Việc nào cũng có một con số đẹp hoặc một lý do nghe xuôi tai, nên lần nào bạn cũng phải hỏi thêm: đã trừ chi phí chưa, còn ai nhận được tin này nữa, kết quả này là của thuật toán hay của người.',
  khiThua: 'Phương án sai nào trong trận này nghe cũng có lý. Gặp một con số đẹp, bạn hãy hỏi thêm: đã trừ chi phí chưa, còn ai nhận được tin này nữa, kết quả này là của thuật toán hay của người.',
};
