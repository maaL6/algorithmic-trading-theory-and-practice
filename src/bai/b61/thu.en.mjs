import { BAY, LOI_GIAI } from './mo-phong.js';
// Desktop gets everything right. Phone makes a few wrong choices and fixes the code twice.
export async function choi(p, h, may) {
  await h.chon(/^500$/); await h.chon(/^20$/);
  const o = p.locator('.b61-o button');
  for (let i = 0; i < 6; i++) await o.nth(i).click();
  if (may === 'dt') { await o.nth(5).click(); await o.nth(2).click(); }
  await o.nth(0).click();
  await h.bam('Play the algorithm for 7 ticks');
  const ten = { cho: 'Do nothing', mua: 'Open long', ban: 'Open short', giu: 'Hold', dong: 'Close' };
  for (const [i, b] of BAY.entries()) {
    const chon = may === 'dt' && i === 3 ? 'dong' : may === 'dt' && i === 1 ? 'ban' : b.viec;
    await p.getByRole('button', { name: ten[chon], exact: true }).click();
    await h.bam(i + 1 < BAY.length ? 'Next tick' : 'Review all 7 ticks');
  }
  await h.bam('Write the three functions');
  const ma = p.locator('.o-ma textarea'), chay = p.locator('.o-ma-nut .btn.solid');
  const chayXong = async (chu) => { await chay.click(); await p.locator('.o-ma-tom', { hasText: chu }).waitFor({ timeout: 60000 }); };
  await chayXong('Passed 4 of 10 tests');
  if (may === 'dt') { await h.bam(/^Show hint/); await ma.fill(LOI_GIAI.replace('else entry - price', 'else price - entry').trimEnd()); await chayXong('Passed 9 of 10 tests'); }
  await ma.fill(LOI_GIAI.trimEnd());
  await chayXong('Passed all 10 tests');
  await p.getByText('The same morning').waitFor({ timeout: 40000 });
  await h.cho(300);
  const cua = (await h.luu()).lessons['61'].play.cua;
  if (cua?.so !== 41 || cua?.trung !== 41 || cua?.vong?.length !== 3) throw new Error(`unexpected result from the learner’s functions: ${JSON.stringify(cua)}`);
}
