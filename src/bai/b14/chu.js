// Chữ và cách ghi ngày trên biểu đồ nến. Bài 15 và 16 cũng dùng nen.jsx nên cũng lấy chữ ở đây.
export default {
  phien: (ngay) => `Phiên ${ngay}`,
  mo: 'mở', cao: 'cao', thap: 'thấp', dong: 'đóng',
  // Nhận '28/3', trả về cách ghi ngày của bản này.
  ngay: (d) => d,
};
