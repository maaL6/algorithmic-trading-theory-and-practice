// Chữ của file config giả và của các việc xử lý khi lộ key. Bản tiếng Anh ở chu.en.js, cùng khóa.
// Tên dòng (API_KEY, MAX_ROUND…) là tên biến nên giống nhau ở hai bản, nằm ở mo-phong.js.
// DONG: [giá trị, lời giải thích đứng ngay sau tên dòng].
export const DONG = {
  key: ['"GIA-7f21"', 'là nửa đầu của bộ key. Ai có thêm API_SECRET nữa là đăng nhập được.'],
  secret: ['"GIA-b93e"', 'là nửa còn lại của bộ key, chỉ máy của bạn mới được đọc.'],
  phien: ['"GIA-55c0"', 'là token bạn lấy sáng nay bằng OTP. Ai có nó thì đặt được lệnh mà không cần OTP nữa.'],
  tk: ['"GIA-0001"', 'là số tài khoản. Chỉ có số này thì không đặt được lệnh, nhưng đủ để ai đó gọi điện giả làm công ty chứng khoán.'],
  may: ['"vi-du.vn"', 'là địa chỉ server, có sẵn trong tài liệu công khai. Để trống thì code không biết kết nối vào đâu.'],
  ma: ['"VN30F1M"', 'là tên hợp đồng, ai cũng biết. Để trống thì code không biết giao dịch gì.'],
  lo: ['-3', 'là mức stop-loss. Để trống thì cộng tác viên sẽ chạy ra kết quả khác bạn.'],
  loi: ['4', 'là mức take-profit. Có nó thì cộng tác viên mới chạy ra kết quả giống bạn.'],
  vong: ['3', 'là số lần mở vị thế tối đa trong ngày. Có nó thì cộng tác viên mới chạy ra kết quả giống bạn.'],
};

// y: chuyện xảy ra khi kẻ lạ còn đặt được lệnh. sau: lời kể khi lệnh lạ đã bị chặn từ trước.
export const VIEC_CHU = {
  xoaTep: { ten: 'Xóa file khỏi repo', y: 'File không còn ở trang đầu, nhưng lịch sử commit vẫn giữ nó, và bot đã copy xong từ trước. Lệnh lạ vẫn đang vào.', sau: 'Việc này nên làm, nhưng không còn gấp nữa. Key đã hết hiệu lực, nên thứ nằm trong repo giờ chỉ là một chuỗi ký tự vô dụng.' },
  matKhau: { ten: 'Đổi mật khẩu đăng nhập', y: 'Mật khẩu là để bạn tự đăng nhập, còn chương trình thì đăng nhập bằng API key. Key vẫn dùng được nên lệnh lạ vẫn đang vào.', sau: 'Đổi mật khẩu thì không thừa, nhưng lệnh lạ đã dừng từ lúc key hết hiệu lực chứ không nhờ mật khẩu mới.' },
  tatMay: { ten: 'Tắt laptop của mình', y: 'Kẻ lạ gửi lệnh từ máy của chúng, nên bạn tắt laptop cũng không chặn được gì, chỉ mất chỗ để theo dõi tài khoản.', sau: 'Lệnh lạ đã dừng rồi. Tắt laptop lúc này chỉ làm bạn khó xem lại những lệnh đã vào.' },
  xoaKhoa: { ten: 'Hủy API key trên web của công ty chứng khoán', y: 'Key hết hiệu lực, nên lệnh kế tiếp của kẻ lạ bị từ chối.' },
  goi: { ten: 'Gọi công ty chứng khoán nhờ khóa API key', y: 'Bạn chờ tổng đài mất 6 phút rồi key mới bị khóa. Cách này chậm hơn, nhưng cũng chặn được lệnh lạ.' },
  soLenh: { ten: 'Mở lịch sử lệnh, đóng vị thế lạ', y: 'Bạn đóng được vị thế chúng mở. Chưa đầy một phút sau, chúng lại mở vị thế khác.', sau: 'Kẻ lạ để lại một vị thế long 1 hợp đồng. Bạn đóng nó, vậy là tài khoản không còn lãi lỗ theo giá nữa.' },
};
