import { LOI_GIAI } from './mo-phong.js';
// Runs real Python. Desktop fixes it in one go. Phone fails three runs, then opens the solution and copies it in.
export async function choi(p, h, may) {
  const o = p.locator('.o-ma textarea'), chay = p.locator('.o-ma-nut .btn.solid');
  const chayXong = async (chu) => { await chay.click(); await p.locator('.o-ma-tom', { hasText: chu }).waitFor({ timeout: 60000 }); };
  await h.bam('Run it again with E at 40');
  await h.chon('−3, a loss');
  await h.chon('40, today');
  await chayXong('Passed 2 of 6 tests');
  if (may === 'dt') {
    await h.bam(/^Show hint/); await h.bam(/^Next hint/);
    await o.fill('def weights(pe):\n    total = sum(1 / x for x in pe.values())\n    return {t: 1 / x / total for t, x in pe.items()}\n');
    await chayXong('Passed 3 of 6 tests');
    await chayXong('Passed 3 of 6 tests');
    await h.bam('Show solution');
  }
  await o.fill(LOI_GIAI.trimEnd()); // the last line is indented, so Outdent has something to do
  await chayXong('Passed all 6 tests');
  await p.getByText('Your new function').waitFor({ timeout: 20000 });
  await h.cho(300); // state is saved right after the redraw
  const cua = (await h.luu()).lessons['22'].play.cua;
  if (cua?.[1]?.[0] !== 0.3671) throw new Error(`the learner’s function should give A 36.71%: ${JSON.stringify(cua)}`);
}
