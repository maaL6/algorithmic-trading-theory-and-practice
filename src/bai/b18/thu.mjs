export async function choi(p, h, may) {
  await h.bam(/^Cho 1\.000 bot ngẫu nhiên/);
  if (may === 'dt') await h.chon(/^Không chạy$/);
  await h.bam(may === 'dt' ? /^Đứng ngoài/ : /^Chạy 180 lệnh/);
  for (const [a, b] of [[3, 6], [1, 20], [10, 2]]) {
    await h.keo(/^Take-profit$/, a);
    await h.keo(/^Stop-loss$/, b);
    await h.bam(/^Chạy cặp/);
  }
  await h.bam(/^Chạy bot ở mức 1\sđiểm/);
  await h.chon(/^4\sđiểm$/);
  await h.bam(/^Chạy bot ở mức 4\sđiểm/);
}
