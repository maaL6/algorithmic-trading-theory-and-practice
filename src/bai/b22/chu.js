// Chữ nằm trong code Python và trong các test. Bản tiếng Anh ở chu.en.js, cùng khóa.
// Tên hàm, tên biến trong code là tiếng Anh ở cả hai bản, chỉ docstring, ghi chú và tên test là khác nhau.
export const CODE = {
  mau: 'pe là dict {mã: P/E}. Trả về dict {mã: tỷ trọng}.',
  reDau: 'mã rẻ nhất đứng đầu',
  datDau: 'P/E cao nhất đứng đầu',
  diem: 'Điểm của mỗi mã chỉ tính từ P/E của chính nó. Đang lỗ thì 0 điểm.',
  tienMat: 'cả rổ đều lỗ thì giữ tiền mặt',
};

export const TEST = {
  tong: 'Bảng của sách: tổng năm tỷ trọng',
  thuTu: 'Bảng của sách: P/E càng thấp thì tỷ trọng càng lớn',
  thuTuCan: 'năm số giảm dần từ A tới E',
  tinE: 'P/E của E từ 15 lên 40: tỷ trọng của A, B, C, D đổi nhiều nhất bao nhiêu',
  tinECan: 'không quá 0.1, tức là 10 điểm phần trăm',
  loE: 'E đang lỗ, P/E bằng -3: tỷ trọng của E',
  loConLai: 'E đang lỗ: tỷ trọng của bốn mã còn lại',
  loConLaiCan: 'không số nào âm, cộng lại bằng 1',
  loHet: 'Cả năm công ty đều lỗ: tổng tỷ trọng',
  loHetGoiY: 'Khi không mã nào đáng mua thì giữ tiền mặt, tức là mọi tỷ trọng đều bằng 0.',
};
