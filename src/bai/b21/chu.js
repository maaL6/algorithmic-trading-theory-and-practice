// Việc grid làm ở mỗi nhịp, đứng sau chữ “giá 1.730:”. Bản tiếng Anh ở chu.en.js, cùng khóa.
export const VIEC = {
  ban: (sl, bac) => `grid bán thêm ${sl} hợp đồng ở bậc ${bac}`,
  mua: (bac) => `grid mua lại hợp đồng đã bán ở bậc ${bac} và chốt lời`,
  het: 'grid đã hết bậc để bán thêm, nhưng lỗ vẫn tăng',
  dong: (hd) => `đóng hết ${hd} hợp đồng và dừng grid`,
  dung: 'grid đã dừng',
};
