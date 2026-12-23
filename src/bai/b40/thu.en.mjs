// Desktop picks the first alert (a losing week), the phone picks the last option (no alert).
export async function choi(p, h, may) {
  await h.bam(may === 'may' ? /close the position now/ : /for the data to come back/);
  for (let i = 0; i < 30; i++) {
    const co = async (ten) => (await p.getByRole('button', { name: ten }).count()) > 0;
    if (await co(/^Run 2,000 desks/)) break;
    if (await co(/^Ignore the alert/)) { if (may === 'may' && i > 8) await h.bam(/^Stop the algorithm and find out why/); else await h.bam(/^Ignore the alert/); }
    else if (await co(/^Stop for two days/)) await h.bam(may === 'may' ? /^Stop for two days/ : /^Leave it until the end/);
    else await h.bam(/^Run week \d+/);
  }
  await h.bam(/^Run 2,000 desks/);
  await h.chon('Fewer wins');
  await h.cho(300);
}
