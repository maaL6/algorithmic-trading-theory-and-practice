// Desktop: guesses the API first, does every job in round 1, wastes time on real-time prices in round 2. Phone: guesses side by side, skips the database and order log in round 2.
export async function choi(p, h, may) {
  const viec = (ten) => h.neu(p.locator('.b04-viec button', { hasText: ten })); // the guess has already done the first job
  const chay = async () => { for (const t of ['Define the algorithm', 'Connect the trading API', 'Get real-time prices']) if (!(await p.getByRole('button', { name: /^Go live after week/ }).count())) await viec(t); await h.bam(/^Go live after week/); };
  if (may === 'may') { await viec('Define the algorithm'); await viec('Get real-time prices'); await viec('Build the database'); await viec('Keep an order log'); }
  await chay();
  await h.bam('Play round 2 with a different idea');
  await viec('Define the algorithm');
  if (may === 'may') { await viec('Get real-time prices'); await viec('Build the database'); }
  await viec('Connect the trading API');
  await chay();
  await h.cho(100);
}
