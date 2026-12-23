export async function choi(p, h, may) {
  if (may === 'may') { await h.keo(/^Algorithm B/, 40); await h.keo(/^Algorithm C/, 40); }
  else { await h.keo(/^Algorithm A/, -30); await h.keo(/^Algorithm C/, -40); }
  await h.bam('Run a whole year');
  await h.keo(/^Shared capital/, 60);
  await h.keo(/^Shared capital/, 70);
  await h.bam(/^Swap in three similar/);
  await h.chon(may === 'may' ? 'About 16%' : 'Still about 3%');
  await h.bam('Run it with capital for 70');
  await h.keo(/^Shared capital/, 90);
  await h.keo(/^Shared capital/, 100);
}
