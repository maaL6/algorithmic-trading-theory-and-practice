export async function choi(p, h, may) {
  await h.bam('Chạy một năm');
  if (may === 'may') { // sửa thành cách lãi nhất; phiếu đã ghi đúng cách đó thì nút không hiện lại
    await h.chon(/^Cổ phiếu$/, 2); await h.chon(/^Phái sinh$/, 1); await h.chon(/^Không nhận$/, 0);
    if (await p.getByRole('button', { name: 'Chạy một năm' }).count()) await h.bam('Chạy một năm');
  }
  await h.bam('Bán sáng thứ Ba'); await h.bam('Bán sáng thứ Tư'); await h.bam('Bán chiều thứ Tư'); await h.bam('Bán chiều thứ Sáu');
  for (let i = 0; i < 3; i++) await h.bam('Làm một round trip');
  await h.keo(/^Số round trip một năm$/, 1000);
  await h.keo(/^Lãi mỗi round trip/, 0.12);
  await h.keo(/^Lãi mỗi round trip/, may === 'may' ? 0.13 : 0.2);
}
