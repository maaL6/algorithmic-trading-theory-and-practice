export async function choi(p, h, may) {
  await h.bam('Buy with this split');
  await h.neu(may === 'may' ? 'By volume' : 'Even split');
  if (await p.getByRole('button', { name: 'Buy with this split' }).isDisabled()) await h.bam('All late'); // the guess was already the split just picked
  await h.bam('Buy with this split');
  if (may === 'dt') { // a split dragged by hand, still adding up to 60
    await h.neu('Even split');
    await h.keo(/^9:15/, 24); await h.keo(/^13:45/, 0);
    await h.bam('Buy with this split');
  }
  await h.bam(/^Run 1,000 other days/);
  await h.chon('Outlier trade');
  await h.chon('10x order');
}
