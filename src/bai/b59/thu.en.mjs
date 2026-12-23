export async function choi(p, h, may) {
  if (may === 'may') { // guess: close it now
    await h.bam('Use the book’s scale');
    await h.bam('Run to the close');
    await h.bam('Take out put-through trades'); await h.bam('Compare with the whole exchange'); await h.bam('Add their futures contracts');
    await h.bam('Stay out');
    await h.chon('8,000'); await h.chon('15,000');
  } else { // guess: wait until 11:30, then go long straight from the headline
    await h.bam('Run to the close');
    await h.bam('Use the book’s scale'); await h.bam('Zoom back in on the line');
    await h.bam('Go long');
    await h.chon('40,000');
  }
}
