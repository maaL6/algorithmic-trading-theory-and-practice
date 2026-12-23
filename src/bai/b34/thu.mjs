export async function choi(p, h, may) {
  const o = (n, a) => new RegExp(`^N ${n}, α \\(%\\) ${a}:`);
  if (may === 'may') { // quét như sách: giữ α = 1,0 quét N, rồi quét α
    await h.bam(o(19, '1,0'));
    await h.bam(/^Quét cột này/);
    await h.bam(/^Quét hàng này/);
  } else { // không định trước cách chấm, hill climbing hai lần rồi mở lẻ
    await h.bam(o(21, '0,3'));
    await h.bam('Hill climbing từ ô này');
    if (await p.locator('label', { hasText: /^Lãi chia drawdown$/ }).count()) await h.chon(/^Lãi chia drawdown$/); // chỉ có khi chưa định trước cách chấm
    await h.bam(o(90, '0,5'));
    await h.bam('Hill climbing từ ô này');
    await h.bam('Tới ô điểm cao nhất');
  }
  await h.bam(/^Chốt N\s=/);
  await h.chon(/^Lãi$/);
  await h.bam('Chọn ô này', may === 'may' ? 0 : 2);
}
