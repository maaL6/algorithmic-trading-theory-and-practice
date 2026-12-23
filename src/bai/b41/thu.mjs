export async function choi(p, h, may) {
  await h.bam('Mua theo cách này');
  await h.neu(may === 'may' ? 'Theo khối lượng' : 'Chia đều');
  if (await p.getByRole('button', { name: 'Mua theo cách này' }).isDisabled()) await h.bam('Dồn cuối phiên'); // dự đoán đã trùng cách vừa chọn
  await h.bam('Mua theo cách này');
  if (may === 'dt') { // một cách chia tự kéo, tổng vẫn đủ 60
    await h.neu('Chia đều');
    await h.keo(/^9:15/, 24); await h.keo(/^13:45/, 0);
    await h.bam('Mua theo cách này');
  }
  await h.bam(/^Chạy 1\.000 ngày/);
  await h.chon('Có outlier trade');
  await h.chon('Mua gấp 10');
}
