export async function choi(p, h, may) {
  for (const k of may === 'may' ? ['Còn tăng tiếp', 'Còn tăng tiếp', 'Sẽ quay đầu', 'Sẽ quay đầu'] : ['Sẽ quay đầu', 'Sẽ quay đầu', 'Sẽ quay đầu', 'Sẽ quay đầu']) await h.bam(k);
  for (let i = 0; i < 8; i++) await h.bam(i % (may === 'may' ? 2 : 3) ? /^Phải đặt luật/ : /^Đưa thêm số liệu/);
  await h.bam('Chấm điểm');
}
