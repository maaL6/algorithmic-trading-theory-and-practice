export async function choi(p, h, may) {
  await h.bam('Run one year');
  if (may === 'may') { // move to the best setup; if the guess was already right, the button does not come back
    await h.chon(/^Stocks$/, 2); await h.chon(/^Derivatives$/, 1); await h.chon(/^Turn away$/, 0);
    if (await p.getByRole('button', { name: 'Run one year' }).count()) await h.bam('Run one year');
  }
  await h.bam('Sell on Tuesday morning'); await h.bam('Sell on Wednesday morning'); await h.bam('Sell on Wednesday afternoon'); await h.bam('Sell on Friday afternoon');
  for (let i = 0; i < 3; i++) await h.bam('Make a round trip');
  await h.keo(/^Round trips a year$/, 1000);
  await h.keo(/^Profit per round trip/, 0.12);
  await h.keo(/^Profit per round trip/, may === 'may' ? 0.13 : 0.2);
}
