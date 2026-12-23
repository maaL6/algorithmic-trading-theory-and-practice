export async function choi(p, h, may) {
  await h.keo(/^Yesterday was/, 22);
  const doan = async (chu) => { for (let i = 0; i < 3; i++) await p.locator('.b12-san').first().locator('figure').nth(i).locator('label', { hasText: chu[i] }).click(); };
  await doan(['Most lose money', 'Most make money', 'Most make money']);
  await h.bam(/^Run .* on all three markets/);
  await h.bam('Show three more markets');
  for (const chu of [['Most make money', 'Most lose money', 'Most lose money'], ['Most make money', 'Most lose money', 'Most make money']]) {
    await h.bam(/^Try .* next/);
    await doan(chu);
    await h.bam(/^Run .* on all three markets/);
  }
  await h.bam('Go to the unlabeled markets');
  const giau = p.locator('.b12-san').first().locator('figure');
  const giao = may === 'may' ? ['Mean reversion', 'Stay out', 'Momentum'] : ['Grid', 'Grid', 'Grid'];
  for (let i = 0; i < 3; i++) await giau.nth(i).locator('label', { hasText: giao[i] }).click();
  await h.bam(/^Run the remaining 190 days/);
  if (may === 'may') return;
  await p.locator('.b12-them summary').click();
  for (let i = 0; i < 9; i++) await p.locator('.xep-nhom .nhom-nut').nth(i % 3).click();
  await h.bam(/^Check all 9 cards/);
}
