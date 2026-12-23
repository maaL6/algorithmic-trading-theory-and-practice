export async function choi(p, h, may) {
  const lam = async (ten) => (await h.neu(ten)) || h.bam(/^(Giữ nguyên|Đứng ngoài)/); // nút đổi theo việc đã làm ở phiếu
  if (may === 'may') { await lam(/^Đứng ngoài/); await lam(/^Mua lại/); await lam(/^Giữ nguyên/); }
  else { await lam(/^Giữ nguyên/); await lam(/^Bán hết/); await lam(/^Đứng ngoài/); }
  if (may === 'dt') { await h.bam(/^Chốt: tin chắc/); await h.keo(/^Khả năng tin là thật/, 80); await h.bam(/^Chốt: tin chắc/); }
  await h.keo(/^Khả năng tin là thật/, 27);
  await h.bam(/^Chốt: tin chắc/);
  await h.chon('0,9%');
  await h.keo(/^Khả năng tin là thật/, 64);
  await h.bam(/^Chốt: tin chắc/);
  await h.keo(/^Theo bạn/, may === 'may' ? 17 : 10);
  await h.bam('Cho nó chạy 20 phiên mới');
  await h.chon('5.000');
}
