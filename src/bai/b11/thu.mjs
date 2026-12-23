const PHIEU = {
  duLieu: 'Giá đóng cửa VN30F1M mỗi phiên, 3 năm',
  vao: 'Đóng cửa cao hơn trung bình 20 phiên từ 1% thì mua 1 hợp đồng',
  ra: 'Bán khi lãi 10 điểm, khi lỗ 6 điểm, hoặc sau 5 phiên',
  aiTra: 'Người bán sớm vì sợ mất phần lãi vừa có, nên họ bán khi giá còn đi tiếp',
  boNeu: 'Trừ phí xong mà 300 lệnh lãi dưới 0,5 điểm mỗi lệnh',
};
export async function choi(p, h, may) {
  const muc = may === 'may' ? [0, 3, 8] : [8, 1, 4]; // vị trí trên thanh kéo: 24, 8, 1 hoặc 1, 16, 6 ý tưởng
  for (const i of muc) {
    await h.keo(/^Số ý tưởng đem thử$/, i);
    await h.bam(/^Chạy một năm với/);
    const thật = p.getByRole('button', { name: /ra chạy tiền thật$/ });
    if (await thật.count()) await thật.click();
    await h.cho(60);
  }
  await h.bam('Đưa cho bốn người lập trình');
  await h.bam('Kiểm tra cả năm ô');
  await h.doiToi('0 trong 5 ô đã đo được.');
  for (const [k, v] of Object.entries(PHIEU)) await p.locator(`#b11-${k}`).fill(v);
  await h.bam('Kiểm tra cả năm ô');
}
