// Id của vòng và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
// Mỗi vòng cũng là một câu ôn, nên "text" phải tự đủ nghĩa khi không có bảng minh họa đi kèm.
// "von" của từng phương án được tính lại trong bai.test.js.
export default {
  ten: 'Ba tháng điều phối tài khoản chung',
  phut: 11,
  moDau: [
    'Các thuật toán của desk giờ chạy chung một tài khoản. Trong ba tháng tới, bạn là người điều phối tài khoản đó, với khoản dự phòng 100 triệu đồng. Mỗi lần bạn quyết định kém hơn cách tốt nhất bao nhiêu thì khoản dự phòng bị trừ đúng bấy nhiêu.',
    'Từng thuật toán đều đã được kiểm tra kỹ. Rắc rối nằm ở chỗ chúng dùng chung vốn, và có lúc tất cả cùng nghiêng về một phía.',
  ],
  von: { dau: 100, dat: 80, donVi: 'triệu đồng' },
  vong: [
    {
      id: 'x09-hang-doi', bai: [46], tom: 'Bốn tín hiệu, chỉ còn vốn cho 20 hợp đồng',
      text: 'Tài khoản chung đang có [[vitherong|net position]] là long và chỉ còn đủ vốn cho 20 hợp đồng. Bốn [[tinhieu|tín hiệu]] đang nằm trong queue. P mua 10, kỳ vọng lãi 4 triệu đồng. Q mua 20, kỳ vọng lãi 6 triệu. R bán 10, kỳ vọng lãi 1 triệu. S mua 20, kỳ vọng lãi 11 triệu, nhưng tín hiệu đã trễ 3 giây và giá đã chạy mất rồi. Bạn cho lệnh nào đi?',
      options: [
        { id: 'r-truoc', right: true, von: 0, text: 'R trước, rồi tới P và Q', why: 'R là lệnh bán nên làm net position nhỏ lại, trả thêm chỗ cho 10 hợp đồng. Lúc này tài khoản đủ chỗ cho 30 hợp đồng, vừa khít P và Q: 1 + 4 + 6 = 11 triệu.' },
        { id: 'q', von: -5, text: 'Q, vì lãi lớn nhất trong ba lệnh còn kịp', why: 'Q chiếm hết 20 chỗ nên P bị bỏ lại. Bạn được 6 triệu mà không để ý rằng R tuy nhỏ nhưng mở thêm chỗ để chạy được cả P lẫn Q.' },
        { id: 'p', von: -7, text: 'P, vì trong ba lệnh còn kịp thì P lãi nhất tính trên mỗi hợp đồng', why: 'Xếp theo lãi trên mỗi hợp đồng là có lý. Nhưng nếu chỉ chạy P thì 10 chỗ còn lại không đủ cho Q, nên bạn được 4 triệu trong khi có thể được 11.' },
        { id: 's', von: -11, text: 'S, vì kỳ vọng lãi cao nhất trong cả bốn', why: 'Con số 11 triệu được tính theo giá của 3 giây trước. Giá chạy mất rồi thì phần lãi đó cũng không còn, mà 20 chỗ thì đã bị chiếm. Tín hiệu trễ như vậy phải bị loại khỏi queue.' },
      ],
    },
    {
      id: 'x09-muc-von', bai: [46], tom: 'Giữ lại bao nhiêu vốn cho tài khoản chung',
      text: 'Bạn thống kê lịch sử của ba thuật toán chạy chung một tài khoản, tính theo quý. Với vốn 120 hợp đồng, chúng lãi 72 triệu đồng và không lỡ lệnh nào. Vốn 80 thì lãi 69 triệu, vốn 60 thì lãi 54 triệu, còn vốn 40 thì lãi 33 triệu. Desk bên cạnh muốn thuê lại phần vốn thừa, cứ 20 hợp đồng trả 9 triệu mỗi quý. Bạn giữ lại bao nhiêu?',
      options: [
        { id: 'tam-muoi', right: true, von: 0, text: 'Giữ 80, cho thuê 40', why: '69 + 2 × 9 = 87 triệu, cao nhất trong bốn cách. Bớt đi 40 hợp đồng đầu tiên chỉ làm mất 3 triệu tiền lãi, vì phần vốn đó gần như lúc nào cũng nằm không.' },
        { id: 'sau-muoi', von: -6, text: 'Giữ 60, vì lãi trên mỗi hợp đồng vốn cao nhất', why: 'Đúng là 54 ÷ 60 là tỷ lệ cao nhất. Nhưng cộng cả tiền cho thuê thì chỉ được 54 + 27 = 81 triệu, kém 6 triệu. So với mức 80, bạn bớt đi 20 hợp đồng đang kiếm được 15 triệu, đem cho thuê thì chỉ thu về 9.' },
        { id: 'du', von: -15, text: 'Giữ đủ 120 để không lỡ tín hiệu nào', why: 'So với mức 80 thì bạn lãi thêm được 3 triệu, nhưng lại bỏ mất 18 triệu tiền cho thuê.' },
        { id: 'bon-muoi', von: -18, text: 'Giữ 40 để cho thuê được nhiều nhất', why: 'Tiền cho thuê 36 triệu nghe thì lớn, nhưng thuật toán chỉ còn lãi 33 triệu, cộng lại được 69. Vốn ít quá thì bạn bỏ lỡ đúng những lúc cả ba thuật toán cùng giao dịch mạnh.' },
      ],
    },
    {
      id: 'x09-tach-so', bai: [46], tom: 'Hai thuật toán, sao kê chỉ ghi một con số',
      text: 'Hai thuật toán A và B chạy chung một tài khoản. [[saoke|Sao kê]] quý này ghi lãi 4 triệu đồng. Còn theo sổ nội bộ, nơi desk tách riêng từng thuật toán, thì A lãi 15 triệu, B lỗ 11 triệu, và bốn quý liền đều xấp xỉ như vậy. Hai thuật toán này không [[phongho|hedge]] cho nhau. Nếu quý tới vẫn như cũ thì bạn làm gì?',
      options: [
        { id: 'tat-b', right: true, von: 0, text: 'Dừng B, để A chạy tiếp', why: 'Không còn B thì quý tới tài khoản lãi khoảng 15 triệu thay vì 4. Sao kê của công ty chứng khoán chỉ cho biết con số tổng, nên desk phải có sổ riêng ghi rõ lệnh nào của thuật toán nào.' },
        { id: 'giu', von: -11, text: 'Giữ cả hai, vì tài khoản vẫn đang lãi', why: 'Chỉ còn 4 triệu là vì A phải gánh lỗ cho B. Mỗi quý bạn mất 11 triệu để nuôi một thuật toán đã lỗ bốn quý liền.' },
        { id: 'tat-het', von: -15, text: 'Dừng cả hai, vì 4 triệu không bõ công', why: 'Nhìn con số tổng thì đúng là không bõ. Nhưng nhìn từng dòng thì bạn vừa dừng luôn một thuật toán lãi 15 triệu mỗi quý.' },
        { id: 'gap-doi', von: -7, text: 'Gấp đôi vốn cho cả hai để 4 triệu thành 8 triệu', why: 'Được 8 triệu thì vẫn kém 7 triệu so với chỉ để A chạy, mà lại tốn gấp đôi vốn. Phần vốn thêm cho B chỉ làm B lỗ nặng hơn.' },
      ],
    },
    {
      id: 'x09-ha-beta', bai: [47], tom: 'Beta 1,84 ngay trước một phiên xấu',
      text: 'Tài khoản có 500 triệu đồng vốn, đang giữ 600 triệu cổ phiếu với [[beta|beta]] bằng 1 và [[vithemua|long]] 2 hợp đồng VN30, mỗi hợp đồng trị giá 160 triệu. Theo quy định của desk, beta phải nằm trong khoảng 0,8 tới 1,2 trước khi thị trường mở cửa. Bộ phận rủi ro đánh giá từng phương án theo kịch bản sáng mai thị trường vừa mở cửa đã giảm 5%. Cuối phiên hôm nay bạn chọn cách nào?',
      options: [
        { id: 'dong-hai', right: true, von: 0, text: 'Đóng cả 2 hợp đồng ngay trong phiên hôm nay', why: 'Beta đang là (600 + 2 × 160) ÷ 500 = 1,84. Đóng cả hai hợp đồng thì còn 600 ÷ 500 = 1,2, vừa đủ vào khoảng cho phép. Khi thị trường giảm 5%, bạn mất 30 triệu thay vì 46 triệu.' },
        { id: 'dong-mot', von: -8, text: 'Đóng 1 hợp đồng, giữ lại 1 phòng khi giá lên', why: 'Beta vẫn còn 1,52, tức là ngoài khoảng cho phép. Hợp đồng giữ lại làm bạn mất thêm 160 × 5% = 8 triệu.' },
        { id: 'cat-lo', von: -16, text: 'Giữ nguyên, đặt stop-loss ở mức giảm 2%', why: 'Giá mở cửa rơi thẳng xuống −5% mà không đi qua −2%, nên stop-loss chỉ khớp được ở mức giá đã rơi. Hai hợp đồng vẫn làm bạn mất thêm 16 triệu.' },
        { id: 'chan', von: -16, text: 'Từ giờ chặn mọi tín hiệu mua rồi chờ', why: 'Chặn tín hiệu mới thì beta không tăng thêm, nhưng 1,84 vẫn là 1,84. Muốn hạ ngay thì phải đóng bớt vị thế đang giữ. Theo kịch bản đó bạn vẫn mất thêm 16 triệu.' },
      ],
    },
    {
      id: 'x09-co-alpha', bai: [47], tom: 'Hệ thống lãi hơn thị trường 2 điểm phần trăm',
      text: 'Năm ngoái thị trường tăng 12%. Hệ thống M lãi 14% với beta trung bình 1,5. Người làm ra M xin thêm 300 triệu đồng, lý do là M “lãi hơn thị trường 2 điểm phần trăm”. Khi đánh giá, desk trừ đi phần lãi có được nhờ thị trường, và để cho đơn giản thì bỏ qua [[laiphiruiro|risk-free rate]]. Bạn quyết định thế nào?',
      options: [
        { id: 'chua', right: true, von: 0, text: 'Chưa cấp vốn, chờ tới khi M có alpha', why: 'Với beta 1,5 thì riêng thị trường đã đem lại 1,5 × 12 = 18%. M chỉ lãi 14%, nghĩa là phần M tự làm ra đang âm 4 điểm phần trăm. Hạ beta hay thêm vốn đều không chữa được chỗ này.' },
        { id: 'rot', von: -12, text: 'Cấp đủ, vì M đã lãi hơn thị trường', why: 'M hơn được 2 điểm phần trăm là nhờ gánh rủi ro thị trường gấp rưỡi. Trừ phần đó ra thì 300 triệu mất 4%, tức là 12 triệu.' },
        { id: 'nua', von: -6, text: 'Cấp một nửa để chạy thăm dò', why: 'Số liệu năm ngoái đã cho thấy phần M tự làm ra là âm. Cấp 150 triệu để thăm dò nghĩa là trả 6 triệu cho một điều bạn đã biết.' },
        { id: 'ha', von: -10, text: 'Cấp đủ, nhưng bắt M hạ beta về 1,2', why: 'Hạ beta thì phần âm cũng nhỏ lại, còn khoảng 3,2%, tức là gần 10 triệu. Giữ beta trong khoảng hợp lý chỉ có ích khi hệ thống đã có alpha.' },
      ],
    },
    {
      id: 'x09-hua-lai', bai: [48], tom: 'Hứa lãi bao nhiêu cho 100 lệnh tới',
      text: 'Thuật toán đặt [[lenhlo|limit order]], mỗi lệnh 3 hợp đồng, mỗi điểm đáng 100.000 đồng trên một hợp đồng. Cứ 100 lệnh thì backtest trên dữ liệu gộp 2 giây một dòng báo 45 lệnh khớp, lãi trung bình 0,8 điểm mỗi lệnh. Dữ liệu khớp thật lại có thêm 25 lệnh mà backtest không thấy, và những lệnh này lỗ trung bình 1,2 điểm. Bạn phải hứa trước mức lãi cho 100 lệnh tới, và hứa cao hơn thực tế bao nhiêu thì phải bù bấy nhiêu. Bạn hứa bao nhiêu?',
      options: [
        { id: 'so-that', right: true, von: 0, text: '1,8 triệu đồng', why: 'Lãi 45 × 0,8 = 36 điểm, lỗ 25 × 1,2 = 30 điểm, vậy là còn 6 điểm. Nhân với 3 hợp đồng và 100.000 đồng thì được 1,8 triệu. Dữ liệu khớp lệnh của chính bạn cho thấy đúng phần mà backtest đã bỏ sót.' },
        { id: 'kiem-thu', von: -9, text: '10,8 triệu đồng, đúng như backtest', why: '36 điểm × 3 × 100.000 đúng là 10,8 triệu, nhưng con số đó chưa tính 25 lệnh lỗ kia. Bạn hứa cao hơn thực tế 9 triệu.' },
        { id: 'nhan', von: -15, text: '16,8 triệu đồng, vì thực tế khớp được nhiều lệnh hơn', why: 'Nhân tiền lãi theo tỷ lệ 70 ÷ 45 nghĩa là coi những lệnh khớp thêm cũng lãi như lệnh cũ. Dữ liệu khớp thật thì cho thấy chúng lỗ trung bình 1,2 điểm. Bạn hứa cao hơn thực tế 15 triệu.' },
        { id: 'tat', von: -2, text: 'Không hứa gì, dừng luôn thuật toán', why: 'Thuật toán vẫn còn lãi chút ít, nên dừng lại là bỏ mất 1,8 triệu. Bạn chỉ cần hứa cho đúng con số, chưa cần dừng.' },
      ],
    },
    {
      id: 'x09-gio-nong', bai: [48], tom: 'Lệnh khớp dày gấp mười lần bình thường',
      text: 'Lúc 13:20, lệnh của desk đang khớp dày gấp 10 lần bình thường, và [[truotgia|slippage]] của [[lenhthitruong|market order]] nhảy từ 0,2 lên 1,5 điểm. Nhóm 1 dùng market order, lãi 1 điểm mỗi lệnh khi chưa trừ slippage. Nhóm 2 dùng limit order, lúc này đang lãi 0,5 điểm mỗi lệnh. Vốn chỉ đủ cho 100 lệnh, mỗi lệnh một hợp đồng, mỗi điểm 100.000 đồng. Bạn chia vốn thế nào?',
      options: [
        { id: 'nhom-hai', right: true, von: 0, text: 'Dồn hết cho nhóm 2, tạm dừng nhóm 1', why: 'Nhóm 1 chỉ còn 1 − 1,5 = −0,5 điểm mỗi lệnh, trong khi nhóm 2 được +0,5. Dồn hết cho nhóm 2 thì lãi 100 × 0,5 × 100.000 = 5 triệu. Khi người khác chịu giá xấu để được khớp ngay, người có limit order đang chờ sẵn sẽ hưởng phần chênh lệch đó.' },
        { id: 'nhom-mot', von: -10, text: 'Dồn hết cho nhóm 1, vì lãi mỗi lệnh gấp đôi', why: 'Con số 1 điểm chưa trừ slippage. Trừ đi 1,5 điểm thì mỗi lệnh lỗ 0,5 điểm, cả 100 lệnh lỗ 5 triệu, kém nhóm 2 tới 10 triệu.' },
        { id: 'chia', von: -5, text: 'Chia đều cho hai nhóm như ngày thường', why: 'Nhóm 2 lãi 2,5 triệu, chỉ vừa đủ bù cho 2,5 triệu mà nhóm 1 lỗ. Chia đều chỉ hợp lý vào ngày thường, khi slippage là 0,2 điểm.' },
        { id: 'ngung', von: -5, text: 'Dừng cả hai nhóm, chờ thị trường dịu lại', why: 'Bạn tránh được phần lỗ nhưng cũng bỏ luôn 5 triệu của nhóm 2. Lúc này dữ liệu không hề hỏng: lệnh của desk vẫn khớp đều, và kết quả khớp cho thấy rõ nhóm nào đang có lợi.' },
      ],
    },
  ],
  khiThang: 'Hết ba tháng, khoản dự phòng vẫn còn dày. Muốn giữ được khoản đó thì phải nhìn cả tài khoản cùng lúc: thuật toán nào đang chiếm chỗ của thuật toán nào, và tất cả đang nghiêng về phía nào.',
};
