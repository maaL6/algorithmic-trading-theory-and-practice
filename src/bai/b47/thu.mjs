export async function choi(p, h, may) {
  // Máy tính: nhận hết. Điện thoại: từ chối ba tín hiệu long cuối.
  for (let i = 0; i < 12; i++) await h.bam(may !== 'may' && i > 8 ? 'Từ chối' : 'Nhận');
  await h.bam(/^Thử trên/);
  const luat = async (chu) => { await p.locator('.segments label', { hasText: chu }).click(); await h.cho(120); };
  // Kéo giới hạn trên sau khi chọn “Nhận hết” là trường hợp không có giới hạn dưới, từng làm mất tiến độ khi tải lại trang.
  await luat(may === 'may' ? '0,5 tới 1,5' : '0,8 tới 1,2');
  await luat(may === 'may' ? '0,8 tới 1,2' : 'Nhận hết');
  await h.keo(/^Giới hạn trên/, 2);
}
