export async function choi(p, h, may) {
  // Điện thoại giữ tới cuối đường giá, máy tính đóng ở nhịp 9.
  for (let i = 0; i < (may === 'may' ? 9 : 16); i++) await h.bam(/^Giữ grid, xem nhịp/);
  if (may === 'may') await h.bam(/^Đóng hết và dừng grid/);
  await h.keo(/^Xem lại từng nhịp/, 14);
  await h.bam(/^Thử khi không đặt/);
  await h.chon(may === 'may' ? /^100 điểm$/ : /^30 điểm$/);
  await h.bam(/^Thử stop-loss/);
  await h.keo(/^Trong 10 tháng/, 3);
  await h.bam(/^Chốt:/);
}
