// Chữ nằm trong code Python và trong các test. Bản tiếng Anh ở chu.en.js, cùng khóa.
// Tên class, tên hàm, tên biến trong code là tiếng Anh ở cả hai bản, chỉ docstring, ghi chú và tên test là khác nhau.
export const CODE = {
  lop: `Phần quản lý vị thế trong code ở tr. 251-255, đã viết gọn lại.
    side: "BUY" khi đang long, "SELL" khi đang short, None khi không có vị thế.
    qty: số hợp đồng đang giữ.
    pending: số hợp đồng đã gửi lệnh mà sàn chưa báo khớp.`,
  gia: 'Chạy ở mỗi tick.',
  khop: `Chạy mỗi khi sàn báo khớp. qty là số hợp đồng vừa khớp.
        Một lệnh lớn có thể khớp thành nhiều lần.`,
  cho: 'đang chờ sàn báo khớp',
  dong: 'khớp của lệnh đóng',
  mo: 'khớp của lệnh mở',
};

export const TEST = {
  mot: 'có tín hiệu mua thì gửi đúng một lệnh',
  motGoiY: 'Chỗ gọi send_order truyền mấy tham số, còn hàm đòi mấy tham số?',
  hai: 'lệnh mở chưa khớp mà vẫn còn tín hiệu thì không gửi thêm',
  ba: 'lệnh cắt lỗ chưa khớp mà giá xuống tiếp thì không gửi thêm',
  baGoiY: 'Code phải biết là đang có một lệnh chờ khớp.',
  bon: 'mở 3 hợp đồng, khớp 1 rồi khớp nốt 2',
  bonGoiY: 'abs(0 - 1) là 1, rồi abs(1 - 2) lại ra 1.',
  nam: 'đóng 3 hợp đồng, mới khớp được 1',
  namGoiY: 'Bạn vẫn đang long 2 hợp đồng, và lãi lỗ vẫn tính từ giá vào cũ.',
  sau: 'short ở 1040, giá xuống 1036 thì mua lại để đóng',
  buoi: 'chạy cả buổi với 3 hợp đồng',
  buoiGoiY: 'mismatched_ticks là số tick mà vị thế trong code khác với vị thế trên sàn.',
};
