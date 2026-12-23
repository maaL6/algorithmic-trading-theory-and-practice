// Desktop guesses 40 stocks and picks the two real charts. The phone keeps the default 10 and picks two random ones.
export async function phieu(p, h, may) { if (may === 'may') await h.keo(/^Up or down by over 15%/, 40); }
export async function choi(p, h, may) {
  await h.bam('Generate 100 random stocks');
  for (const i of may === 'may' ? [3, 5] : [1, 4]) await h.bam(new RegExp(`^Chart ${i},`));
  await h.bam('Show the answers');
  await h.bam(may === 'may' ? /^If the price rose today/ : /^If the price rose over the last ten/);
  await h.bam(may === 'may' ? /^Hold off and shuffle/ : /^Invest 100 million/);
  await h.chon(may === 'may' ? '1,000' : '250');
  await h.cho(200);
}
