import { TRUC, VIEC } from './mo-phong.js';
// Desktop gets all five situations right; the phone twice closes by hand while the algorithm is still running.
export async function choi(p, h, may) {
  const chay = () => h.bam(/^Run 240 days/);
  await chay();
  await h.chon(/^3$/); await chay();
  await h.chon(/^Trending$/); await chay();
  if (may === 'dt') { await h.chon(/^200$/); await chay(); await h.chon(/^2,000$/); }
  await h.chon(/^10$/); await chay();
  await h.bam('Go to monitoring');
  for (const [i, t] of TRUC.entries()) {
    await h.bam(VIEC[may === 'dt' ? ['tay', 'dung', 'yen', 'tay', 'yen'][i] : t.dung]);
    await h.bam(i + 1 < TRUC.length ? 'Next situation' : 'See the whole day');
  }
}
