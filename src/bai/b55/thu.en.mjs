export async function phieu(p, h, may) {
  await h.chon(may === 'may' ? '3.75 billion' : '7.5 billion');
  await h.keo(/^People who run out$/, may === 'may' ? 0 : 60);
}
export async function choi(p, h, may) {
  await h.bam('Run one more year');
  await h.bam('Run all 20 years');
  await h.bam('See scenario 2');
  await h.bam('Run all 20 years');
  await h.bam(/^Run 10,000/);
  await h.keo(/^Starting capital$/, 15);
  await h.doiToi('Safe, but more than you need.');
  await h.keo(/^Starting capital$/, 7.75);
  await h.bam(/^Settle on/);
  await h.keo(/^Yearly swing in returns$/, may === 'may' ? 0 : 30);
  await h.keo(/^Multiply each percentage by$/, may === 'may' ? 2 : 0.7);
  if (may === 'dt') await h.chon('Now');
}
