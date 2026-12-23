export async function choi(p, h, may) {
  const ho = may === 'may' // open the evidence that matters, decide by it
    ? [[['Both equity curves', 'Maximum drawdown', 'Daily swings'], 'Block it'], [['Market regimes', 'Maximum drawdown'], 'Send it to paper trading'], [['Times the data was opened', 'Why it makes money'], 'Block it'], [['Maximum drawdown', 'Both equity curves', 'Why it makes money'], 'Block it']]
    : [[[], 'Send it to paper trading'], [['Why it makes money'], 'Block it'], [['Maximum drawdown'], 'Send it to paper trading'], [[], 'Send it to paper trading']];
  await h.bam(may === 'may' ? '1.5x' : /^3x/);
  for (let i = 0; i < 4; i++) {
    for (const x of ho[i][0]) await h.bam(x);
    await h.bam(ho[i][1]);
    if (i < 3) await h.bam(`Review algorithm ${i + 2}`);
  }
  await h.keo('Algorithms tested', 10);
  await h.chon('3 years');
}
