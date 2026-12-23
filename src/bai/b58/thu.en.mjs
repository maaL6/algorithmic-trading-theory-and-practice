export async function choi(p, h, may) {
  // The guess options mention “next morning” too, so look only inside the simulation.
  const muc = async (ten) => { await p.locator('.stage.wide label', { hasText: ten }).first().click({ timeout: 4000 }); await h.cho(80); };
  const nhan = 'What share of the contracts is a hedge?';
  if (may === 'may') { // whatever the guess, run the same-day rule first
    await muc('Same day'); await h.bam('Run 250 sessions');
    await muc('Next morning'); await h.bam('Run 250 sessions');
    await muc('A little'); await muc('Quite a lot');
    await h.keo(nhan, 0.3);
    await muc('Use that session’s real price');
  } else { // guess: don’t follow
    await muc('After 3 sessions'); await h.bam('Run 250 sessions');
    await muc('Next morning'); await h.bam('Run 250 sessions');
    await muc('Same day'); await h.bam('Run 250 sessions');
    await muc('Quite a lot');
    await h.keo(nhan, 1);
  }
}
