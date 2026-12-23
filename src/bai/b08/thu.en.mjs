export async function choi(p, h, may) {
  if (may === 'may') { // the default guess is to rush. Pick it again so that any guess can run this script.
    await h.chon(/^Rush$/);
    await h.bam('Run until the order is filled');
    await h.chon(/^POV 10%$/);
    await h.bam('Run the first 5 sessions'); await h.bam('Stay with it and keep going');
    await h.chon(/^TWAP$/);
    await h.bam('Run the first 5 sessions'); await h.bam('Stay with it and keep going');
  } else { // the default guess is an even split
    await h.chon(/^TWAP$/);
    await h.bam('Run the first 5 sessions'); await h.bam('Switch to POV 10%');
    await h.bam('Run this method again from the start'); await h.bam('Stay with it and keep going');
  }
  for (const n of may === 'may' ? [30, 4, 8] : [20, 12, 10]) await h.keo(/^Sessions$/, n);
}
