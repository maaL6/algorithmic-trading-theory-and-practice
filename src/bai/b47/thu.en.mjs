export async function choi(p, h, may) {
  for (let i = 0; i < 12; i++) await h.bam(may !== 'may' && i > 8 ? 'Reject' : 'Accept');
  await h.bam(/^Try it on/);
  const luat = async (chu) => { await p.locator('.segments label', { hasText: chu }).click(); await h.cho(120); };
  await luat(may === 'may' ? '0.5 to 1.5' : '0.8 to 1.2');
  await luat(may === 'may' ? '0.8 to 1.2' : 'Accept all');
  await h.keo(/^Upper limit/, 2);
}
