export async function choi(p, h, may) {
  const nhan = (k, chu) => p.locator('.b43-mot').nth('ABCD'.indexOf(k)).locator('label', { hasText: chu }).click();
  for (const k of 'ABCD') await nhan(k, may === 'may' ? ('AC'.includes(k) ? 'VN-Index' : 'Risk-free') : k === 'B' ? 'VN-Index' : 'Risk-free');
  await h.bam('So với benchmark đã chọn');
  await h.bam(/^Sang câu 2/);
  await h.keo(/^Leverage của B/, 2);
  await h.keo(/^Leverage của B/, 3.35);
  await h.bam(/^Sang câu 3/);
  await h.chon(may === 'may' ? 'Khoảng 100' : 'Khoảng 340');
  await h.bam(/^Cho 1.000 người/);
  await p.locator('.verdict .segments label', { hasText: may === 'may' ? 'B' : 'D' }).click();
  await h.cho(80);
}
