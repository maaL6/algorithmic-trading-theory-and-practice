// Máy tính: thử 311 bộ rồi rót tiền. Điện thoại: thử 111 bộ rồi chạy paper trading, sau đó xem đám chấm khi có nhiều alpha.
export async function choi(p, h, may) {
  await h.bam('Thử 1 bộ');
  await h.bam('Thử 10 bộ');
  if (may === 'may') { await h.bam('Thử 300 bộ'); } else { await h.bam('Thử 100 bộ'); }
  await h.bam(/^Chốt bộ/);
  await h.bam('Đi ăn trưa, để trợ lý ở lại');
  await h.bam(may === 'may' ? 'Rót 100 triệu ngay' : 'Chạy paper trading một năm đã');
  if (may === 'dt') await h.chon('Nhiều');
}
