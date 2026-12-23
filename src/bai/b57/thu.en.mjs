export async function choi(p, h, may) {
  const dong = (m) => h.bam(`Select row ${m}`);
  if (may === 'may') {
    await h.bam('Send it to the algorithm');                       // all nine rows
    await dong('H'); await h.bam('Send it to the algorithm');       // G and K still in
    await dong('G'); await dong('K'); await h.bam('Send it to the algorithm');
    await h.bam('Go to the second box');
    await h.bam('Send it to the algorithm');                       // only the nearest contract
    for (const k of ['VN30F2M', 'VN30F1Q', 'VN30F2Q']) await dong(k);
    await h.bam('Send it to the algorithm');
    await h.chon('60%');
  } else {
    for (const m of ['H', 'K', 'G', 'A']) await dong(m);
    await h.bam('Send it to the algorithm');                       // one VN30 stock missing
    await dong('A'); await h.bam('Send it to the algorithm');
    await h.bam('Go to the second box');
    await dong('VN30F2M'); await h.bam('Send it to the algorithm');
    await dong('VN30F1Q'); await dong('VN30F2Q'); await h.bam('Send it to the algorithm');
  }
}
