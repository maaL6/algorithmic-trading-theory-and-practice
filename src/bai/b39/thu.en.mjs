export async function choi(p, h, may) {
  await h.bam('Compare every trade with paper trading');
  if (may === 'may') { await h.chon('Limit orders'); await h.bam('Run 40 signals'); }
  await h.bam('Scale up to 100 contracts'); // scaling up with failing checks: show what happens, keep the explanation closed
  if ((await h.luu()).lessons['39'].stage !== 1) throw new Error('checks still failing but the explanation is open');
  await h.keo(/^Latency$/, may === 'may' ? 0.6 : 1.4);
  if (may === 'may') await h.chon('Market orders');
  await h.chon('Automatic restart');
  if (await p.getByRole('button', { name: 'Scale up to 100 contracts' }).isEnabled()) throw new Error('setup changed but not rerun, and scaling up is still allowed');
  await h.bam('Run 40 signals');
  await h.bam('Scale up to 100 contracts');
}
