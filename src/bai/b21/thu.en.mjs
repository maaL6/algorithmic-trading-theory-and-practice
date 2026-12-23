export async function choi(p, h, may) {
  // Phone holds to the end of the price path, desktop closes at move 9.
  for (let i = 0; i < (may === 'may' ? 9 : 16); i++) await h.bam(/^Hold and see the next/);
  if (may === 'may') await h.bam(/^Close it all and stop/);
  await h.keo(/^Replay every move/, 14);
  await h.bam(/^Test with no stop-loss/);
  await h.chon(may === 'may' ? /^100 points$/ : /^30 points$/);
  await h.bam(/^Test a stop-loss/);
  await h.keo(/^How many months out of 10/, 3);
  await h.bam(/^Choose /);
}
