// Máy tính xử lý đúng ngay; điện thoại làm mấy việc thừa rồi mới hủy key, và gửi thử một file còn lộ.
export async function choi(p, h, may) {
  await h.bam('Xử lý ngay');
  const viec = may === 'dt' ? ['Xóa file khỏi repo', 'Mở lịch sử lệnh', 'Đổi mật khẩu', 'Hủy API key', 'Mở lịch sử lệnh'] : ['Hủy API key', 'Mở lịch sử lệnh'];
  for (const v of viec) await h.bam(new RegExp(`^${v}`));
  await h.bam('Soạn lại file cho cộng tác viên');
  const cham = (ten) => p.locator('.nhat-ky tr', { hasText: ten }).first().click();
  if (may === 'dt') { await cham('API_SECRET'); await cham('CUT_LOSS_THRESHOLD'); await h.bam('Gửi thử file này'); await cham('CUT_LOSS_THRESHOLD'); } else await cham('API_SECRET');
  await cham('API_KEY'); await cham('ACCESS_TOKEN'); await cham('ACCOUNT');
  await h.bam('Gửi thử file này');
}
