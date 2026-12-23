// Tình huống dựng. Nhóm và người đều bịa, tên mượn từ truyện cổ. so: dấu hiệu thứ mấy trong bảy dấu hiệu của sách.
// dang: đáng nghi nhưng không nằm trong bảy dấu hiệu, nên nghi thì không tính là nhầm. Bản tiếng Anh ở ho-so.en.js, cùng id.
export const DAU_HIEU = [
  { so: 1, ten: 'Khoe thắng 100%', trang: '204', y: 'Không ai giao dịch thật mà chưa từng thua lệnh nào.' },
  { so: 2, ten: 'Né đưa sao kê đầy đủ', trang: '204', y: 'Họ chỉ khoe vài lệnh lãi.', cau: 'saoke' },
  { so: 3, ten: 'Báo lệnh sau khi giá đã chạy', trang: '205–206', y: 'Giá ghi trong tin là mức giá đã qua rồi.' },
  { so: 4, ten: 'Đăng bài dồn dập, lúc nào cũng lãi', trang: '206', y: 'Họ muốn người xem luôn có cảm giác tiền đang về.' },
  { so: 5, ten: 'Kéo vào nhóm kín, thu phí, nhận ủy thác', trang: '206', y: 'Đây là chỗ bạn mất tiền. Sách ước tính 95% tài khoản trong nhóm kín là giả.' },
  { so: 6, ten: 'Bị hỏi khó thì công kích cá nhân', trang: '206–207', y: 'Các tài khoản phụ hùa theo để trông như số đông.', cau: 'tre' },
  { so: 7, ten: 'Hỏi về code thì lảng', trang: '207', y: 'Người viết bot thật có thể trả lời câu này trong một phút.', cau: 'code' },
];

export const CHAT = [
  { id: 'm1', gio: '9:14', ai: 'Thầy Cuội', chu: 'Đã SHORT ở 1.699,3! Đang lãi 5 điểm, bot vào lệnh trước cả thị trường.', so: 3 },
  { id: 'm2', gio: '9:20', ai: 'Tấm', chu: 'Cho em hỏi phiên chiều mở lúc mấy giờ ạ?', loi: 'Đây là câu hỏi bình thường của người mới.' },
  { id: 'm3', gio: '9:41', ai: 'Thầy Cuội', chu: 'Tuần này thắng 23/23 lệnh. Từ ngày lập nhóm tới giờ, bot chưa thua lệnh nào.', so: 1 },
  { id: 'm4', gio: '10:30', ai: 'Thầy Cuội', chu: '9:45 đang lãi. 10:00 vẫn lãi. 10:15 vẫn lãi. 10:30 vào lệnh mới, lại lãi! Cứ 15 phút là có tiền về, cả nhà nhớ bật thông báo.', so: 4 },
  { id: 'm5', gio: '10:52', ai: 'Thạch Sanh', chu: 'Hôm nay mình vào muộn nên lỗ mất 2 điểm, buồn ghê.', loi: 'Một người kể thật chuyện mình bị lỗ. Người này không mời chào gì, có khi cũng là nạn nhân.' },
  { id: 'm6', gio: '11:05', ai: 'Thầy Cuội', chu: 'Phòng VIP còn 3 chỗ, nhắn riêng để vào nhóm kín, phí 3 triệu một tháng. Ai bận thì ủy thác từ 200 triệu, thầy giao dịch hộ.', so: 5 },
  { id: 'm7', gio: '11:12', ai: 'Tấm', chu: 'App của em sáng nay hơi chậm, có ai bị giống vậy không?', loi: 'Đây là chuyện kỹ thuật thường gặp.' },
];

export const LUOT = 4;
export const CAU = {
  ai: { hoi: 'Bot của thầy dùng công nghệ gì ạ?', dap: [{ id: 'a-ai', ai: 'Thầy Cuội', chu: 'AI, machine learning, neural network, market sentiment, có đủ cả!', loi: 'Đáng nghi, vì mấy từ này hay được dùng để dụ người mới (tr. 204). Nhưng ai cũng có thể nói những từ nghe oai như vậy, nên sách không tính vào bảy dấu hiệu.', dang: true }] },
  saoke: { hoi: 'Cho em xin sao kê đầy đủ của tháng trước ạ.', dap: [{ id: 'a-saoke', ai: 'Thầy Cuội', chu: 'Sao kê là bí mật của thầy. Em xem tạm ba ảnh lệnh lãi này nhé.', so: 2 }] },
  lai: { hoi: 'Một tháng lãi được bao nhiêu ạ?', dap: [{ id: 'a-lai', ai: 'Thầy Cuội', chu: 'Chịu khó theo thì gấp đôi vốn. Bot tự cắt hết rủi ro rồi, em đừng lo.', loi: 'Rất đáng nghi. Trò lừa nào kiểu này cũng hứa kiếm tiền nhanh mà không có rủi ro (tr. 207), dù sách không tính đó là một dấu hiệu riêng.', dang: true }] },
  tre: { hoi: 'Sao tin luôn tới sau khi giá đã chạy xong ạ?', dap: [{ id: 'a-tre', ai: 'Thầy Cuội', chu: 'Nghèo mà còn hay soi. Kiểu như em thì cả đời không khá lên được.', so: 6 }, { id: 'a-tre2', ai: 'Sọ Dừa', chu: 'Không tin thì ra khỏi nhóm đi, đừng làm phiền thầy!', so: 6 }] },
  anh: { hoi: 'Thầy có ảnh chụp lệnh thắng không ạ?', dap: [{ id: 'a-anh', ai: 'Thầy Cuội', chu: 'Đây, năm ảnh của sáng nay, ảnh nào cũng xanh.', loi: 'Đáng nghi, vì chỉ toàn lệnh lãi. Nhưng bạn xin ảnh đẹp thì họ đưa ảnh đẹp. Phải xin sao kê đầy đủ thì mới thấy họ né.', dang: true }] },
  code: { hoi: 'Bot tính tín hiệu bằng giá đóng nến hay giá đang chạy? Thầy cho em xem hàm đó được không?', dap: [{ id: 'a-code', ai: 'Thầy Cuội', chu: 'Thuật toán độc quyền, nói ra em cũng không hiểu đâu.', so: 7 }] },
};
export const DONG = [...CHAT, ...Object.values(CAU).flatMap((c) => c.dap)];
export const dongHien = (hoi) => [...CHAT, ...hoi.flatMap((k) => CAU[k].dap)];
export const timDuoc = (danh) => [...new Set(DONG.filter((d) => d.so && danh.includes(d.id)).map((d) => d.so))].sort();
export const batNham = (danh) => DONG.filter((d) => !d.so && !d.dang && danh.includes(d.id)).length;

export const BOM = [
  { ai: 'Bờm', chu: 'Tháng 11 mình lỗ 4,2 triệu. Sao kê đầy đủ 61 lệnh ở file đính kèm, trong đó có 29 lệnh lỗ.' },
  { ai: 'Bờm', chu: 'Sổ tay này ghi cách viết code. Mình không báo lệnh mua bán, vì mình không có giấy phép tư vấn.' },
  { ai: 'Cám', chu: 'Backtest của anh cho khớp ngay ở giá đóng nến vừa tạo ra tín hiệu, như vậy là bị look-ahead bias rồi.' },
  { ai: 'Bờm', chu: 'Bạn nói đúng. Mình sửa lại rồi, lãi backtest giảm một nửa. Mình đã đăng bản mới.' },
  { ai: 'Cám', chu: 'Em gửi anh 200 triệu nhờ chạy hộ được không?' },
  { ai: 'Bờm', chu: 'Không được đâu. Muốn giao tiền thì bạn nên tìm công ty quản lý quỹ có giấy phép.' },
];
