import { LOI_GIAI, MAU, VO_LY } from './mo-phong.js';
// Máy tính bắt đúng bảy dòng rồi sửa một lần; điện thoại đánh dấu lệch và sửa từng lỗi.
export async function choi(p, h, may) {
  await h.keo(p.locator('#b63-lech'), 85.5);
  for (const d of may === 'dt' ? ['d0', 'd1', 'd2'] : VO_LY) await p.locator('.nhat-ky .dong-nut').nth(+d.slice(1)).click();
  await h.bam(/^Chấm/);
  await h.bam('Xem phần code quản lý vị thế');
  const ma = p.locator('.o-ma textarea'), chay = p.locator('.o-ma-nut .btn.solid');
  const xong = async (chu) => { await chay.click(); await p.locator('.o-ma-tom', { hasText: chu }).waitFor({ timeout: 60000 }); };
  await xong('Đạt 0 trên 7 test');
  if (may === 'dt') {
    await h.bam(/^Xem gợi ý/);
    await ma.fill(MAU.replace('qty, closing):', 'qty):').trimEnd());
    await xong('Đạt 2 trên 7 test');
  }
  await ma.fill(LOI_GIAI.trimEnd());
  await xong('Đạt cả 7 test');
  await p.getByText('Cùng một đoạn giá').waitFor();
  await h.chon('Code của bạn');
}
