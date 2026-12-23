export async function choi(p, h, may) {
  await h.bam(/^Run 1,000 random bots/);
  if (may === 'dt') await h.chon(/^Don’t run it$/);
  await h.bam(may === 'dt' ? /^Stay out/ : /^Run 180 trades/);
  for (const [a, b] of [[3, 6], [1, 20], [10, 2]]) {
    await h.keo(/^Take-profit$/, a);
    await h.keo(/^Stop-loss$/, b);
    await h.bam(/^Test \d/);
  }
  await h.bam(/^Run the bot at 1\spoint$/);
  await h.chon(/^4\spoints$/);
  await h.bam(/^Run the bot at 4\spoints$/);
}
