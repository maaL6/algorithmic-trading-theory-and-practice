// Chữ nằm trong code Python và trong các test. Bản tiếng Anh ở chu.en.js, cùng khóa.
// Tên hàm, tên biến trong code là tiếng Anh ở cả hai bản, chỉ docstring, ghi chú và tên test là khác nhau.
export const CODE = {
  sma: `Trung bình của n giá mới nhất. prices[-1] là giá mới nhất.
    Nếu chưa đủ n giá thì trả về None.`,
  signal: 'Trả về "BUY", "SELL" hoặc None, xét ở giá mới nhất.',
  chuaViet: 'chưa viết',
  dong: `True nếu phải đóng vị thế. side là "BUY" (đang long) hoặc "SELL" (đang short).
    take_profit và stop_loss đều là số dương, tính bằng điểm.`,
  dungN: 'đúng n giá, giá cũ nhất là P(t-n+1)',
};

export const TEST = {
  sau: 'sma: sáu giá từ 1040 tới 1045, n = 5',
  dungYen: 'sma: giá đứng yên ở 1040, n = 20',
  dungYenGoiY: 'Giá không đổi thì trung bình phải bằng đúng giá đó.',
  thieu: 'sma: mới có 4 giá, rồi có đủ 5 giá, n = 5',
  xuong: 'signal: giá cắt từ trên xuống',
  len: 'signal: giá đi từ dưới lên, chạm đúng SMA',
  lenGoiY: 'Luật mua ghi là giá lớn hơn hoặc bằng SMA.',
  vanTren: 'signal: giá giảm nhưng vẫn ở trên SMA',
  votThem: 'signal: giá đã ở trên SMA từ trước, giờ tăng vọt',
  votThemGoiY: 'Giá của tick trước phải so với SMA của tick trước, không so với SMA lúc này.',
  chuaCo: 'signal: ở tick trước chưa đủ giá để tính SMA',
  long: 'should_close: long ở 1040, giá là 1039, 1037, 1044',
  short: 'should_close: short ở 1040, giá là 1037, 1043, 1036',
  shortGoiY: 'Khi đang short thì giá xuống là lãi, giá lên là lỗ.',
};
