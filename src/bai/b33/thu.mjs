import { LOI_GIAI } from './mo-phong.js';
// Chạy Python thật. Máy tính chép lời giải ngay; điện thoại sửa dở một lần rồi mới sửa đủ.
export async function choi(p, h, may) {
  const o = p.locator('.o-ma textarea'), chay = p.locator('.o-ma-nut .btn.solid');
  const chayXong = async (chu) => { await chay.click(); await p.locator('.o-ma-tom', { hasText: chu }).waitFor({ timeout: 60000 }); };
  await h.bam('Mở order book lúc đó');
  await h.chon('Lệnh 3');
  await h.bam(/^Đếm trên cả/);
  await h.bam('Sửa hàm khớp lệnh');
  await chayXong('Đạt 1 trên 7 test');
  if (may === 'dt') {
    await h.bam(/^Xem gợi ý/);
    await o.fill('def fill(order, tick):\n    if tick["price"] < order["price"]:\n        return order["remaining"]\n    return 0\n');
    await chayXong('Đạt 2 trên 7 test');
  }
  await o.fill(LOI_GIAI.trimEnd());
  await chayXong('Đạt cả 7 test');
  await p.getByText('Hàm của bạn trên hai thị trường').waitFor({ timeout: 30000 });
  await h.chon('Hợp đồng sôi động');
  await h.cho(300);
  const cua = (await h.luu()).lessons['33'].play.cua;
  if (cua?.vang?.[1] !== 0 || cua?.dong?.[2] !== 47) throw new Error(`kết quả hàm người học lạ: ${JSON.stringify(cua)}`);
  // Tải lại trang thì bài vẫn tính là đã đạt, lời giải không bị khóa lại.
  await p.reload();
  await h.doiToi('Bạn đã làm đạt bài này rồi');
  await h.bam('Xem lời giải'); await h.bam('Đóng lời giải');
}
