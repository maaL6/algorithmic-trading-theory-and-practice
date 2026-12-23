export async function choi(p, h, may) {
  await h.bam('Next message');
  await p.getByText('Message 1 of 3,441').waitFor({ timeout: 2000 });
  await h.bam('10 more');
  await h.bam('Run the whole day');
  await p.getByText('the source with the most messages on time is X2').waitFor({ timeout: 2000 });
  if (may === 'may') { await h.chon('6 seconds'); await p.getByText('the source with the most messages on time is X3').waitFor({ timeout: 2000 }); await h.chon('250 ms'); }
  await h.neu('Run 20 days');
  await h.chon('Most on time'); await h.neu('Run 20 days');
  if (may === 'may') { await h.chon('Latest winner'); await h.neu('Run 20 days'); await h.chon('All four', 1); await h.neu('Run 20 days'); await h.chon('Stick with X1'); await h.neu('Run 20 days'); await p.getByText('Over 200 runs').waitFor({ timeout: 2000 }); }
}
