// Id của vòng và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
// Mỗi vòng cũng là một câu ôn, nên "text" phải tự đủ nghĩa khi không có bảng minh họa đi kèm.
export default {
  ten: 'Tuần chốt tham số',
  phut: 9,
  moDau: [
    'Thuật toán của desk đã có lãi ở lần backtest đầu tiên. Bạn có 100 triệu đồng để tối ưu nó, kiểm tra nó, rồi quyết định có cho giao dịch thật hay không.',
    'Trong đội, ai cũng có một con số đẹp muốn khoe. Việc của bạn là xem con số nào sẽ còn đúng khi gặp giá mới.',
  ],
  von: { dau: 100, dat: 80, donVi: 'triệu đồng' },
  vong: [
    {
      id: 'x05-thuoc', bai: [34], tom: 'Đổi objective function sau khi đã thấy kết quả',
      text: 'Tuần trước cả đội đã chốt [[hammuctieu|objective function]] là lãi chia cho [[mdd|max drawdown]]. Nay có kết quả của ba cặp [[thamso|tham số]]: cặp A lãi 64%, max drawdown 20%; cặp B lãi 48%, max drawdown 12%; cặp C lãi 30%, max drawdown 6%. Giờ đội muốn đổi sang xếp hạng theo lãi “cho dễ hiểu”. Desk sắp giao 50 triệu đồng cho một cặp. Bạn chọn cặp nào?',
      options: [
        { id: 'a', von: -10, text: 'Cặp A, vì lãi cao nhất và ai cũng hiểu', why: 'Nếu được đổi cách chấm sau khi đã thấy kết quả thì cặp nào cũng có cách để đứng đầu. Khi max drawdown lặp lại, cặp A lấy của bạn 20% của 50 triệu, tức là 10 triệu.' },
        { id: 'b', von: -6, text: 'Cặp B, vì nằm ở giữa nên hai phe đều chịu được', why: 'Nằm ở giữa không phải là một tiêu chí. Cặp B chỉ được 48 ÷ 12 = 4 điểm, kém cặp C, và khi max drawdown lặp lại thì mất 6 triệu.' },
        { id: 'c', right: true, von: -3, text: 'Cặp C, theo objective function đã chốt', why: 'Cặp C được 30 ÷ 6 = 5 điểm, còn B được 4 điểm và A được 3,2 điểm. Objective function có chốt trước khi thấy kết quả thì mới giữ được bạn khỏi chọn theo ý thích. Khi max drawdown lặp lại, cặp C mất 3 triệu.' },
        { id: 'them', von: -7, text: 'Tính thêm vài chỉ số khác, cặp nào được nhiều chỉ số ủng hộ thì lấy', why: 'Mỗi chỉ số mới lại mở thêm một cuộc tranh cãi, trong khi objective function đã chốt từ tuần trước. Cuối cùng cả đội thỏa hiệp ở cặp B: mất 6 triệu khi max drawdown lặp lại, cộng thêm 1 triệu tiền công.' },
      ],
    },
    {
      id: 'x05-muoi-nghin', bai: [34], tom: 'Bốn tham số, mười nghìn bộ',
      text: 'Thuật toán có 4 tham số, mỗi tham số có 10 giá trị cần thử. Mỗi lần backtest trên ba năm giá tốn 1.500 đồng tiền thuê máy. Bạn đã thử đổi từng tham số một: với hai tham số đầu, lãi thay đổi từ 4% tới 30%, còn với hai tham số sau, lãi nhích chưa tới 1%. Bạn còn 180.000 đồng tiền máy và một đêm. Bạn làm gì tiếp?',
      options: [
        { id: 'luoi', von: -15, text: 'Xin thêm tiền để chạy grid search qua hết mọi bộ cho chắc', why: 'Hết mọi bộ là 10 × 10 × 10 × 10 = 10.000 lần chạy, tức 15 triệu đồng, mà phần lớn đổ vào hai tham số gần như không ảnh hưởng tới lãi. Hơn nữa, càng thử nhiều thì bộ đẹp nhất càng dễ là bộ gặp may.' },
        { id: 'uu-tien', right: true, von: 0, text: 'Thử đủ 100 cặp của hai tham số đầu, giữ nguyên hai tham số sau', why: '10 × 10 = 100 lần chạy, hết 150.000 đồng, vừa với số tiền còn lại. Bạn đang dồn sức cho tham số có ảnh hưởng lớn, giống cách priority parameter search làm (tr. 126). Có thể bạn sẽ bỏ lỡ một bộ mà hai tham số sau chỉ có ích khi đổi cùng lúc với hai tham số đầu, nhưng rủi ro này bạn đã biết trước.' },
        { id: 'ba-thang', von: -8, text: 'Thử 100 cặp đó nhưng chỉ trên ba tháng gần nhất cho rẻ', why: 'Đúng là rẻ hơn mười hai lần, nhưng ba tháng thường chỉ có một market regime. Cặp tham số hợp với ba tháng đó, sang regime khác thì hỏng, và desk lỗ 8 triệu trước khi kịp dừng.' },
      ],
    },
    {
      id: 'x05-so-luat', bai: [35], tom: 'Dừng ở bản có mấy luật',
      text: 'Bạn có bốn phiên bản của một thuật toán. [[sharpe|Sharpe]] trên training set và trên validation set lần lượt là: bản 2 luật 0,9 và 0,8; bản 4 luật 1,3 và 1,2; bản 7 luật 1,7 và 0,7; bản 10 luật 2,1 và 0,1. Với khối lượng lệnh của desk, mỗi 0,1 Sharpe tương đương 1 triệu đồng một năm. Bạn giữ bản nào?',
      options: [
        { id: 'muoi', von: -11, text: 'Bản 10 luật, vì điểm training cao nhất', why: 'Điểm training gần như luôn tăng khi thêm luật, nên nó không báo cho bạn biết lúc nào phải dừng. Trên phần giá chưa dùng để tối ưu, bản này kém bản 4 luật 1,1 điểm, tức 11 triệu một năm.' },
        { id: 'bay', von: -5, text: 'Bản 7 luật, vì tổng hai điểm gần bằng bản 4 luật mà training đẹp hơn', why: 'Cộng 1,7 với 0,7 tức là để con số đã được tối ưu cho đẹp che bớt con số đáng tin. Nếu chỉ nhìn validation set, bản này kém bản 4 luật 0,5 điểm, tức 5 triệu.' },
        { id: 'bon', right: true, von: 0, text: 'Bản 4 luật, vì tốt đều trên cả hai tập', why: 'Từ 2 lên 4 luật thì cả hai điểm cùng tăng. Từ đó trở đi điểm training vẫn tăng mà điểm validation lại giảm, dấu hiệu cho thấy các luật mới chỉ học thuộc noise (tr. 130–131).' },
        { id: 'hai', von: -4, text: 'Bản 2 luật, vì càng ít luật thì càng an toàn', why: 'Bản này đang bị underfit. Hai luật tiếp theo làm cả hai điểm cùng tăng, nên bỏ chúng đi là mất 0,4 điểm, khoảng 4 triệu một năm.' },
      ],
    },
    {
      id: 'x05-nam-cap', bai: [34, 35], tom: 'Mỗi thứ trong tuần một cặp tham số',
      text: 'Dùng một cặp tham số chung cho cả tuần, thuật toán lãi 27% khi chạy in-sample. Đồng nghiệp tối ưu riêng cho từng thứ, từ thứ Hai tới thứ Sáu mỗi ngày một cặp, và lãi in-sample tăng lên 41%. Bạn đưa bản nào sang chạy out-of-sample?',
      options: [
        { id: 'nam', von: -12, text: 'Bản năm cặp, vì 41% hơn hẳn 27%', why: 'Dùng năm cặp là năm lần được chọn con số đẹp nhất, mà mỗi lần chỉ dựa trên một phần năm dữ liệu. Kết quả in-sample chắc chắn đẹp hơn, nhưng sang out-of-sample thì rất hay hỏng: trên 600 thị trường mô phỏng của web, 60% số lần lãi mỗi năm không giữ nổi một nửa.' },
        { id: 'nam-phang', von: -8, text: 'Bản năm cặp, nhưng thứ nào cũng lấy giữa vùng ổn định cho chắc', why: 'Vùng ổn định đỡ hơn đỉnh nhọn một chút, nhưng bạn vẫn chọn năm lần thay vì một lần. Thử trên 600 thị trường mô phỏng, cách này không đạt 51% số lần, còn dùng một cặp chung thì chỉ từ 32% tới 38%.' },
        { id: 'mot', right: true, von: 0, text: 'Bản một cặp, vì chưa ai nói được các thứ khác nhau ở đâu', why: 'Trên 600 thị trường mô phỏng của web, một cặp chung không đạt ở bước out-of-sample từ 32% tới 38% số lần, còn năm cặp thì tới 60%. Một cặp vẫn có thể hỏng, chỉ là ít hơn nhiều.' },
        { id: 'muoi', von: -15, text: 'Tách tiếp theo thị trường êm và thị trường biến động, thành mười cặp cho sát', why: 'Càng bám sát quá khứ thì càng học thuộc noise của quá khứ. Trong mô phỏng của web, mười cặp không đạt tới 76% số lần.' },
      ],
    },
    {
      id: 'x05-ly-do', bai: [35], tom: 'Lý do kiếm tiền vừa biến mất',
      text: 'Một luật của desk mua vào lúc 14 giờ 20, vì ngay trước giờ đó các công ty chứng khoán hay bán giải chấp cổ phiếu của những khách bị [[callmargin|margin call]] mà không nộp thêm tiền, làm giá bị đè xuống. Tuần rồi họ chuyển việc bán giải chấp này sang buổi sáng. Luật của bạn chưa lỗ, chỉ hòa vốn năm phiên liền. Bạn làm gì?',
      options: [
        { id: 'giu', von: -9, text: 'Cứ để chạy tiếp, chưa lỗ thì chưa có gì phải sửa', why: 'Lúc 14 giờ 20 không còn ai bị ép bán nữa, nên bạn đang mua mà chẳng có lý do gì. Phí giao dịch cứ ăn dần vào vốn, ba tháng mất khoảng 9 triệu.' },
        { id: 'do-gio', von: -7, text: 'Thử lại hết các giờ khác xem mua lúc nào thì có lãi', why: 'Thử hết các giờ trên giá quá khứ thì kiểu gì cũng ra một giờ đẹp. Lần này còn không có lý do nào đứng sau con số đó.' },
        { id: 'dung', right: true, von: -2, text: 'Dừng luật này, rồi xem buổi sáng có chuyện tương tự không', why: 'Khi đã ghi rõ vì sao luật có lãi, bạn cũng biết lúc nào nó hết đúng, sớm hơn nhiều so với đợi tài khoản lỗ (tr. 130). Chuyện buổi sáng là một giả thuyết mới, phải kiểm tra lại từ đầu. Dừng luật cũ thì mất 2 triệu tiền công đã bỏ vào nó.' },
      ],
    },
    {
      id: 'x05-mo-lai', bai: [36], tom: 'Không đạt out-of-sample rồi xin chạy lại',
      text: 'Thuật toán lãi 27% khi chạy in-sample, nhưng sang out-of-sample chỉ còn 1%. Đồng nghiệp sửa hai tham số rồi chạy lại trên đúng phần out-of-sample đó, lần này lãi 19%. Người đó xin bạn rót tiền. Bạn quyết định thế nào?',
      options: [
        { id: 'rot', von: -14, text: 'Rót 70 triệu, vì out-of-sample lãi 19% là đạt', why: 'Hai tham số vừa sửa được chọn chính vì chúng làm đẹp đoạn dữ liệu đó. Đoạn này giờ đã thành in-sample, nên 19% giống như điểm của một bài thi đã xem trước đáp án. Khi chạy tiền thật thì lỗ 20%, mất 14 triệu.' },
        { id: 'gop', von: -9, text: 'Gộp cả hai đoạn thành in-sample, tối ưu lại rồi rót', why: 'Gộp lại thì có thêm dữ liệu để tối ưu, nhưng không còn đoạn nào để kiểm tra. Rót tiền lúc này tức là bỏ qua hẳn bước out-of-sample.' },
        { id: 'giay', right: true, von: -2, text: 'Bỏ qua con số 19%, cho bản sửa chạy paper trading ba tháng', why: 'Chỉ có dữ liệu chưa xảy ra mới đánh giá công bằng được bản sửa này (tr. 136). Ba tháng tiền máy tốn 2 triệu. Nếu paper trading tốt thì chuyển sang tài khoản nhỏ, vẫn chưa tới lúc rót hết.' },
        { id: 'chay-lai', von: -5, text: 'Chạy lại phần out-of-sample thêm vài lần để kiểm tra con số 19%', why: 'Chạy lại thì cũng chỉ ra đúng con số cũ. Tệ hơn nữa là mỗi lần lại có người sửa thêm một tham số. Desk tốn thêm tiền máy, còn đoạn dữ liệu đó thì đã dùng rồi, không mới lại được.' },
      ],
    },
    {
      id: 'x05-nguong', bai: [36], tom: 'Tháng thứ tư, chạm ngưỡng dừng đã chốt',
      text: 'Bạn đã chốt trước: dừng khi drawdown vượt 1,5 lần [[mdd|max drawdown]] in-sample, tức 1,5 × 8% = 12%. Tài khoản bắt đầu với 60 triệu, lên 64 triệu vào cuối tháng 2, và nay còn 55,5 triệu. Thuật toán này đã đạt đủ các bước out-of-sample, paper trading và tài khoản nhỏ. Bạn làm gì?',
      options: [
        { id: 'dung', right: true, von: 0, text: 'Dừng để xem lại, vì drawdown đã là 13,3%', why: 'Drawdown tính từ đỉnh: (64 − 55,5) ÷ 64 = 13,3%, vượt mức 12%. Dừng lại chưa có nghĩa là thuật toán đã hỏng, chỉ là bạn cần biết lý do trước khi để thêm tiền ở đó.' },
        { id: 'von-goc', von: -3, text: 'Chạy tiếp, vì mới mất 7,5% nên chưa chạm ngưỡng', why: '7,5% là so với 60 triệu vốn ban đầu. Mức 8% in-sample được đo từ đỉnh, nên ở đây cũng phải so với đỉnh 64 triệu. Nếu đo từ vốn ban đầu thì tới khi còn 52,8 triệu bạn mới dừng, tức là mất thêm gần 3 triệu nữa.' },
        { id: 'nang', von: -11, text: 'Nâng ngưỡng lên 2 lần, vì nó đã đạt đủ các bước kiểm tra', why: 'Các bước đó chỉ nói về những gì đã qua. Lý do kiếm tiền vẫn có thể mất đi sau đó (tr. 137). Đã nâng được một lần thì lần sau bạn lại nâng tiếp. Tới lúc chịu dừng, desk đã mất thêm 11 triệu.' },
        { id: 'gap-doi', von: -15, text: 'Tăng gấp đôi khối lượng lệnh để gỡ lại cho nhanh', why: 'Nếu thuật toán đã hỏng thì khối lượng gấp đôi là lỗ gấp đôi. Bạn còn chưa biết vì sao nó thua mà đã đặt thêm tiền vào.' },
      ],
    },
  ],
  khiThang: 'Desk còn vốn vì bạn hiếm khi rót tiền theo con số đẹp nhất. Từ chương sau, thuật toán phải chạy với [[truotgia|slippage]], với những lệnh không khớp đủ và với tiền thật.',
};
