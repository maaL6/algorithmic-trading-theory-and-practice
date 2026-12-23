export async function choi(p, h, may) {
  await h.bam('Go on to 14 April');
  await h.bam(/^(Show the rest|Keep the)/); // which button shows depends on the guess: already sold or still holding
  await h.keo(/^Sell at/, may === 'may' ? 95500 : 90000);
  const chon = may === 'may' ? ['Cut the loss', 'Buy 50 million more', 'Hold', 'Cut the loss', 'Hold', 'Buy 50 million more'] : Array(6).fill('Buy 50 million more');
  for (let i = 0; i < 6; i++) { await h.bam(chon[i]); if (i < 5) await h.bam('Next company'); }
  await h.chon(may === 'may' ? 'Much smaller' : 'No smaller');
  await h.bam(/^Run it 500 times/);
}
