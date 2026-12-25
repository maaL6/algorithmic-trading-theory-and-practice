export async function choi(p, h, may) {
  await h.bam('Chốt chỗ này'); // chốt bừa phải bị trả lại
  await h.keo(/^Đỉnh$/, 1); await h.keo(/^Đáy$/, 2);
  await h.bam('Chốt chỗ này');
  await h.bam(/^Xem tám tháng/);
  if (may === 'may') { // sai hai lần rồi nhờ chỉ
    await h.keo(/^Đỉnh$/, 5); await h.keo(/^Đáy$/, 0); await h.bam('Chốt chỗ này');
    await h.keo(/^Đáy$/, 6); await h.bam('Chốt chỗ này');
    await h.bam('Chỉ cho tôi xem');
  } else { // chạm thẳng vào đường: tháng 2 rồi tháng 5
    let b = await p.locator('.b44-cham').boundingBox(); // chuyển sang chặng mới thì trang cuộn mượt, đợi biểu đồ đứng yên rồi mới đo chỗ chạm
    for (let i = 0, y = null; i < 40 && y !== b.y; i++) { y = b.y; await h.cho(150); b = await p.locator('.b44-cham').boundingBox(); }
    const x = (i) => b.x + 50 + (i / 7) * (b.width - 68);
    await p.touchscreen.tap(x(1), b.y + 100); await h.cho(80);
    await p.touchscreen.tap(x(4), b.y + 100); await h.cho(80);
    await h.bam('Chốt chỗ này');
  }
  await h.bam('Xem equity curve ba năm');
  await h.keo(/^Đỉnh$/, 51); await h.keo(/^Đáy$/, 120);
  await h.bam('Chốt chỗ này');
  await h.bam('Sang phần chạy tiền thật');
  await h.chon(may === 'may' ? 'Khoảng 500' : 'Khoảng 50');
  await h.bam('Chạy 1.000 desk');
  await h.keo(/^Ngưỡng dừng/, 2);
}
