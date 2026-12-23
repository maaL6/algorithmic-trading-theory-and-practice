export async function choi(p, h, may) {
  for (const k of may === 'may' ? [6, 9] : [8, 4]) await h.keo(/^Split the data after year$/, k);
  await h.bam('Run the algorithm through year 11');
  const xep = async (ds) => { for (const n of ds) await p.locator('.nhom-nut', { hasText: n }).click({ timeout: 4000 }); };
  if (may === 'may') await xep(['In-sample', 'Future data', 'Looks clean', 'Out-of-sample past', 'Looks clean', 'Future data', 'Looks clean']);
  else {
    // Careless play: everything into one group. The first check must not show the answers or open the explanation.
    await xep(Array(7).fill('Out-of-sample past'));
    await h.bam('Check the seven cards');
    if ((await h.luu()).lessons['37'].stage !== 1 || await p.getByText('Should be:').count()) throw new Error('all cards in one group and it still passed');
    await h.bam('Sort 6 wrong cards again');
    await xep(['In-sample', 'Future data', 'Looks clean', 'Out-of-sample past', 'Future data', 'Out-of-sample past']);
  }
  await h.bam(/^Check the seven cards/);
}
