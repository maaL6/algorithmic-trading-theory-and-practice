// Tên bốn module của hệ thống và việc phải làm khi dùng phần mềm có sẵn (san) hoặc tự viết (py). Bản tiếng Anh ở chu.en.js, cùng khóa.
export const TEN_KHOI = {
  gia: { ten: 'Lấy giá theo thời gian thực', san: 'Mua gói dữ liệu rồi cắm vào là chạy', py: 'Tự nối luồng giá qua API' },
  thu: { ten: 'Backtest', san: 'Vài giờ là có kết quả', py: 'Tự viết module backtest' },
  tin: { ten: 'Tính tín hiệu khi chạy thật', san: 'Dùng luôn công thức đã backtest', py: 'Viết lại công thức bằng Python' },
  lenh: { ten: 'Gửi lệnh', san: 'Có tín hiệu là gửi lệnh ngay', py: 'Đọc tài khoản rồi mới gửi lệnh' },
};
