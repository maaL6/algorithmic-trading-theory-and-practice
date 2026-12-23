export async function choi(p, h, may) {
  for (const d of may === 'may' ? [0.5, 1] : [0.3, 0.6]) {
    await h.keo(/^Distance from the mid price/, d);
    await h.neu(/^Run a quiet session/);
  }
  await h.keo(/^Distance from the mid price/, 0.7); await h.neu(/^Run a quiet session/);
  await h.bam(/^Settle on/);
  await h.bam(/^Run the one-sided session, no limit/);
  await h.chon(/^3 contracts$/);
  await h.bam(/^Run the one-sided session, limit of 3/);
}
