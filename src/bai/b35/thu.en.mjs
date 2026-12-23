export async function choi(p, h, may) {
  if (may === 'may') { // accept all 8 rules in run 1, stop at 4 in run 2
    for (let i = 0; i < 8; i++) await h.bam('Add this rule');
    await h.bam('Stop and run the 8-rule version');
    await h.bam('Play run 2');
    for (let i = 0; i < 5; i++) await h.bam('Add this rule');
    await h.bam('Remove the last rule');
    await h.bam('Stop and run the 4-rule version');
  } else { // skip one, stop early
    await h.bam('Skip it, show me another');
    await h.bam('Add this rule');
    await h.bam('Stop and run the 1-rule version');
    await h.bam('Play run 2');
    await h.bam('Add this rule');
    await h.bam('Add this rule');
    await h.bam('Stop and run the 2-rule version');
  }
  await h.bam('Uncover the out-of-sample results');
  await h.chon('Adding parameters');
}
