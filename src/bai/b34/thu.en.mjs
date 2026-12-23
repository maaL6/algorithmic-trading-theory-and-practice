export async function choi(p, h, may) {
  const o = (n, a) => new RegExp(`^N ${n}, α \\(%\\) ${a}:`);
  if (may === 'may') { // sweep like the book: fix α = 1.0 and sweep N, then sweep α
    await h.bam(o(19, '1.0'));
    await h.bam(/^Test this column/);
    await h.bam(/^Test this row/);
  } else { // no score chosen in advance, hill climb twice, open one more cell
    await h.bam(o(21, '0.3'));
    await h.bam('Hill climb from here');
    if (await p.locator('label', { hasText: /^Profit \/ drawdown$/ }).count()) await h.chon(/^Profit \/ drawdown$/); // only there if no score was chosen in advance
    await h.bam(o(90, '0.5'));
    await h.bam('Hill climb from here');
    await h.bam('Go to the best cell so far');
  }
  await h.bam(/^Lock in N\s=/);
  await h.chon(/^Profit$/);
  await h.bam('Pick this cell', may === 'may' ? 0 : 2);
}
