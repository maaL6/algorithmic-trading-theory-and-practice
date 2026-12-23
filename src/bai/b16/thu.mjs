export async function phieu(p, h, may) { await h.keo(/^Khả năng thành công$/, may === 'may' ? 60 : 85); }
export async function choi(p, h, may) {
  await h.keo(/^Giá mua/, may === 'may' ? 45000 : 38000);
  await h.bam(/^Tôi trả tối đa/);
  const chon = may === 'may' ? ['Mua', 'Bỏ qua', 'Mua', 'Mua', 'Mua', 'Bỏ qua'] : ['Bỏ qua', 'Mua', 'Mua', 'Bỏ qua', 'Mua', 'Bỏ qua'];
  for (const c of chon) await h.bam(c);
  await h.bam('Chạy lại với seed khác');
  for (let i = 0; i < (may === 'may' ? 7 : 1); i++) await h.bam('Chờ thêm một phiên');
  await h.bam(may === 'may' ? /^Mua ở/ : 'Không mua mã này');
}
