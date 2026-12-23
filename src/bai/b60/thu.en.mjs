// Desktop deposits just 29 million and has an order rejected; phone deposits 120 million and meets the error with four contracts.
export async function phieu(p, h, may, so) {
  const o = p.locator('#b60-phieu');
  if (may === 'dt' || so === '1') await h.keo(o, so === '2' ? 36 : 120);
}
export async function choi(p, h) {
  for (const n of ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']) { const b = p.getByRole('button', { name: `Run ${n}` }); if (await b.count()) await h.bam(`Run ${n}`); }
  const o = p.locator('#b60-lai');
  await h.keo(o, 31);
  await h.bam(/^Run this week again/);
  await h.keo(o, 36);
  await h.bam(/^Run this week again/);
  await h.bam('Lock in 36 million');
  await h.chon('4 weeks'); await h.chon('12 weeks');
}
