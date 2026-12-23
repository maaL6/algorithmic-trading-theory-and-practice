export async function choi(p, h, may) {
  if (may === 'may') { await h.chon('300'); await h.keo(/^Interval$/, 60); await h.bam(/^Hidden buyer: 300 shares every 60 seconds/); await h.bam('Wait and watch another hour'); }
  else { await h.keo(/^Interval$/, 45); await h.bam(/^Hidden buyer: 100/); await h.bam('Nobody is hiding here'); await h.bam('Trust it and buy alongside now'); }
  await h.chon('±3');
  await h.chon('200 to 400');
  await h.chon('±6');
}
