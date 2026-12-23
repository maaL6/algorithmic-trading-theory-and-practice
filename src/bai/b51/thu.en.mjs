// Desktop picks "stop", then follows the procedure. Phone picks the small trade, then interferes at random.
export async function choi(p, h, may) {
  const NUT = { tat: /^Stop the algorithm and handle/, dao: /and trade the other way/, ghi: /add a line to the idea log/, nho: /place a small trade/ };
  for (const c of may === 'may' ? ['ghi', 'ghi', 'tat', 'ghi', 'nho', 'tat'] : ['tat', 'dao', 'ghi', 'tat', 'dao', 'nho']) await h.bam(NUT[c]);
  await h.bam(/^Run 1,000 other years/);
  await h.cho(300);
}
