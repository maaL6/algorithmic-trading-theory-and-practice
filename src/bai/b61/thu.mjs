import { BAY, LOI_GIAI } from './mo-phong.js';
// Máy tính chơi đúng ngay; điện thoại chọn sai vài chỗ và sửa code hai lần.
export async function choi(p, h, may) {
  await h.chon(/^500$/); await h.chon(/^20$/);
  const o = p.locator('.b61-o button');
  for (let i = 0; i < 6; i++) await o.nth(i).click();
  if (may === 'dt') { await o.nth(5).click(); await o.nth(2).click(); }
  await o.nth(0).click();
  await h.bam('Làm thay thuật toán trong 7 tick');
  const ten = { cho: 'Chờ', mua: 'Mở long', ban: 'Mở short', giu: 'Giữ tiếp', dong: 'Đóng vị thế' };
  for (const [i, b] of BAY.entries()) {
    const chon = may === 'dt' && i === 3 ? 'dong' : may === 'dt' && i === 1 ? 'ban' : b.viec;
    await p.getByRole('button', { name: ten[chon], exact: true }).click();
    await h.bam(i + 1 < BAY.length ? 'Sang tick tiếp theo' : 'Xem lại cả 7 tick');
  }
  await h.bam('Viết ba hàm bằng Python');
  const ma = p.locator('.o-ma textarea'), chay = p.locator('.o-ma-nut .btn.solid');
  const chayXong = async (chu) => { await chay.click(); await p.locator('.o-ma-tom', { hasText: chu }).waitFor({ timeout: 60000 }); };
  await chayXong('Đạt 4 trên 10 test');
  if (may === 'dt') { await h.bam(/^Xem gợi ý/); await ma.fill(LOI_GIAI.replace('else entry - price', 'else price - entry').trimEnd()); await chayXong('Đạt 9 trên 10 test'); }
  await ma.fill(LOI_GIAI.trimEnd());
  await chayXong('Đạt cả 10 test');
  await p.getByText('Cùng một buổi sáng').waitFor({ timeout: 40000 });
  await h.cho(300);
  const cua = (await h.luu()).lessons['61'].play.cua;
  if (cua?.so !== 41 || cua?.trung !== 41 || cua?.vong?.length !== 3) throw new Error(`kết quả hàm người học lạ: ${JSON.stringify(cua)}`);
}
