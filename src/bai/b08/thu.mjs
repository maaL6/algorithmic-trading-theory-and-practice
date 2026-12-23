export async function choi(p, h, may) {
  if (may === 'may') { // phiếu mặc định: mua gấp. Chọn lại cho chắc, để phiếu nào cũng chạy được kịch bản này.
    await h.chon(/^Mua gấp$/);
    await h.bam('Chạy tới khi mua đủ');
    await h.chon(/^POV 10%$/);
    await h.bam('Chạy 5 phiên đầu'); await h.bam('Giữ nguyên, chạy tiếp');
    await h.chon(/^TWAP$/);
    await h.bam('Chạy 5 phiên đầu'); await h.bam('Giữ nguyên, chạy tiếp');
  } else { // phiếu mặc định: chia đều
    await h.chon(/^TWAP$/);
    await h.bam('Chạy 5 phiên đầu'); await h.bam('Đổi sang POV 10%');
    await h.bam('Chạy lại cách này từ đầu'); await h.bam('Giữ nguyên, chạy tiếp');
  }
  for (const n of may === 'may' ? [30, 4, 8] : [20, 12, 10]) await h.keo(/^Số phiên$/, n);
}
