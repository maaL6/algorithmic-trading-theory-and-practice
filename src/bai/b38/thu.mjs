export async function phieu(p, h, may) {
  if (may === 'may') { await h.keo(/^Dừng thuật toán khi/, 7.5); await h.keo(/^Đạt nếu/, 2); await h.chon('Giữ nguyên luật'); }
  else { await h.keo(/^Dừng thuật toán khi/, 4); await h.chon('Giữ nguyên luật'); }
}
export async function choi(p, h, may) {
  for (let i = 0; i < 3; i++) await h.bam('Chạy 5 phiên');
  await h.bam('Chạy 1 phiên');
  await p.reload(); await h.cho(250); // tải lại giữa chừng: kết quả và tiêu chí phải còn nguyên
  const s = (await h.luu()).lessons['38'];
  if (s.play.n !== 16 || s.guess.nguong !== (may === 'may' ? 7.5 : 4)) throw new Error('tải lại trang làm mất kết quả hoặc mở khóa tiêu chí');
  if (await p.locator('.slip input:enabled').count()) throw new Error('tiêu chí đã chốt mà vẫn sửa được');
  while (await p.getByRole('button', { name: 'Chạy 1 phiên' }).count()) await h.bam('Chạy 1 phiên');
  await h.bam(may === 'may' ? /^Giữ nguyên luật/ : /^Thêm bộ lọc rồi chạy tiếp/);
  await h.bam(/^Chạy nốt/);
}
