export async function choi(p, h, may) {
  const lam = async (ten) => (await h.neu(ten)) || h.bam(/^(Hold and|Stay out)/); // the button depends on what the guess already did
  if (may === 'may') { await lam(/^Stay out/); await lam(/^Buy back/); await lam(/^Hold and/); }
  else { await lam(/^Hold and/); await lam(/^Sell everything/); await lam(/^Stay out/); }
  if (may === 'dt') { await h.bam(/^Lock in: sell/); await h.keo(/^Chance the news is true/, 80); await h.bam(/^Lock in: sell/); }
  await h.keo(/^Chance the news is true/, 27);
  await h.bam(/^Lock in: sell/);
  await h.chon('0.9%');
  await h.keo(/^Chance the news is true/, 64);
  await h.bam(/^Lock in: sell/);
  await h.keo(/^How many of the next 20/, may === 'may' ? 17 : 10);
  await h.bam('Run it for 20 new days');
  await h.chon('5,000');
}
