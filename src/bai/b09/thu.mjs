export async function choi(p, h, may) {
  await h.bam('Chạy 20 lệnh đầu');
  await h.bam('Chạy tiếp tới lệnh 300');
  const chay = () => h.bam('Chạy 300 lệnh với cấu hình này');
  await h.chon(/^4 điểm$/); await chay();
  await h.chon(/^1$/); await chay();
  if (may === 'may') { await h.chon(/^limit order$/); await chay(); }
  await h.bam('Thay mục 1 bằng tín hiệu có lợi thế');
  if (may === 'dt') { await h.chon(/^3$/); await h.chon(/^không đặt$/); await chay(); }
}
