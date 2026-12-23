// Id của vòng và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
// Mỗi vòng cũng là một câu ôn, nên "text" phải tự đủ nghĩa khi không có bảng minh họa đi kèm.
export default {
  ten: 'Sáu tháng trước ngày giao dịch thật',
  phut: 9,
  moDau: [
    'Thuật toán của bạn vừa tối ưu xong. Từ giờ tới ngày giao dịch thật còn ba bước nữa: backtest [[trongmau|out-of-sample]], [[trengiay|paper trading]] và tài khoản nhỏ.',
    'Desk có 100 triệu đồng. Mỗi tháng chậm hơn kế hoạch tốn 3 triệu tiền dữ liệu và máy chủ. Còn nếu lỗi lọt tới chỗ có tiền thật thì khoản lỗ sẽ nhân lên theo số hợp đồng.',
  ],
  von: { dau: 100, dat: 80, donVi: 'triệu đồng' },
  vong: [
    {
      id: 'x06-ro-ri', bai: [37], tom: 'Trung bình tính trên cả mười năm',
      text: 'Để biết giá đang cao hay đang thấp, code của bạn lấy giá trừ trung bình rồi chia cho [[dolechchuan|độ lệch chuẩn]]. Hai con số này được tính một lần trên đủ 10 năm dữ liệu. Sau đó code mới cắt 7 năm đầu để tối ưu và 3 năm sau để chạy out-of-sample. Kết quả out-of-sample lãi 14% mỗi năm. Bạn làm gì?',
      options: [
        { id: 'di-tiep', von: -9, text: 'Chuyển sang paper trading, vì bước tối ưu chỉ đụng tới 7 năm đầu', why: 'Bước tối ưu thì sạch, nhưng dữ liệu đưa vào đã lẫn giá của 3 năm sau. Khi paper trading, thuật toán không còn biết trước trung bình của tương lai nên phần lãi đó biến mất. Bạn mất hai tháng paper trading, cộng thêm một tháng quay lại làm từ đầu.' },
        { id: 'tinh-lai', right: true, von: 0, text: 'Mỗi ngày chỉ tính bằng giá đã có tới ngày đó, rồi chạy lại', why: 'Trung bình của 10 năm đã chứa sẵn giá của 3 năm out-of-sample, nên ngay từ năm đầu thuật toán đã biết mặt bằng giá của năm thứ mười. Lỗi này gọi là look-ahead bias, và 14% là kết quả của một thuật toán nhìn thấy tương lai.' },
        { id: 'cat-lai', von: -6, text: 'Cắt lại thành 6 năm và 4 năm để phần out-of-sample dài hơn', why: 'Dời vạch cắt không sửa được chỗ rò rỉ. Cắt ở đâu thì trung bình và độ lệch chuẩn vẫn được tính trên dữ liệu của cả hai bên.' },
        { id: 'tru-hao', von: -9, text: 'Trừ hao 14% xuống 10% cho an toàn rồi đi tiếp', why: 'Không ai biết chỗ rò rỉ này đáng bao nhiêu phần trăm. Có khi cả 14% đều từ đó mà ra.' },
      ],
    },
    {
      id: 'x06-ban-thu-sau', bai: [37], tom: 'Tới bản thứ sáu thì đạt',
      text: 'Muốn đạt ở bước out-of-sample, thuật toán phải lãi từ 10% mỗi năm. Năm bản đầu đều không đạt: 2%, −3%, 5%, 1%, 7%. Sau mỗi lần, bạn sửa luật rồi chạy lại trên đúng đoạn dữ liệu đó. Bản thứ sáu lãi 13%. Bạn ghi gì vào báo cáo?',
      options: [
        { id: 'dat', von: -9, text: 'Đạt, vì bản cuối cùng lãi 13% khi chạy out-of-sample', why: 'Bản này được chọn chính vì nó hợp với đoạn dữ liệu đó. Cứ sửa rồi chạy lại đủ nhiều lần thì sớm muộn cũng có một bản vượt 10%, dù ý tưởng chẳng có gì.' },
        { id: 'trung-binh', von: -6, text: 'Chưa đạt, vì trung bình cả sáu bản chỉ lãi 4,2% mỗi năm', why: 'Sáu bản là sáu thuật toán khác nhau, nên trung bình của chúng không phải kết quả của thuật toán nào cả. Bạn vẫn chưa biết bản thứ sáu tốt hay dở.' },
        { id: 'chua-kiem', right: true, von: 0, text: 'Chưa kiểm tra, phải chạy trên dữ liệu chưa ai xem', why: 'Sau năm lần sửa theo cùng một đoạn dữ liệu, đoạn đó đã thành in-sample. Bạn khóa luật lại rồi để những phiên sắp tới kiểm tra, bắt đầu bằng paper trading.' },
        { id: 'sua-them', von: -9, text: 'Đạt nhưng sát mức quá, nên sửa thêm cho chắc trên 15%', why: 'Mỗi lần sửa thêm, đoạn dữ liệu đó lại mất bớt giá trị. Con số sẽ đẹp lên, nhưng bạn không biết thêm được gì về tương lai.' },
      ],
    },
    {
      id: 'x06-thang-som', bai: [38], tom: 'Mới 12 phiên đã vượt mức cần',
      text: 'Tiêu chí bạn viết từ đầu là: paper trading đủ 40 phiên, lãi từ 3 triệu đồng thì đạt. Mới 12 phiên mà đã lãi 6,0 triệu, trong đó riêng một lệnh góp 5,2 triệu. Cộng sự muốn tính là đạt luôn để khỏi chờ thêm hơn một tháng. Bạn trả lời thế nào?',
      options: [
        { id: 'qua', von: -12, text: 'Tính là đạt, vì lãi đã gấp đôi mức cần', why: 'Dừng đúng lúc kết quả đang đẹp cũng là đổi luật sau khi đã thấy kết quả. Bỏ lệnh 5,2 triệu ra thì 11 lệnh còn lại chỉ lãi 0,8 triệu.' },
        { id: 'nua-von', von: -9, text: 'Tính là đạt, nhưng chỉ đưa vào một nửa vốn', why: 'Nửa vốn thì nếu lỗ sẽ lỗ ít hơn, nhưng bạn vẫn chưa trả lời được câu hỏi mà 40 phiên này dùng để trả lời: 12 phiên vừa rồi là do thuật toán giỏi hay do may.' },
        { id: 'nang-muc', von: -6, text: 'Nâng mức cần lên 8 triệu rồi chạy tiếp cho chặt chẽ hơn', why: 'Nghe thì nghiêm khắc hơn, nhưng bạn vẫn đang sửa tiêu chí sau khi đã nhìn kết quả. Hôm nay sửa lên được thì hôm nào thua bạn cũng sẽ có lý do để sửa xuống.' },
        { id: 'du-40', right: true, von: 0, text: 'Chạy nốt 28 phiên rồi mới đánh giá theo tiêu chí cũ', why: 'Mức 3 triệu được viết cho 40 phiên. Phần lớn khoản lãi hiện giờ đến từ một lệnh, nên cần 28 phiên nữa để biết những lệnh bình thường có nuôi nổi thuật toán không.' },
      ],
    },
    {
      id: 'x06-hai-so-lech', bai: [38, 37], tom: 'Cùng 40 phiên mà hai kết quả khác nhau',
      text: 'Hết 40 phiên, paper trading lãi 3,2 triệu đồng, vừa đủ đạt. Bạn chạy backtest trên đúng 40 phiên đó, cùng luật, cùng phí, thì nó báo lãi 9 triệu, và có 11 phiên ra [[tinhieu|tín hiệu]] khác với paper trading. Bạn nghi ngờ điều gì trước?',
      options: [
        { id: 'xui', von: -9, text: 'Paper trading gặp xui, 40 phiên còn quá ít để so sánh', why: 'Cả hai chạy trên cùng 40 phiên nên may rủi của giá rơi vào hai bên như nhau. Xui không thể làm cùng một luật ra hai tín hiệu khác nhau.' },
        { id: 'nhin-truoc', right: true, von: 0, text: 'Code backtest dùng số liệu mà lúc đặt lệnh chưa có', why: 'Cùng luật, cùng phiên thì hai bên phải ra cùng tín hiệu. Lệch kiểu này hay gặp khi code dùng giá cuối phiên cho lệnh đặt giữa phiên, tức là bị look-ahead bias. Tìm ra chỗ sai rồi thì mọi kết quả backtest trước đó đều phải tính lại.' },
        { id: 'doi-thoi', von: -9, text: 'Thị trường đã đổi nên thuật toán không còn hợp như trước', why: 'Nếu thị trường đã đổi thì backtest trên đúng 40 phiên này cũng phải kém đi. Đằng này nó vẫn báo lãi 9 triệu.' },
        { id: 'so-giua', von: -6, text: 'Lấy số ở giữa, coi như thuật toán lãi 6,1 triệu', why: 'Một trong hai kết quả đã tính sai. Chia đôi thì chỗ sai vẫn nằm nguyên trong code và sẽ theo bạn sang những lần backtest sau.' },
      ],
    },
    {
      id: 'x06-nho-ma-lo', bai: [39, 38], tom: 'Tài khoản nhỏ lỗ nhẹ',
      text: 'Tài khoản nhỏ khớp 35 lệnh, lỗ trung bình 0,1 điểm mỗi lệnh. Hai tháng trước đó, paper trading lãi 0,8 điểm mỗi lệnh. Nhưng paper trading chạy song song trên đúng 35 lệnh này thì cũng chỉ lãi 0,1 điểm. Latency, [[tylekhop|fill rate]] và uptime đều đạt, [[nguongdung|ngưỡng dừng]] thì chưa chạm. Bạn làm gì?',
      options: [
        { id: 'may-nhanh', von: -6, text: 'Thuê máy chủ nhanh hơn, vì lệnh thật kém paper tới 0,9 điểm', why: 'Con số 0,9 là so hai khoảng thời gian khác nhau. So cùng kỳ thì lệnh thật chỉ kém 0,2 điểm, nên máy chủ nhanh đến mấy cũng không lấy lại được nhiều hơn mức đó.' },
        { id: 've-1', von: -9, text: 'Quay về bước 1, vì hơn 95% trường hợp là do giả định sai', why: 'Sách viết câu đó (tr. 149) để nhắc bạn kiểm tra giả định. Ở đây bạn đã kiểm tra rồi, và giả định nào đo được cũng đạt. Bỏ thuật toán lúc này là bỏ khi chưa chạm ngưỡng dừng nào.' },
        { id: 'them-luat', von: -12, text: 'Thêm luật để tránh kiểu phiên đã gây lỗ hai tháng qua', why: 'Luật mới được chọn theo chính 35 lệnh vừa thấy, nên kết quả đẹp lên ngay mà chẳng chứng minh được gì. Các lệnh đã chạy cũng không dùng để đánh giá bản mới được nữa, nên bốn tháng paper trading và tài khoản nhỏ phải làm lại.' },
        { id: 'giu', right: true, von: 0, text: 'Giữ nguyên hệ thống và luật, chạy tiếp theo tiêu chí đã viết', why: 'So cùng kỳ, lệnh thật kém paper trading 0,2 điểm, vẫn trong mốc 0,3 của sách (tr. 148), nên khâu khớp lệnh ổn. Phần tụt còn lại có ở cả hai bên, tức là do hai tháng này. Mới 35 lệnh thì chưa phân biệt được xui với hỏng, và bạn viết sẵn ngưỡng dừng là để dùng cho lúc này.' },
      ],
    },
    {
      id: 'x06-mua-hai-lan', bai: [39], tom: 'Khởi động lại xong thì mua thêm lần nữa',
      text: 'Hệ thống sập hai phút khi đang giữ 1 hợp đồng, rồi tự khởi động lại. Vừa chạy lại, nó mua thêm 1 hợp đồng nữa. Hệ thống ghi là đang giữ 1, còn công ty chứng khoán ghi 2. Uptime cả tháng vẫn là 99,6%. Bạn làm gì?',
      options: [
        { id: 'dong-bo', right: true, von: 0, text: 'Đóng bớt 1, và từ nay cứ khởi động lại là phải hỏi công ty chứng khoán', why: 'Khi sập, hệ thống quên sạch nên tưởng mình chưa giữ gì. Số ở công ty chứng khoán mới là số thật. Chạy tài khoản nhỏ chính là để những lỗi như vậy lộ ra lúc mỗi lệnh mới có 1 hợp đồng.' },
        { id: 'ke', von: -15, text: 'Bỏ qua, vì thừa một hợp đồng không đáng bao nhiêu và uptime vẫn trên 99%', why: 'Khi chạy 80 hợp đồng thì lần sập sau sẽ thừa 80, giá đi ngược 1,9 điểm là mất hơn 15 triệu. Uptime chỉ cho biết hệ thống có chạy hay không, chứ không cho biết nó đang chạy sai.' },
        { id: 'bo-canh', von: -6, text: 'Bỏ phần tự khởi động lại, từ nay sập thì bật lại bằng tay', why: 'Bật bằng tay thì hệ thống vẫn quên y như vậy. Khác mỗi chỗ là vị thế nằm đó không ai trông lâu hơn.' },
        { id: 'tu-can', von: -6, text: 'Để yên, tới lệnh bán kế tiếp hệ thống sẽ tự cân lại', why: 'Hệ thống tưởng đang có 1 nên chỉ bán 1, rồi coi như đã hết. Hợp đồng còn lại không có trong sổ của nó, nên giá có đi ngược cũng không ai cắt lỗ.' },
      ],
    },
    {
      id: 'x06-len-von', bai: [39], tom: 'Từ 1 lên 80 hợp đồng',
      text: 'Tài khoản nhỏ chạy mỗi lệnh 1 hợp đồng và đạt mọi tiêu chí. Kế hoạch giao dịch thật là 80 hợp đồng mỗi lệnh, dùng [[lenhthitruong|market order]]. Lúc có tín hiệu, ở mức giá tốt nhất thường chỉ có chừng 10 hợp đồng chờ sẵn. Bạn tăng vốn thế nào?',
      options: [
        { id: 'thang', von: -14, text: 'Lên thẳng 80, vì mọi tiêu chí đều đã đạt', why: 'Các tiêu chí đó được đo với lệnh 1 hợp đồng, lúc nào cũng khớp gọn ở mức giá tốt nhất. Với lệnh 80 thì 70 hợp đồng phải khớp ở những mức giá xấu hơn. Đắt thêm 0,4 điểm mỗi hợp đồng là mất 2,8 triệu một lệnh, năm lệnh mất 14 triệu.' },
        { id: 'nhan', von: -8, text: 'Lên thẳng 80, và nhân mức slippage đã đo lên để dự phòng', why: 'Slippage không tăng đều theo khối lượng lệnh. Nó gần như đứng yên trong 10 hợp đồng đầu, rồi nhảy vọt tùy order book dày hay mỏng, mà độ dày đó thì bạn chưa đo lần nào. Ba lệnh đầu mất hơn 8 triệu bạn mới biết phần dự phòng không đủ.' },
        { id: 'tung-nac', right: true, von: 0, text: 'Lên 5, rồi 20, rồi 80, ở mỗi mức đo lại đủ 30 lệnh', why: 'Có những giả định chỉ kiểm tra được khi vốn lớn (tr. 147). Tăng từng mức thì khoản mất thêm lộ ra lúc còn nhỏ, và nếu mức nào lệch quá thì bạn quay về mức trước đó.' },
        { id: 'cho-them', von: -9, text: 'Ở lại mức 1 hợp đồng thêm ba tháng nữa cho thật chắc', why: 'Ba tháng nữa bạn biết rõ hơn về lệnh 1 hợp đồng, nhưng vẫn chưa biết gì về lệnh 80 hợp đồng. Bạn tốn 9 triệu tiền chờ mà vẫn thiếu đúng con số đang cần.' },
      ],
    },
  ],
  khiThang: 'Thuật toán của bạn đã tới được ngày giao dịch thật, và con số nào trong báo cáo cũng dùng được. Ba con số đẹp nhất dọc đường là 14% out-of-sample, 13% của bản thứ sáu và 6 triệu sau 12 phiên, nhưng cả ba đều chưa chứng minh được gì.',
};
