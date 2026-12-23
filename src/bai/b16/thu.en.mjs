export async function phieu(p, h, may) { await h.keo(/^Chance of success$/, may === 'may' ? 60 : 85); }
export async function choi(p, h, may) {
  await h.keo(/^Price you pay/, may === 'may' ? 45000 : 38000);
  await h.bam(/^I’d pay up to/);
  const chon = may === 'may' ? ['Buy', 'Skip', 'Buy', 'Buy', 'Buy', 'Skip'] : ['Skip', 'Buy', 'Buy', 'Skip', 'Buy', 'Skip'];
  for (const c of chon) await h.bam(c);
  await h.bam('Run it again with another seed');
  for (let i = 0; i < (may === 'may' ? 7 : 1); i++) await h.bam('Wait one more day');
  await h.bam(may === 'may' ? /^Buy at/ : 'Don’t buy this stock');
}
