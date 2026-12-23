export async function choi(p, h, may) {
  for (const k of may === 'may' ? ['Keep rising', 'Keep rising', 'Turn back down', 'Turn back down'] : ['Turn back down', 'Turn back down', 'Turn back down', 'Turn back down']) await h.bam(k);
  for (let i = 0; i < 8; i++) await h.bam(i % (may === 'may' ? 2 : 3) ? /^Needs a rule/ : /^More data would/);
  await h.bam('Check my answers');
}
