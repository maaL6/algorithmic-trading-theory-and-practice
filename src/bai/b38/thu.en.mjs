export async function phieu(p, h, may) {
  if (may === 'may') { await h.keo(/^Stop at a drawdown/, 7.5); await h.keo(/^Pass at a profit/, 2); await h.chon('Keep the rules as they are'); }
  else { await h.keo(/^Stop at a drawdown/, 4); await h.chon('Keep the rules as they are'); }
}
export async function choi(p, h, may) {
  for (let i = 0; i < 3; i++) await h.bam('Run 5 sessions');
  await h.bam('Run 1 session');
  await p.reload(); await h.cho(250); // reload halfway: the results and the criteria must survive
  const s = (await h.luu()).lessons['38'];
  if (s.play.n !== 16 || s.guess.nguong !== (may === 'may' ? 7.5 : 4)) throw new Error('reloading lost the results or unlocked the criteria');
  if (await p.locator('.slip input:enabled').count()) throw new Error('the locked criteria can still be edited');
  while (await p.getByRole('button', { name: 'Run 1 session' }).count()) await h.bam('Run 1 session');
  await h.bam(may === 'may' ? /^Keep the rules as they are/ : /^Add the filter and carry on/);
  await h.bam(/^Run the last/);
}
