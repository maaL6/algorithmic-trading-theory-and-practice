export async function choi(p, h, may) {
  await h.bam('Select row 11:29:56:983'); // the 1,082.4 line must be rejected
  await h.bam('Select row 11:29:56:772');
  await h.bam(/^See what the backtest misses/);
  await h.keo(/^Limit order to sell/, may === 'may' ? 1082.5 : 1082.3);
  await h.keo(/^Stop-loss if the price falls/, 1081.6);
  const chon = async (chu) => { await p.locator('.segments label', { hasText: chu }).click(); await h.cho(120); };
  await chon('0.5 sec');
  await chon('0.25 sec');
  await h.bam(/^Use your own fills/);
  await chon('30');
  await chon(may === 'may' ? '1,000' : '100');
  if (may !== 'may') await chon('1,000');
}
