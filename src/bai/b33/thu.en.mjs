import { LOI_GIAI } from './mo-phong.js';
// Runs real Python. The desktop run pastes the solution, the phone run makes one half-fix first.
export async function choi(p, h, may) {
  const o = p.locator('.o-ma textarea'), chay = p.locator('.o-ma-nut .btn.solid');
  const chayXong = async (chu) => { await chay.click(); await p.locator('.o-ma-tom', { hasText: chu }).waitFor({ timeout: 60000 }); };
  await h.bam('Open the order book');
  await h.chon('Order 3');
  await h.bam(/^Count all/);
  await h.bam('Fix the fill function');
  await chayXong('Passed 1 of 7 tests');
  if (may === 'dt') {
    await h.bam(/^Show hint/);
    await o.fill('def fill(order, tick):\n    if tick["price"] < order["price"]:\n        return order["remaining"]\n    return 0\n');
    await chayXong('Passed 2 of 7 tests');
  }
  await o.fill(LOI_GIAI.trimEnd());
  await chayXong('Passed all 7 tests');
  await p.getByText('Your function on two markets').waitFor({ timeout: 30000 });
  await h.chon('Busy futures');
  await h.cho(300);
  const cua = (await h.luu()).lessons['33'].play.cua;
  if (cua?.vang?.[1] !== 0 || cua?.dong?.[2] !== 47) throw new Error(`unexpected result from the learner’s function: ${JSON.stringify(cua)}`);
  // After a reload the exercise still counts as passed and the solution stays open.
  await p.reload();
  await h.doiToi('You’ve already passed this exercise');
  await h.bam('Show solution'); await h.bam('Hide solution');
}
