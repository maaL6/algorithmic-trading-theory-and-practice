export async function choi(p, h, may) {
  await h.keo(/^Hôm qua là/, 22);
  const doan = async (chu) => { for (let i = 0; i < 3; i++) await p.locator('.b12-san').first().locator('figure').nth(i).locator('label', { hasText: chu[i] }).click(); };
  await doan(['Đa số lỗ', 'Đa số lãi', 'Đa số lãi']);
  await h.bam(/^Chạy .* trên ba thị trường/);
  await h.bam('Xem ba thị trường khác');
  for (const chu of [['Đa số lãi', 'Đa số lỗ', 'Đa số lỗ'], ['Đa số lãi', 'Đa số lỗ', 'Đa số lãi']]) {
    await h.bam(/^Thử tiếp /);
    await doan(chu);
    await h.bam(/^Chạy .* trên ba thị trường/);
  }
  await h.bam('Sang phần thị trường chưa biết kiểu');
  const giau = p.locator('.b12-san').first().locator('figure');
  const giao = may === 'may' ? ['Mean reversion', 'Đứng ngoài', 'Momentum'] : ['Grid', 'Grid', 'Grid'];
  for (let i = 0; i < 3; i++) await giau.nth(i).locator('label', { hasText: giao[i] }).click();
  await h.bam(/^Chạy 190 phiên/);
  if (may === 'may') return;
  await p.locator('.b12-them summary').click();
  for (let i = 0; i < 9; i++) await p.locator('.xep-nhom .nhom-nut').nth(i % 3).click();
  await h.bam(/^Chấm 9 thẻ/);
}
