export async function choi(p, h, may) {
  await h.bam('So từng lệnh với paper trading');
  if (may === 'may') { await h.chon('Limit order'); await h.bam('Chạy 40 tín hiệu'); }
  await h.bam('Lên 100 hợp đồng'); // tăng vốn khi còn chỉ số chưa đạt: phải thấy hậu quả và chưa mở giải thích
  if ((await h.luu()).lessons['39'].stage !== 1) throw new Error('còn chỉ số chưa đạt mà đã mở phần giải thích');
  await h.keo(/^Latency$/, may === 'may' ? 0.6 : 1.4);
  if (may === 'may') await h.chon('Market order');
  await h.chon('Tự khởi động lại');
  if (await p.getByRole('button', { name: 'Lên 100 hợp đồng' }).isEnabled()) throw new Error('đổi thiết lập xong chưa chạy lại mà vẫn tăng vốn được');
  await h.bam('Chạy 40 tín hiệu');
  await h.bam('Lên 100 hợp đồng');
}
