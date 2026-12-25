export async function choi(p, h, may) {
  await h.bam('Lock in this spot'); // a random spot must be sent back
  await h.keo(/^Peak$/, 1); await h.keo(/^Low$/, 2);
  await h.bam('Lock in this spot');
  await h.bam(/^Look at eight months/);
  if (may === 'may') { // wrong twice, then ask for help
    await h.keo(/^Peak$/, 5); await h.keo(/^Low$/, 0); await h.bam('Lock in this spot');
    await h.keo(/^Low$/, 6); await h.bam('Lock in this spot');
    await h.bam('Show me where');
  } else { // tap the line itself: month 2, then month 5
    let b = await p.locator('.b44-cham').boundingBox(); // the page scrolls smoothly to the new stage, so wait for the chart to settle before measuring
    for (let i = 0, y = null; i < 40 && y !== b.y; i++) { y = b.y; await h.cho(150); b = await p.locator('.b44-cham').boundingBox(); }
    const x = (i) => b.x + 50 + (i / 7) * (b.width - 68);
    await p.touchscreen.tap(x(1), b.y + 100); await h.cho(80);
    await p.touchscreen.tap(x(4), b.y + 100); await h.cho(80);
    await h.bam('Lock in this spot');
  }
  await h.bam('Look at a three-year equity curve');
  await h.keo(/^Peak$/, 51); await h.keo(/^Low$/, 120);
  await h.bam('Lock in this spot');
  await h.bam('Go on to real trading');
  await h.chon(may === 'may' ? 'About 500' : 'About 50');
  await h.bam('Run 1,000 desks');
  await h.keo(/^Stop threshold/, 2);
}
