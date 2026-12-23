import { LOI_GIAI, MAU } from './mo-phong.js';
// Máy tính sửa một lần là đạt. Điện thoại chữa từng dòng, chạy ba lần chưa đạt rồi mở lời giải.
export async function choi(p, h, may) {
  const o = p.locator('.o-ma textarea'), chay = p.locator('.o-ma-nut .btn.solid');
  const chayXong = async (chu) => { await chay.click(); await p.locator('.o-ma-tom', { hasText: chu }).waitFor({ timeout: 60000 }); };
  await h.bam('Bật bot');
  for (const n of [21, 119, 120]) await h.bam(`Chạy tới nhịp ${n}`);
  await h.bam('Chờ tới hết phiên');
  if (may === 'dt') {
    await chayXong('Đạt 0 trên 5 test');
    await h.bam(/^Xem gợi ý/); await h.bam(/^Gợi ý tiếp/);
    const chiB = MAU.replace('        avg = sum(self.prices[-N-1:]) / N  # B', '        if len(self.prices) < N:\n            return\n        avg = sum(self.prices[-N:]) / N');
    if (chiB === MAU) throw new Error('không tìm thấy dòng B trong code ban đầu');
    await o.fill(chiB);
    await chayXong('Đạt 2 trên 5 test');
    await chayXong('Đạt 2 trên 5 test');
    await p.reload(); // số lần chưa đạt được lưu lại, nên tải lại trang vẫn mở được lời giải
    await h.bam('Xem lời giải');
  }
  await o.fill(LOI_GIAI.trimEnd());
  await chayXong('Đạt cả 5 test');
  await p.getByRole('heading', { name: 'Ba con bot trong cùng một ngày' }).waitFor({ timeout: 20000 });
  await h.cho(300);
  const cua = (await h.luu()).lessons['56'].play.cua;
  if (cua?.length !== 37) throw new Error(`bot của người học phải gửi 37 lệnh: ${JSON.stringify(cua)}`);
  if (may === 'may') await h.chon('Bot của bạn');
}
