// Chữ của tám câu nói và bảng 14 bias. mo-phong.js chỉ giữ id và loại; bản tiếng Anh ở chu.en.js phải giữ đúng khóa và thứ tự này.
export const CAU = {
  neo: ['“Đầu năm giá 90.000, giờ còn 60.000 thì quá rẻ.”', 'Anchoring (bám vào con số cũ). Giá cũ không cho biết hôm nay cổ phiếu đáng bao nhiêu. Tính lại từ lợi nhuận hiện giờ là sửa được.'],
  dau: ['“Tôi biết tin xấu rồi. Nhưng bán bây giờ là lỗ thật, đau lắm.”', 'Loss aversion (sợ nhận lỗ). Người nói không thiếu thông tin, nên phải có mức cắt lỗ đặt sẵn mới giúp được.'],
  so: ['“Lần trước vào lệnh bị lỗ. Giờ luật báo mua tôi cũng không dám.”', 'Regret aversion (sợ phải hối tiếc). Biết là nên theo luật mà vẫn không bấm được, nên hãy để thuật toán đặt lệnh.'],
  khen: ['“Bài khen mã này tôi lưu hết. Bài chê thì tôi lướt qua.”', 'Confirmation bias (chỉ tìm tin hợp ý). Bắt mình đọc đủ hai phía thì sẽ thấy ngay phần đã bỏ sót.'],
  lai: ['“Tiền này là lãi tháng trước, đánh liều cũng được.”', 'Mental accounting (chia tiền thành nhiều túi trong đầu). Lãi hay gốc thì mất 10 triệu vẫn là mất 10 triệu, cứ gộp chung vào một sổ là thấy.'],
  'thua-ke': ['“Cổ phiếu này ông tôi để lại. Triển vọng kém mấy tôi cũng giữ.”', 'Endowment bias (quý thứ mình đang có). Số liệu đã rõ mà vẫn không nỡ bán. Cần viết sẵn luật: triển vọng xấu tới mức nào thì bán.'],
  thang: ['“Ba lệnh thắng chưa nói lên gì, tôi biết. Nhưng đang hên, phải vào gấp năm.”', 'Overconfidence (quá tự tin). Người nói đã biết số liệu mà vẫn làm. Đặt trần cho khối lượng mỗi lệnh thì khỏi phải tranh cãi.'],
  chat: ['“Cả tuần ai cũng nhắc mã này, chắc nó hay tăng.”', 'Availability bias (thứ gì dễ nhớ thì tưởng là hay xảy ra). Được nhắc nhiều không có nghĩa là tăng nhiều. Đếm lại số phiên tăng là biết.'],
};
export const LOAI = { gn: 'Belief perseverance', xl: 'Processing error', cx: 'Emotional bias' };
// Đủ 14 bias trong sách: tên, biểu hiện, trang.
export const BIAS = [
  ['Conservatism bias', 'Thị trường đã đổi mà vẫn giữ quan điểm cũ', '78'],
  ['Confirmation bias', 'Chỉ tìm tin ủng hộ khoản mình đang giữ', '78'],
  ['Illusion of control', 'Giao dịch quá nhiều vì tưởng mình điều khiển được kết quả', '79'],
  ['Hindsight bias', 'Nhớ lại thành “tôi đã đoán đúng từ đầu”', '79'],
  ['Anchoring', 'Bám vào con số biết đầu tiên', '80'],
  ['Mental accounting', 'Tách tiền lãi khỏi tiền gốc rồi đem đánh liều', '80'],
  ['Framing', 'Hỏi cách khác thì trả lời khác', '80'],
  ['Availability bias', 'Thứ gì dễ nhớ thì tưởng là hay xảy ra', '81'],
  ['Loss aversion', 'Ôm lỗ chờ về hòa vốn, nhưng có lãi thì bán quá sớm', '82'],
  ['Overconfidence', 'Coi nhẹ rủi ro và kỳ vọng lãi quá cao', '82'],
  ['Self-control bias', 'Không để dành đủ, rồi đánh liều để bù lại', '82'],
  ['Status quo bias', 'Danh mục không còn phù hợp mà vẫn để nguyên', '82'],
  ['Endowment bias', 'Thấy thứ mình đang giữ quý hơn giá trị thật', '83'],
  ['Regret aversion', 'Quá thận trọng vì từng lỗ, hoặc theo đám đông cho yên tâm', '83'],
];
