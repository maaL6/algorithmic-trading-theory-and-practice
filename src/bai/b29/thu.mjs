export async function choi(p, h, may) {
  const xep = async (the, nhom) => { await p.locator('.xep .the', { hasText: the }).click(); await p.locator('.nhom-nut', { hasText: nhom }).click(); await h.cho(50); };
  if (may === 'may') await h.chon('Coi như chưa đặt', 1); // chỗ thứ nhất là phương án đoán
  else await h.chon('Hủy rồi gửi lại');
  if (may === 'dt') { // xếp sai trước: không ai trả lời thì gửi lại
    await xep('đã khớp', 'Ghi nhận'); await xep('đang chờ', 'Gửi lại lệnh'); await xep('không có lệnh', 'Gửi lại lệnh'); await xep('cũng bị timeout', 'Gửi lại lệnh');
    await h.bam('Chạy thử 1.000 lần timeout');
    await p.getByText('vẫn còn lỗ hổng').waitFor({ timeout: 2000 });
    await xep('đang chờ', 'lát nữa hỏi lại'); await xep('cũng bị timeout', 'lát nữa hỏi lại');
  } else {
    await xep('đã khớp', 'Ghi nhận'); await xep('đang chờ', 'lát nữa hỏi lại'); await xep('không có lệnh', 'Gửi lại lệnh'); await xep('cũng bị timeout', 'lát nữa hỏi lại');
  }
  await h.bam('Chạy thử 1.000 lần timeout');
  await p.getByText('Cả 1.000 lần, bạn đều có đúng 1 lệnh').waitFor({ timeout: 2000 });
  await h.keo(/^Mỗi mã được hỏi lại sau$/, 0);
  await h.keo(/^Mỗi mã được hỏi lại sau$/, 5);
  await h.chon('Không hỏi nữa, chuyển sang streaming');
}
