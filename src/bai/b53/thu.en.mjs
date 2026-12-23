export async function choi(p, h, may) {
  await h.bam('See session 2');
  await h.bam('Run all 100 sessions');
  await h.keo(/^Fill rate$/, may === 'may' ? 97 : 85);
  await h.chon('Reads the account');
  // Desktop: all Python (late), then fix it. Phone: all ready-made (out of sync), then fix it.
  const chon = async (ds) => { for (let i = 0; i < 4; i++) await h.chon(ds[i] === 'p' ? 'Python' : 'Ready-made', i); };
  await chon(may === 'may' ? 'pppp' : 'ssss');
  await h.bam(/^Put it together/);
  await h.doiToi(may === 'may' ? 'The account is right, but you’re late.' : 'On time, but the account is still off.');
  await chon(may === 'may' ? 'pspp' : 'sssp');
  await h.bam(/^Put it together/);
  await h.doiToi('On time, and the account matches.');
}
