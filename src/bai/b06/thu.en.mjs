// Desktop: guess Rabbit, then drop each algorithm at the step that exposes it. Phone: split evenly, skip ahead from step 6, come back and drop all four.
export async function choi(p, h, may) {
  const quyet = async (loai) => {
    for (const li of await p.locator('.b06-con > li').all()) await li.locator('label', { hasText: loai.includes((await li.locator('> b').innerText()).trim()) ? 'Drop' : 'Keep' }).click();
  };
  const dong = (g) => h.bam(`Close step ${g} and go on`);
  if (may === 'may') {
    for (const [g, loai] of [[4, ['Rabbit']], [5, []], [6, ['Dragon']], [7, []], [8, ['Crane']]]) { await quyet(loai); await dong(g); await h.cho(60); }
  } else {
    await quyet([]); await dong(4); await quyet([]); await dong(5);
    await h.bam('Skip the remaining steps and invest now');
    await h.bam('Go back to step 6');
    await quyet(['Rabbit', 'Dragon', 'Crane', 'Tortoise']); await dong(6);
  }
  await h.cho(150);
}
