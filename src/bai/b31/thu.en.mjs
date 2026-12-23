// Desktop: try 311 sets, then invest. Phone: try 111 sets, paper trade, then look at the cloud with a lot of alpha.
export async function choi(p, h, may) {
  await h.bam('Try 1 set');
  await h.bam('Try 10 sets');
  if (may === 'may') { await h.bam('Try 300 sets'); } else { await h.bam('Try 100 sets'); }
  await h.bam(/^Lock in the/);
  await h.bam('Go to lunch, leave your assistant to it');
  await h.bam(may === 'may' ? 'Invest 100 million now' : 'Paper trade it for a year first');
  if (may === 'dt') await h.chon('A lot');
}
