// Id của vòng và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
// Mỗi vòng cũng là một câu ôn, nên "text" phải tự đủ nghĩa khi không có bảng minh họa đi kèm.
export default {
  ten: 'Tuần chuyển sàn',
  phut: 10,
  moDau: [
    '23/12/2026 là phiên cuối của cổ phiếu trên HNX. Từ 28/12, chúng giao dịch ở HOSE. Desk của bạn có 100 triệu đồng, hai thuật toán và rất nhiều dữ liệu phải xử lý xong trong đúng tuần này.',
    'Mọi khoản mất trong trận này đều đến từ cách bạn mua, làm sạch, lưu và lấy dữ liệu.',
  ],
  von: { dau: 100, dat: 80, donVi: 'triệu đồng' },
  vong: [
    {
      id: 'x03-goi-du-lieu', bai: [26], tom: 'Chọn gói dữ liệu cho thuật toán cổ phiếu',
      text: 'Thuật toán mới của bạn mua những cổ phiếu được [[khoingoai|khối ngoại]] [[muarong|mua ròng]] 5 phiên liền và có giá thấp hơn giá trị sổ sách (lấy tài sản trừ nợ rồi chia cho số cổ phiếu). Mua xong, thuật toán giữ ba tháng mới bán. Có bốn gói dữ liệu: G1 là giá từng giây trong 10 năm, 9 triệu; G2 là giá cuối ngày và báo cáo tài chính, 1 triệu; G3 giống G2 nhưng thêm giao dịch của khối ngoại, 2 triệu; G4 có đủ mọi thứ, 14 triệu. Bạn mua gói nào?',
      options: [
        { id: 'g3', right: true, von: -2, text: 'G3, giá 2 triệu', why: 'Luật mua có hai điều kiện: khối ngoại mua ròng, và giá so với giá trị sổ sách. G3 có đủ dữ liệu cho cả hai. Vì giữ tới ba tháng nên giá cuối ngày là đủ dùng.' },
        { id: 'g1', von: -9, text: 'G1, vì giá càng chi tiết thì backtest càng đúng', why: 'Bạn có giá từng giây trong mười năm nhưng không biết khối ngoại mua gì, cũng không biết giá trị sổ sách. Không kiểm tra được điều kiện mua nào cả, nên 9 triệu coi như mất trắng.' },
        { id: 'g2', von: -5, text: 'G2, rồi tạm bỏ điều kiện về khối ngoại', why: 'Bỏ một điều kiện là bạn có một thuật toán khác, chưa ai backtest. Ngoài 1 triệu tiền gói, bạn lỗ thêm khoảng 4 triệu vì chạy thử một luật mà bạn không định dùng.' },
        { id: 'g4', von: -14, text: 'G4, có đủ mọi thứ thì khỏi lo thiếu', why: 'Đúng là không thiếu gì. Nhưng so với G3, bạn trả thêm 12 triệu cho giá từng giây mà thuật toán không dùng tới, lại còn tốn công làm sạch và chỗ để lưu.' },
      ],
    },
    {
      id: 'x03-loc-bay-phan-tram', bai: [27, 26], tom: 'Bộ lọc xóa mọi ngày thay đổi quá 7%',
      text: 'Bạn làm sạch lịch sử giá của một cổ phiếu từng niêm yết ở HNX. Bộ lọc cũ xóa mọi ngày có giá thay đổi quá 7%, vì HOSE chỉ cho phép tối đa ±7%. Nó vừa xóa ba ngày: −9,4%, +8,1% và −99,9%. Nhưng trước 28/12/2026, [[biendo|biên độ]] áp dụng cho cổ phiếu này là ±10% của HNX. Bạn xử lý thế nào?',
      options: [
        { id: 'theo-san', right: true, von: 0, text: 'Lọc theo biên độ của đúng sàn vào đúng ngày đó', why: 'Hai ngày −9,4% và +8,1% nằm trong ±10% nên là giá thật, phải giữ lại. Còn −99,9% thì không sàn nào cho phép. Nhiều khả năng hôm đó giá được ghi theo nghìn đồng thay vì đồng.' },
        { id: 'giu', von: -9, text: 'Giữ bộ lọc cũ, mất ba ngày trong nhiều năm chẳng đáng gì', why: 'Trong mấy ngày bị xóa có đúng ngày giảm mạnh nhất, nên backtest cho thấy mã này ít rủi ro hơn thực tế. Bạn yên tâm dồn cả 100 triệu vào, rồi giá giảm hơn 4,5% hai phiên liền và bạn mất khoảng 9 triệu.' },
        { id: 'tat', von: -12, text: 'Tắt bộ lọc, lấy lại cả ba ngày cho giống dữ liệu gốc', why: 'Ở ngày −99,9%, giá chỉ còn một phần nghìn. Trong backtest, thuật toán mua ở giá đó và lãi gấp nghìn lần. Bạn tin kết quả này, chạy tiền thật hai tuần và lỗ 12 triệu mới chịu dừng.' },
      ],
    },
    {
      id: 'x03-hai-ban-sao', bai: [27, 28], tom: 'Hai nguồn giống nhau tới từng phút bị thiếu',
      text: 'Bạn đang [[vithemua|long]] 4 hợp đồng VN30 và theo dõi ba nguồn giá. Từ 10:05, nguồn A và nguồn B cùng báo 1.248,2 rồi đứng yên ở đó, và cả hai cùng không có giá ở phút 10:07 và 10:09. Nguồn C thì giảm dần, tới 10:09 còn 1.243,7. Hệ thống của bạn có luật: hai nguồn khớp nhau thì tin. Bạn tin nguồn nào?',
      options: [
        { id: 'c', right: true, von: -2, text: 'Tạm tin C, vì A và B có vẻ chỉ là một nguồn', why: 'Hai nguồn độc lập khó mà cùng thiếu giá ở đúng hai phút giống nhau. Nhiều khả năng B lấy lại dữ liệu từ A, nên việc hai nguồn khớp nhau không chứng minh được gì. Tin theo C thì đóng vị thế quanh 1.243, lỗ khoảng 5 điểm × 4 hợp đồng, tức 2 triệu.' },
        { id: 'a-b', von: -14, text: 'Tin A và B, vì hai nguồn khớp nhau thì hơn một nguồn', why: 'Hai nguồn khớp nhau chỉ đáng tin khi chúng độc lập với nhau. Hệ thống tin mức giá đứng yên nên không chạy stop-loss. Lúc A có giá trở lại, giá đã xuống 35 điểm, và bạn mất 35 × 4 × 100.000 = 14 triệu.' },
        { id: 'tb', von: -6, text: 'Lấy trung bình của cả ba nguồn', why: 'Trung bình là 1.246,7, mức giá không nguồn nào báo, vì hai trong ba con số đem cộng là giá đã đứng yên từ lâu. Stop-loss chạy trễ, khi bạn đã lỗ 15 điểm, tức 6 triệu.' },
        { id: 'cho', von: -14, text: 'Không tin nguồn nào, chờ A và B có giá trở lại', why: 'Nếu chưa giữ gì thì đứng ngoài là hợp lý. Còn khi đang giữ 4 hợp đồng, chờ cũng là một quyết định. Lúc A có giá trở lại, giá đã xuống 35 điểm và bạn mất 14 triệu, không khác gì khi tin A và B.' },
      ],
    },
    {
      id: 'x03-khoi-dong-lai', bai: [29, 28], tom: 'Hệ thống khởi động lại và tưởng mình chưa giữ gì',
      text: 'Hệ thống bị treo lúc 10:12 và bật lại lúc 10:14. Theo dữ liệu trong bộ nhớ thì nó đang giữ 0 hợp đồng. Bạn hỏi [[api|API]] của công ty chứng khoán thì thấy tài khoản đang [[vithemua|long]] 3 hợp đồng. Đúng lúc đó, tín hiệu mua 3 hợp đồng lại hiện ra. Bạn làm gì trước?',
      options: [
        { id: 'tai-khoan', right: true, von: 0, text: 'Cập nhật vị thế theo tài khoản, rồi mới xét tín hiệu', why: 'Muốn biết mình đang giữ gì thì phải xem tài khoản, vì dữ liệu trong bộ nhớ đã mất khi hệ thống bị treo. Cập nhật xong, hệ thống thấy đã có đủ 3 hợp đồng nên không mua thêm.' },
        { id: 'mua', von: -12, text: 'Mua 3 hợp đồng theo tín hiệu, vị thế để kiểm tra sau', why: 'Bây giờ bạn giữ 6 hợp đồng mà hệ thống tưởng chỉ có 3. Giá xuống 20 điểm, stop-loss đóng 3 hợp đồng, còn 3 hợp đồng kia không ai theo dõi. Cả 6 cùng lỗ 20 điểm, tức 20 × 6 × 100.000 = 12 triệu.' },
        { id: 'ban', von: -3, text: 'Bán 3 hợp đồng đang có để tài khoản khớp với hệ thống', why: 'Hệ thống ghi sai mà bạn lại sửa tài khoản cho giống nó. Bạn đóng một vị thế đang đúng kế hoạch, rồi phải mua lại theo tín hiệu với giá đắt hơn 10 điểm: 10 × 3 × 100.000 = 3 triệu.' },
        { id: 'gui-het', von: -8, text: 'Gửi lại mọi lệnh sáng nay để khôi phục dữ liệu', why: 'Gửi lệnh là mua bán thật, không phải cách để lấy lại dữ liệu. Một số lệnh cũ khớp thêm lần nữa, làm bạn thừa 4 hợp đồng. Giá đi ngược 20 điểm thì mất 20 × 4 × 100.000 = 8 triệu.' },
      ],
    },
    {
      id: 'x03-bi-tu-choi', bai: [29], tom: 'Công ty chứng khoán báo gọi API quá nhiều',
      text: 'Lúc 9:50, mọi lần gọi [[api|API]] của hệ thống đều bị từ chối, kèm thông báo: đã vượt rate limit (số lần gọi được phép), thử lại sau 60 giây. Code của bạn đang viết là hễ gặp lỗi thì gọi lại ngay. Bạn đang giữ 2 hợp đồng và giá chưa chạm mức [[catlo|stop-loss]]. Bạn làm gì?',
      options: [
        { id: 'cho', right: true, von: -1, text: 'Ngừng gọi đủ 60 giây, sau đó gọi thưa hơn trước', why: 'Thông báo đã nói rõ khi nào gọi lại được. Trong lúc chờ, giá đi ngược 5 điểm nên 2 hợp đồng lỗ 1 triệu. Nếu cần gấp, bạn vẫn đóng được vị thế bằng app trên điện thoại. Về sau, bạn nên nhận giá qua streaming để dành lượt gọi cho việc đặt lệnh.' },
        { id: 'goi-lai', von: -10, text: 'Cứ để code gọi lại liên tục, được lần nào hay lần đó', why: 'Gọi dồn dập như vậy trông giống một cuộc tấn công, nên API key bị chặn cả ngày. Hệ thống không chạy được stop-loss mà bạn cũng không hay. Giá đi ngược 50 điểm, 2 hợp đồng lỗ 10 triệu.' },
        { id: 'khoa-hai', von: -13, text: 'Tạo thêm một API key để có thêm lượt gọi', why: 'Nếu rate limit tính theo tài khoản thì key thứ hai vô ích. Nếu tính theo key thì họ thấy bạn đang lách và khóa luôn tài khoản. Lúc đó đặt lệnh bằng tay cũng không được, giá đi ngược 65 điểm và 2 hợp đồng lỗ 13 triệu.' },
      ],
    },
    {
      id: 'x03-o-dia-day', bai: [28], tom: 'Ổ đĩa đầy giữa phiên',
      text: 'Lúc 11 giờ, ổ đĩa đầy và hệ thống không ghi thêm được gì. Trên ổ có giá từng phút trong hai năm, mua của nhà cung cấp (40 GB), log tín hiệu và lệnh của chính hệ thống (3 GB), và báo cáo tài chính (1 GB). Bạn phải xóa một thứ trước giờ nghỉ trưa. Bạn xóa gì?',
      options: [
        { id: 'gia', right: true, von: 0, text: 'Giá từng phút trong hai năm', why: 'Dữ liệu này tải lại được từ nhà cung cấp, và chiều nay hệ thống chưa cần tới nó. Thứ gì lấy lại được thì xóa trước, còn thứ chỉ mình bạn có thì phải giữ.' },
        { id: 'nhat-ky', von: -8, text: 'Log cũ, vì các lệnh đó đều đã xong rồi', why: 'Cuối tháng, tài khoản hụt 8 triệu so với tính toán. Log đã xóa nên không ai biết là do slippage, do lệnh bị gửi hai lần hay do tín hiệu sai, và lỗi đó vẫn nằm nguyên trong code.' },
        { id: 'bao-cao', von: -4, text: 'Báo cáo tài chính, vì mỗi quý mới cập nhật một lần', why: 'Xóa đi chỉ được 1 GB, vài hôm là ổ lại đầy, còn mua lại thì mất 1 triệu. Chiều nay thuật toán cổ phiếu cũng phải dừng vì không so được giá với giá trị sổ sách, trong khi một mã đang giảm làm bạn lỗ thêm 3 triệu.' },
      ],
    },
    {
      id: 'x03-tieu-ba-trieu', bai: [30, 28], tom: 'Nguồn nhanh hơn, hay thêm một nguồn nữa',
      text: 'Thuật toán của bạn vào lệnh 2 lần mỗi ngày, mỗi lần giữ khoảng 3 giờ. Nguồn giá đang dùng có [[dotre|latency]] 0,8 giây. Tháng trước nó mất kết nối 3 lần, trong đó một lần rơi đúng lúc cần stop-loss nên bạn mất thêm 6 triệu. Bạn có thể đổi sang nguồn có latency 0,05 giây với giá 8 triệu, hoặc mua thêm nguồn thứ hai có latency 2 giây với giá 1 triệu. Bạn chọn gì?',
      options: [
        { id: 'thu-hai', right: true, von: -1, text: 'Mua thêm nguồn thứ hai, dù nó chậm hơn', why: 'Mỗi lệnh giữ tới 3 giờ thì giá tới chậm thêm một hai giây gần như không đổi kết quả. Bạn mất tiền ở những lúc không có giá, và nguồn thứ hai giải quyết đúng chuyện đó với 1 triệu đồng.' },
        { id: 'nhanh', von: -14, text: 'Đổi sang nguồn có latency 0,05 giây', why: 'Bạn trả 8 triệu để biết giá sớm hơn 0,75 giây, trong khi mỗi lệnh giữ tới 3 giờ. Bạn vẫn chỉ có một nguồn, nên lần mất kết nối tiếp theo lại tốn 6 triệu.' },
        { id: 'khong', von: -6, text: 'Không mua gì, tháng trước chỉ là xui', why: 'Một tháng mất kết nối 3 lần thì khó gọi là xui, và tháng này nhiều khả năng lại bị. Bạn tiết kiệm được 1 triệu rồi lại mất 6 triệu.' },
        { id: 'ca-hai', von: -9, text: 'Mua cả hai cho chắc', why: 'Có thêm nguồn dự phòng là đúng. Nhưng 8 triệu trả cho tốc độ thì không đem lại gì khi mỗi lệnh giữ tới 3 giờ. Tốc độ đáng tiền với những chiến lược như scalping, market making hay arbitrage.' },
      ],
    },
  ],
  khiThang: 'Desk của bạn đã qua được tuần chuyển sàn. Có hai điều nên nhớ: trước khi tin một con số, hãy hỏi nó có đến từ nguồn độc lập không, và trước khi xóa một thứ, hãy hỏi mất rồi thì lấy lại ở đâu. Dữ liệu đã sạch, nên sang chương sau tới lượt thuật toán được đem ra kiểm tra.',
};
