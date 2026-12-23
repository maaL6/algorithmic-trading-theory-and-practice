// Id của vòng và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
// Mỗi vòng cũng là một câu ôn, nên "text" phải tự đủ nghĩa khi không có bảng minh họa đi kèm.
// Tiền mất tính theo một mức chung: vào lệnh sai thì mỗi hợp đồng mất 30 điểm, tức 3 triệu đồng.
export default {
  ten: 'Một tuần đi theo khối ngoại',
  phut: 6,
  moDau: [
    'Desk của bạn có 100 triệu đồng và một thuật toán giao dịch hợp đồng [[vn30|VN30]] theo [[khoingoai|khối ngoại]]. Mỗi lệnh 2 hợp đồng, [[catlo|stop-loss]] đặt cách giá vào 30 [[diem|điểm]], nên một lệnh sai mất 2 × 30 × 100.000 = 6 triệu đồng. Để dễ tính, trận này coi như lệnh nào vào vì đọc nhầm số liệu cũng chạm stop-loss.',
    'Từ thứ Hai tới thứ Sáu, mỗi ngày sẽ có một con số mà ai đó muốn bạn tin.',
  ],
  von: { dau: 100, dat: 80, donVi: 'triệu đồng' },
  vong: [
    {
      id: 'x11-o-dung-hinh', bai: [57], tom: 'Ba ô dữ liệu, chỉ một ô còn cập nhật',
      text: '11 giờ 20 sáng thứ Hai. Thuật toán của bạn đọc số liệu từ một cổng dữ liệu miễn phí. Ô khối ngoại vẫn cập nhật, nhưng bảng giá 30 cổ phiếu thì trống trơn, còn ô chỉ số thế giới đứng yên từ tối thứ Sáu. Luật vào lệnh cần đủ cả ba ô, và mỗi lệnh sai mất 6 triệu. Bạn cho thuật toán làm gì?',
      options: [
        { id: 'dung', right: true, von: 0, text: 'Ngừng vào lệnh mới và báo để bạn đi tìm nguồn khác', why: 'Luật cần ba con số mà lúc này chỉ có một con số đúng. Bỏ lỡ một lệnh thì bạn không mất vốn. Cổng dữ liệu miễn phí không cam kết gì với ai, nên thuật toán phải tự phát hiện ô nào đã lâu không cập nhật.' },
        { id: 'so-0', von: -6, text: 'Coi ô trống là số 0 rồi cho thuật toán chạy tiếp', why: 'Với thuật toán, số 0 nghĩa là giá không đổi, tức là một câu trả lời hẳn hoi. Nó sẽ vào lệnh dựa trên một thông tin không có thật, và lệnh đó mất 6 triệu.' },
        { id: 'toi-qua', von: -12, text: 'Lấy số hôm thứ Sáu điền vào hai ô hỏng, vì chắc cũng không chênh bao nhiêu', why: 'Cách này còn khó phát hiện hơn là để trống, vì ô nào cũng có số nên trông vẫn bình thường. Sáng một lệnh, chiều một lệnh, cả hai đều dựa vào giá của tuần trước, nên bạn mất 12 triệu.' },
        { id: 'mot-o', von: -6, text: 'Bỏ hai điều kiện bị hỏng, chỉ vào lệnh theo ô khối ngoại', why: 'Luật có ba điều kiện mà bỏ đi hai thì đã thành một luật khác, và chưa ai backtest luật đó cả. Lệnh đầu tiên của nó mất 6 triệu.' },
      ],
    },
    {
      id: 'x11-sang-thang', bai: [57, 58], tom: 'Hợp đồng tháng 3 về 0 sau ngày đáo hạn',
      text: 'Thứ Ba. Vừa qua [[daohan|ngày đáo hạn]] của tháng 3, số hợp đồng tháng 3 mà khối ngoại giữ đã từ 9.200 về 0. Cùng lúc đó, số hợp đồng tháng 4 của họ tăng từ 3.100 lên 11.900, còn hai kỳ hạn xa cộng lại vẫn là 800. Đồng nghiệp gọi cho bạn: “Tây xả sạch rồi, short đi!” Bạn hiểu mấy con số này thế nào?',
      options: [
        { id: 'doi-thang', right: true, von: 0, text: 'Họ chuyển sang hợp đồng tháng 4, tổng cộng chỉ giảm 400 hợp đồng', why: 'Trước đó họ giữ 9.200 + 3.100 + 800 = 13.100 hợp đồng, bây giờ là 11.900 + 800 = 12.700. Hợp đồng tháng 3 hết hạn thì tự về 0, nên bạn phải cộng đủ các kỳ hạn mới biết họ còn ở lại hay không.' },
        { id: 'xa', von: -6, text: 'Họ bán hết 9.200 hợp đồng, nên short hai hợp đồng theo họ', why: 'Dòng tháng 3 về 0 vì kỳ hạn đó đã kết thúc. Nhìn riêng dòng này thì giống như họ rút hết, nhưng tổng số hợp đồng gần như không đổi. Lệnh short này không có lý do gì và mất 6 triệu.' },
        { id: 'mua-them', von: -12, text: 'Họ vừa mua thêm 8.800 hợp đồng tháng 4, nên long gấp đôi bình thường', why: 'Phần tăng thêm ở tháng 4 chính là phần chuyển từ tháng 3 sang. Bạn long bốn hợp đồng theo một tín hiệu không có thật, nên mất 4 × 3 = 12 triệu.' },
      ],
    },
    {
      id: 'x11-hai-gio-khac-nhau', bai: [58], tom: 'Backtest bằng số lúc 15:10, chạy thật bằng số lúc 14:00',
      text: 'Thứ Tư. Bạn có một luật mới: lúc 14:00, nếu khối ngoại đang mua ròng trên 0,8% giá trị giao dịch cả sàn thì long. [[kiemthu|Backtest]] ra lãi 35% một năm. Nhưng rồi bạn phát hiện file dữ liệu lịch sử mỗi ngày chỉ có một con số, ghi lúc 15:10. Mỗi lệnh sai mất 6 triệu. Bạn làm gì trước khi cho thuật toán chạy?',
      options: [
        { id: 'tu-ghi', right: true, von: 0, text: 'Chưa chạy. Từ hôm nay tự lưu con số lúc 14:00, đủ dài rồi backtest lại', why: 'Backtest đã vào lệnh lúc 14:00 bằng con số của 15:10, tức là biết trước hơn một tiếng. Đây là look-ahead bias, nên mức lãi 35% không nói lên điều gì về luật bạn định chạy. Chờ thì chậm, nhưng không mất vốn.' },
        { id: 'cung-dau', von: -12, text: 'Chạy luôn, vì con số lúc 14:00 và con số cuối ngày thường cùng dấu', why: 'Có thể là cùng dấu, nhưng luật lại hỏi con số có vượt 0,8% hay không. Nó có thể chỉ vượt ngưỡng trong nửa tiếng cuối, hoặc vượt rồi lại tụt xuống sau khi thuật toán đã vào lệnh. Hai lệnh đầu đều không giống backtest và mất 12 triệu.' },
        { id: 'giam-nua', von: -12, text: 'Cho chạy, nhưng chỉ kỳ vọng lãi 17% để trừ hao phần sai lệch', why: 'Một con số sai mà chia đôi thì vẫn sai. Chưa ai biết luật này lãi hay lỗ khi dùng con số lúc 14:00. Hai lệnh đầu mất 12 triệu.' },
        { id: 'doi-gio', von: -6, text: 'Chuyển giờ vào lệnh sang 14:40 cho gần lúc có số chính thức hơn', why: '14:40 vẫn sớm hơn 15:10, nên backtest vẫn biết trước tương lai. Lệnh đầu tiên đã mất 6 triệu.' },
      ],
    },
    {
      id: 'x11-nguong-cu', bai: [59], tom: 'Ba tháng không có tín hiệu nào',
      text: 'Thứ Năm. Bạn có một luật long khi khối ngoại mua ròng trên 300 tỷ, viết từ hồi cả sàn giao dịch 25.000 tỷ mỗi phiên. Bây giờ cả sàn chỉ còn 15.000 tỷ, và ba tháng liền thuật toán không vào lệnh nào, trong khi tháng nào cũng tốn 1 triệu tiền server và dữ liệu. Bạn sửa ngưỡng này thế nào?',
      options: [
        { id: 'phan-tram', right: true, von: 0, text: 'Đổi thành 1,2% của cả sàn, hiện giờ là 180 tỷ, rồi backtest lại', why: '300 ÷ 25.000 = 1,2%. Nếu giữ tỷ lệ này thì ngưỡng sẽ tự thay đổi theo quy mô thị trường: 1,2% của 15.000 tỷ là 180 tỷ. Luật đã đổi thì phải backtest lại từ đầu.' },
        { id: 'ha-dan', von: -12, text: 'Hạ ngưỡng dần dần cho tới khi thuật toán vào lệnh trở lại', why: 'Làm vậy là chọn ngưỡng để thuật toán có việc làm, chứ không xét xem con số đó lớn hay nhỏ so với thị trường. Hạ xuống tới 40 tỷ thì gần như ngày nào cũng có lệnh, và hai lệnh đầu mất 12 triệu.' },
        { id: 'mot-phan-ba', von: -3, text: 'Đổi thành 2% của cả sàn, vì 300 tỷ bây giờ bằng chừng đó', why: '2% của 15.000 tỷ vẫn là 300 tỷ, nên thuật toán lại đứng im thêm ba tháng và tốn 3 triệu tiền server, dữ liệu. Khi thị trường lớn lại như cũ, ngưỡng sẽ thành 500 tỷ, còn khó đạt hơn cả lúc viết luật.' },
        { id: 'giu', von: -3, text: 'Để nguyên, vì luật đã backtest rồi thì không nên sửa', why: 'Ngưỡng 300 tỷ được backtest khi thị trường lớn hơn bây giờ nhiều. Để nguyên thì bạn không vào lệnh sai, nhưng thêm ba tháng đứng im là thêm 3 triệu tiền server và dữ liệu.' },
      ],
    },
    {
      id: 'x11-bay-muoi-ba', bai: [59, 58], tom: 'Đúng 73% số phiên',
      text: 'Thứ Sáu. Đồng nghiệp của bạn xem lại 500 phiên và thấy một điều: nếu lúc 10:48 con số [[luyke|lũy kế]] của khối ngoại đang âm thì cuối phiên thường cũng âm, đang dương thì cuối phiên thường cũng dương, đúng 73% số phiên. Anh ấy muốn dựa vào đó để vào mỗi lệnh 6 hợp đồng, nghĩa là sai một lệnh thì mất 18 triệu. Bạn hỏi câu gì trước?',
      options: [
        { id: 'ngau-nhien', right: true, von: 0, text: 'Nếu là một đường ngẫu nhiên thì trùng dấu bao nhiêu phần trăm?', why: 'Cũng khoảng 73%. Tới 10:48 thì phiên đã qua gần một nửa, nên gần một nửa con số cuối phiên đã nằm sẵn trong đó. Hơn nữa thuật toán kiếm tiền từ giá, nên cái cần đo là giá chạy thế nào từ 10:48 tới cuối phiên.' },
        { id: 'vao', von: -18, text: 'Không cần hỏi gì, 500 phiên mà đúng 73% là đủ để vào lệnh', why: '500 phiên chứng minh rất chắc chắn một điều không giúp bạn kiếm tiền: dòng tiền nửa đầu ngày là một phần của dòng tiền cả ngày. Lệnh 6 hợp đồng đầu tiên mất 18 triệu.' },
        { id: 'bon', von: -12, text: 'Mình vào từ từ được không, bắt đầu với 4 hợp đồng thôi?', why: 'Hỏi như vậy là đã coi 73% là lợi thế rồi. Vào ít hợp đồng hơn chỉ làm khoản lỗ nhỏ đi: 4 × 3 = 12 triệu.' },
        { id: 'gio-khac', von: -6, text: 'Nếu đợi tới 14:00 thì tỷ lệ đúng có lên trên 80% không?', why: 'Có, nhưng đường ngẫu nhiên lúc đó cũng lên tới khoảng 88%. Càng gần cuối phiên thì càng dễ đoán con số cuối phiên âm hay dương, mà giá thì càng còn ít chỗ để chạy. Lệnh vào lúc 14:00 vẫn mất 6 triệu.' },
      ],
    },
  ],
  khiThang: 'Trong cả năm tình huống, cách làm đúng đều là chưa vào lệnh vội, và desk còn tiền là nhờ những lần bạn chịu chờ như vậy. Từ giờ, gặp con số nào bạn cũng nên hỏi ba câu: nó cộng những gì, mấy giờ mới có, và lớn hay nhỏ so với cả thị trường.',
  khiThua: 'Hầu hết các con số trong tuần đều đúng, chỉ là chúng trả lời một câu khác với câu mà thuật toán đang hỏi.',
};
