// Pick the "3-second steps" clock so the walk is step by step, even when testing with real motion (--dong).
export async function choi(p, h, may) {
  await h.chon('3-second steps');
  await h.bam('Start the algorithm at 9:00');
  if (may === 'dt') { // stop too early once, then watch again
    await h.bam('Show the next 3 seconds');
    await h.bam('Emergency stop');
    await h.bam('Start it again');
  }
  for (let i = 0; i < 30; i++) {
    await h.bam('Show the next 3 seconds');
    if ((await p.locator('.b03-log td.down', { hasText: '−210,000' }).count()) >= 2) break;
  }
  await h.bam('Emergency stop');
  await h.chon(may === 'may' ? '5 orders' : '3%');
  await h.bam('Run it with nobody watching');
  await h.bam('Show the next 3 seconds');
  if (await p.getByRole('button', { name: 'Skip to the lock' }).count()) await h.bam('Skip to the lock');
  await h.cho(150);
  if (may === 'may') { await h.chon('No limit'); await h.cho(100); await h.chon('5 orders'); } // removing every limit after a run used to break the page
}
export async function phieu(p, h, may) { await h.keo(/^Your reaction time$/, may === 'may' ? 4 : 25); }
