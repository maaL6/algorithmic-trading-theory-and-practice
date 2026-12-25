// Chọn đồng hồ "Từng 3 giây" để đi từng nhịp, kể cả khi thử với chuyển động thật (--dong).
export async function choi(p, h, may) {
  await h.chon('Từng 3 giây');
  await h.bam('Bật thuật toán lúc 9 giờ');
  if (may === 'dt') { // dừng nhầm một lần rồi canh lại
    await h.bam('Xem 3 giây tiếp');
    await h.bam('Dừng khẩn cấp');
    await h.bam('Bật lại thuật toán');
  }
  for (let i = 0; i < 30; i++) {
    await h.bam('Xem 3 giây tiếp');
    if ((await p.locator('.b03-log td.down', { hasText: '−210.000' }).count()) >= 2) break;
  }
  await h.bam('Dừng khẩn cấp');
  await h.chon(may === 'may' ? '5 lệnh' : '3%');
  await h.bam('Chạy, không ai canh');
  await h.bam('Xem 3 giây tiếp');
  if (await p.getByRole('button', { name: 'Tua tới lúc bị khóa' }).count()) await h.bam('Tua tới lúc bị khóa');
  await h.cho(150);
  if (may === 'may') { await h.chon('Không đặt'); await h.cho(100); await h.chon('5 lệnh'); } // bỏ hết giới hạn sau khi chạy từng làm vỡ trang
}
export async function phieu(p, h, may) { await h.keo(/^Thời gian phản ứng$/, may === 'may' ? 4 : 25); }
