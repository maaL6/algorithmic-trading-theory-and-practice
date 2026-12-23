const PHIEU = {
  duLieu: 'VN30F1M closing price for each session, 3 years',
  vao: 'Buy 1 contract when it closes at least 1% above its 20-session average',
  ra: 'Sell at 10 points of profit, at 6 points of loss, or after 5 sessions',
  aiTra: 'People who sell early because they are afraid to lose the profit they just made, while the price still has room to go',
  boNeu: 'After fees, 300 trades make less than 0.5 points each',
};
export async function choi(p, h, may) {
  const muc = may === 'may' ? [0, 3, 8] : [8, 1, 4]; // slider positions: 24, 8, 1 or 1, 16, 6 ideas
  for (const i of muc) {
    await h.keo(/^Ideas to test$/, i);
    await h.bam(/^Run one year with/);
    const that = p.getByRole('button', { name: /with real money$/ });
    if (await that.count()) await that.click();
    await h.cho(60);
  }
  await h.bam('Give it to four programmers');
  await h.bam('Check all five boxes');
  await h.doiToi('0 of 5 boxes can be measured.');
  for (const [k, v] of Object.entries(PHIEU)) await p.locator(`#b11-${k}`).fill(v);
  await h.bam('Check all five boxes');
}
