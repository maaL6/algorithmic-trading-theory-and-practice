// Desktop: picks the beginner and the engineer by mistake. Phone: picks the right three.
const PHIEU = { may: ['Beginner.', 'Software engineer.', 'Veteran trader.'], dt: ['Large fund.', 'Index ETF.', 'Veteran trader.'] };
export async function phieu(p, h, may) {
  for (const t of PHIEU[may]) await p.locator('.slip .choice', { hasText: t }).click();
}
export async function choi(p, h, may) {
  await h.bam('What does your trade log show after fees?');
  const quyet = may === 'may'
    ? { 'Beginner': 'Accept', 'Large fund': 'Decline', 'Software engineer': 'Accept', 'Index ETF': 'Not yet', 'Math PhD': 'Accept', 'Veteran trader': 'Decline' }
    : { 'Beginner': 'Decline', 'Large fund': 'Accept', 'Software engineer': 'Decline', 'Index ETF': 'Accept', 'Math PhD': 'Not yet', 'Veteran trader': 'Accept' };
  for (const [ten, q] of Object.entries(quyet)) {
    await p.locator('.b54-cho button', { hasText: ten }).click();
    if (ten !== 'Beginner') await h.bam('Can you write your rules down?');
    await p.locator('.b54-ho-so .segments label', { hasText: q }).click();
  }
  await h.bam('Confirm and jump six months ahead');
  await h.doiToi('Six months later');
  await h.keo(/^Round trips per session$/, 8);
  await h.keo(/^Profit per round trip, before costs$/, may === 'may' ? 1.6 : 1.2);
}
