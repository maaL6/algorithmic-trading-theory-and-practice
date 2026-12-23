export async function choi(p, h, may) {
  await h.bam('Tin tiếp theo');
  await p.getByText('Tin thứ 1 trên 3.441').waitFor({ timeout: 2000 });
  await h.bam('10 tin nữa');
  await h.bam('Chạy hết ngày');
  await p.getByText('nguồn có nhiều tin tới kịp nhất lại là X2').waitFor({ timeout: 2000 });
  if (may === 'may') { await h.chon('6 giây'); await p.getByText('nguồn có nhiều tin tới kịp nhất lại là X3').waitFor({ timeout: 2000 }); await h.chon('250 mili giây'); }
  await h.neu('Chạy 20 ngày');
  await h.chon('Nguồn kịp nhất'); await h.neu('Chạy 20 ngày');
  if (may === 'may') { await h.chon('Nguồn vừa thắng', 1); await h.neu('Chạy 20 ngày'); await h.chon('Dùng cả bốn', 1); await h.neu('Chạy 20 ngày'); await h.chon('Giữ mãi X1'); await h.neu('Chạy 20 ngày'); await p.getByText('Khi chạy lại 200 lần').waitFor({ timeout: 2000 }); }
}
