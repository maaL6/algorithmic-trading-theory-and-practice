export async function choi(p, h, may) {
  await h.bam('Let the room trade for a year');
  await h.chon('Up 30%');
  if (may === 'may') { await h.chon(/^30$/); await h.chon(/^5$/); } else { await h.chon(/^10$/); await h.chon(/^2$/); }
  await h.bam(/^I give up, nothing/);
  await h.keo(/^Two years later/, 115);
  await h.keo(/^Two years later/, may === 'may' ? 150 : 200);
  await h.bam(/^I give up, A can’t/);
}
