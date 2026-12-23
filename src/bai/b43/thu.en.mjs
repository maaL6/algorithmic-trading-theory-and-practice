export async function choi(p, h, may) {
  const nhan = (k, chu) => p.locator('.b43-mot').nth('ABCD'.indexOf(k)).locator('label', { hasText: chu }).click();
  for (const k of 'ABCD') await nhan(k, may === 'may' ? ('AC'.includes(k) ? 'VN-Index' : 'Risk-free') : k === 'B' ? 'VN-Index' : 'Risk-free');
  await h.bam('Compare with these benchmarks');
  await h.bam(/^Go to question 2/);
  await h.keo(/^Leverage on B/, 2);
  await h.keo(/^Leverage on B/, 3.35);
  await h.bam(/^Go to question 3/);
  await h.chon(may === 'may' ? 'About 100' : 'About 340');
  await h.bam(/^Let 1,000 people/);
  await p.locator('.verdict .segments label', { hasText: may === 'may' ? 'B' : 'D' }).click();
  await h.cho(80);
}
