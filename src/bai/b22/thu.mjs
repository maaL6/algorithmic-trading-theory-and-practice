import { LOI_GIAI } from './mo-phong.js';
// Chạy Python thật: máy tính sửa một lần là đạt; điện thoại ba lần chưa đạt rồi mở lời giải và chép vào.
export async function choi(p, h, may) {
  const o = p.locator('.o-ma textarea'), chay = p.locator('.o-ma-nut .btn.solid');
  const chayXong = async (chu) => { await chay.click(); await p.locator('.o-ma-tom', { hasText: chu }).waitFor({ timeout: 60000 }); };
  await h.bam('Chạy lại khi P/E của E là 40');
  await h.chon('−3, lỗ');
  await h.chon('40, sáng nay');
  await chayXong('Đạt 2 trên 6 test');
  if (may === 'dt') {
    await h.bam(/^Xem gợi ý/); await h.bam(/^Gợi ý tiếp/);
    await o.fill('def weights(pe):\n    total = sum(1 / x for x in pe.values())\n    return {t: 1 / x / total for t, x in pe.items()}\n');
    await chayXong('Đạt 3 trên 6 test');
    await chayXong('Đạt 3 trên 6 test');
    await h.bam('Xem lời giải');
  }
  await o.fill(LOI_GIAI.trimEnd()); // dòng cuối có thụt lề, để nút Lùi ra có việc làm
  await chayXong('Đạt cả 6 test');
  await p.getByText('Hàm bạn vừa viết').waitFor({ timeout: 20000 });
  await h.cho(300); // trạng thái được lưu ngay sau khi vẽ xong
  const cua = (await h.luu()).lessons['22'].play.cua;
  if (cua?.[1]?.[0] !== 0.3671) throw new Error(`tỷ trọng của A do hàm người học tính ra không phải 36,71%: ${JSON.stringify(cua)}`);
}
