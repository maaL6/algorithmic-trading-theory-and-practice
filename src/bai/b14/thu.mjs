export async function choi(p, h, may) {
  if (may === 'may') { await h.bam('Mua đầu phiên sau'); for (let i = 0; i < 3; i++) await h.bam('Mở 5 phiên'); await h.bam('Bán đầu phiên sau'); }
  await h.bam('Mở 1 phiên');
  while (await p.getByRole('button', { name: 'Mở 5 phiên' }).count()) await h.bam('Mở 5 phiên');
  await h.chon(may === 'may' ? 'Thành lỗ' : 'Lãi hơn');
  await h.bam('Đổi N thành 20');
  await h.keo(/^Hôm nay tăng 1%/, 0.05);
  await h.keo(/^Hôm nay tăng 1%/, 0.15);
}
