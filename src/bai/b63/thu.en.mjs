import { LOI_GIAI, MAU, VO_LY } from './mo-phong.js';
// Desktop marks the right seven lines and fixes the code once. Phone marks the wrong lines and fixes one bug at a time.
export async function choi(p, h, may) {
  await h.keo(p.locator('#b63-lech'), 85.5);
  for (const d of may === 'dt' ? ['d0', 'd1', 'd2'] : VO_LY) await p.locator('.nhat-ky .dong-nut').nth(+d.slice(1)).click();
  await h.bam(/^Check/);
  await h.bam('See the position code');
  const ma = p.locator('.o-ma textarea'), chay = p.locator('.o-ma-nut .btn.solid');
  const xong = async (chu) => { await chay.click(); await p.locator('.o-ma-tom', { hasText: chu }).waitFor({ timeout: 60000 }); };
  await xong('Passed 0 of 7 tests');
  if (may === 'dt') {
    await h.bam(/^Show hint/);
    await ma.fill(MAU.replace('qty, closing):', 'qty):').trimEnd());
    await xong('Passed 2 of 7 tests');
  }
  await ma.fill(LOI_GIAI.trimEnd());
  await xong('Passed all 7 tests');
  await p.getByText('The same prices').waitFor();
  await h.chon('Your code');
}
