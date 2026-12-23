export async function choi(p, h, may) {
  await h.keo(/^Whole market/, 12);
  await h.keo(/^Basket compared/, -3);
  await h.bam(/^Go to part 2/);
  await h.keo(/^Contracts to sell/, may === 'may' ? 7 : 3);
  await h.bam(/^Lock in \d+ contracts/);
  await h.bam(/^Go to part 3/);
  await h.chon(may === 'may' ? '60 million' : /^0 VND/);
  await h.bam('Pick up the phone');
}
