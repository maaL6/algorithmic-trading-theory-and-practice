export async function choi(p, h, may) {
  // Desktop asks the question that exposes the problem. Phone asks the wrong ones and takes every deal.
  const hoi = may === 'may' ? [/^Once it’s sold/, /^What does the whole/, /^What does the whole/, /^Can we really/] : [/^What does the whole/, /^Can we really/, /^How long after/, /^What does the whole/];
  for (let i = 0; i < 4; i++) {
    await h.bam(hoi[i]);
    if (may === 'dt') await h.bam(/^How long after|^Once it’s sold/);
    await h.bam(may === 'dt' || i === 1 ? /^Take it with/ : /^Pass on this/);
  }
  await h.bam(/^Run 200 rounds, 1 hour late/);
  await h.keo(/^Delay between/, may === 'may' ? 2 : 1);
  await h.bam(/^Run 200 rounds/);
  await h.bam(/^Set the rule/);
}
