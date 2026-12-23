export async function choi(p, h, may) {
  const phieu = (await h.luu()).lessons[28].guess;
  if (!['24g', '0,5', 'ngan', 'dai'].includes(phieu) && globalThis.process?.argv.some((a) => a.startsWith('--phieu='))) { // a middle option: only walk through
    for (const i of [8, 0, 3, 4]) await h.keo(/^TTL$/, i);
    await h.chon('Add a second source'); await h.keo(/^TTL$/, 10); await h.keo(/^TTL$/, 4);
    return;
  }
  if (may === 'dt') { // the last option is 24 hours
    await p.getByText('35.0 points').first().waitFor({ timeout: 2000 });
    for (const i of [8, 0, 3]) await h.keo(/^TTL$/, i);
    await p.getByText('Hint: a new price arrives every 2 seconds').waitFor({ timeout: 2000 });
  }
  await h.keo(/^TTL$/, 4);
  if (may === 'may') { await p.getByText('You found one that passes').waitFor({ timeout: 2000 }); await h.keo(/^TTL$/, 9); await h.keo(/^TTL$/, 4); }
  await p.getByText('10 seconds meets both conditions').waitFor({ timeout: 2000 });
  await h.chon('Add a second source');
  await h.keo(/^TTL$/, 10);
  await p.getByText('the algorithm never asked it').waitFor({ timeout: 2000 });
  if (may === 'may') await h.keo(/^TTL$/, 4);
}
