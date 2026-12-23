// Chữ nằm trong code Python và trong các test. Bản tiếng Anh ở chu.en.js, cùng khóa.
// Tên lớp, hàm, biến trong code là tiếng Anh ở cả hai bản, chỉ ghi chú, chữ in ra và tên test là khác nhau.
export const CODE = {
  n: 'số giá để tính trung bình',
  nho: 'bot tự nhớ vị thế',
  boQua: 'Nhịp này không có giá, bỏ qua',
  chuaDu: 'chưa đủ giá thì chưa có trung bình',
  hoi: 'hỏi sàn, không tự nhớ',
};

// Chỗ trong ngoặc nhọn do str.format của Python điền.
export const SAN_NOI = {
  quaHan: 'Quá {timeout} giây mà chưa có giá',
  lenhSai: 'send() cần "BUY" hoặc "SELL", và số hợp đồng từ 1 trở lên',
};

export const TEST = {
  treo: 'treo ở nhịp {n}',
  dung: 'dừng ở nhịp {n} vì {loi}',
  songDu: 'chạy đủ 26 nhịp, đang giữ {giu}',
  bo: ', bỏ lại vị thế {giu}',
  caNgay: 'đủ {n} nhịp, vị thế từ {a} tới {b}',
  som: 'Mới có 19 giá: số lệnh đã gửi',
  somGoiY: 'Chưa đủ 20 giá thì chưa có trung bình của 20 giá, nên bot chưa được quyết định gì.',
  trungBinh: 'Giá 200, mười chín lần 100, rồi 101 và 90: vị thế sau hai nhịp cuối',
  trungBinhGoiY: 'Trung bình phải lấy đúng 20 giá gần nhất, tính cả giá vừa nhận. Khi giá là 101 thì trung bình là 100,05 nên bot phải mua, còn khi giá là 90 thì bot phải bán.',
  mang: 'Mạng đứt từ nhịp 21 tới 25, nhịp 26 giá lên 101',
  mangGoiY: 'Khi không lấy được giá thì bỏ qua nhịp đó, không được dừng hẳn và cũng không chờ mãi. Có giá trở lại thì bot làm tiếp.',
  tuChoi: 'Lệnh mua ở nhịp 21 bị từ chối, rồi giá rơi xuống 90: vị thế ba nhịp cuối',
  tuChoiGoiY: 'Chưa mua được thì không có gì để bán. Nếu vẫn bán, bot sẽ mở một vị thế short mà bạn không hề muốn.',
  chayLai: 'Chạy lại cả ngày {n} nhịp vừa xem',
};
