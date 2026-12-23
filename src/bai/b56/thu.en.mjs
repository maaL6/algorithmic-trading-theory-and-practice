import { LOI_GIAI, MAU } from './mo-phong.js';
// Desktop fixes everything in one go. Phone fixes one line at a time, fails three runs, then opens the solution.
export async function choi(p, h, may) {
  const o = p.locator('.o-ma textarea'), chay = p.locator('.o-ma-nut .btn.solid');
  const chayXong = async (chu) => { await chay.click(); await p.locator('.o-ma-tom', { hasText: chu }).waitFor({ timeout: 60000 }); };
  await h.bam('Start the bot');
  for (const n of [21, 119, 120]) await h.bam(`Run to step ${n}`);
  await h.bam('Wait for the close');
  if (may === 'dt') {
    await chayXong('Passed 0 of 5 tests');
    await h.bam(/^Show hint/); await h.bam(/^Next hint/);
    const chiB = MAU.replace('        avg = sum(self.prices[-N-1:]) / N  # B', '        if len(self.prices) < N:\n            return\n        avg = sum(self.prices[-N:]) / N');
    if (chiB === MAU) throw new Error('line B not found in the starter code');
    await o.fill(chiB);
    await chayXong('Passed 2 of 5 tests');
    await chayXong('Passed 2 of 5 tests');
    await p.reload(); // failed runs are saved, so the solution is still open after a reload
    await h.bam('Show solution');
  }
  await o.fill(LOI_GIAI.trimEnd());
  await chayXong('Passed all 5 tests');
  await p.getByRole('heading', { name: 'Three bots, one day' }).waitFor({ timeout: 20000 });
  await h.cho(300);
  const cua = (await h.luu()).lessons['56'].play.cua;
  if (cua?.length !== 37) throw new Error(`the learner’s bot should send 37 orders: ${JSON.stringify(cua)}`);
  if (may === 'may') await h.chon('Your bot');
}
