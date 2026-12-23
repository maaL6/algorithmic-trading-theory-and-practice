// Số liệu cho các bảng trong trận, dùng chung cho hai bản. Tất cả là mô phỏng; bai.test.js tính lại các khoản mất từ đây.
export const GOI = [
  { id: 1, giay: true, bc: false, kn: false, gia: 9 }, { id: 2, giay: false, bc: true, kn: false, gia: 1 },
  { id: 3, giay: false, bc: true, kn: true, gia: 2 }, { id: 4, giay: true, bc: true, kn: true, gia: 14 },
];
// Ngày, giá đóng cửa hôm trước, giá đóng cửa hôm đó.
export const XOA = [['2025-03-14', 21300, 19300], ['2025-09-04', 18500, 20000], ['2025-11-11', 19600, 19.6]];
export const doi = ([, truoc, nay]) => (nay / truoc - 1) * 100;
// Phút, giá của nguồn A, B, C. null là phút không có giá.
export const BA = [
  ['10:05', 1248.2, 1248.2, 1248.3], ['10:06', 1248.2, 1248.2, 1247.1], ['10:07', null, null, 1246.0],
  ['10:08', 1248.2, 1248.2, 1244.9], ['10:09', null, null, 1243.7],
];
// Giờ ghi trong tài khoản (tk) và trong hệ thống (ht); chữ của từng dòng nằm ở index.jsx.
export const GIO = [['10:11:48', 'tk'], ['10:12:03', 'ht'], ['10:14:20', 'ht'], ['10:14:22', 'tk'], ['10:14:25', 'ht']];
// Latency (giây, kèm số chữ số lẻ khi viết ra) và giá (triệu đồng) của ba nguồn: đang dùng, nguồn nhanh, nguồn thứ hai.
export const NGUON = [{ tre: 0.8, le: 1, gia: 0 }, { tre: 0.05, le: 2, gia: 8 }, { tre: 2, le: 0, gia: 1 }];
