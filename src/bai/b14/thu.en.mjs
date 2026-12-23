export async function choi(p, h, may) {
  if (may === 'may') { await h.bam('Buy at the next open'); for (let i = 0; i < 3; i++) await h.bam('Show 5 days'); await h.bam('Sell at the next open'); }
  await h.bam('Show 1 day');
  while (await p.getByRole('button', { name: 'Show 5 days' }).count()) await h.bam('Show 5 days');
  await h.chon(may === 'may' ? 'A loss' : 'A bigger gain');
  await h.bam('Change N to 20');
  await h.keo(/^If today is up 1%/, 0.05);
  await h.keo(/^If today is up 1%/, 0.15);
}
